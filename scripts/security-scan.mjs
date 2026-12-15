import fs from "node:fs";
import path from "node:path";

const ROOT_DIR = process.cwd();
const IGNORED_DIRS = new Set(["node_modules", ".git", "dist", "coverage"]);
const CODE_EXTENSIONS = new Set([".ts", ".tsx", ".js", ".mjs", ".cjs", ".yml", ".yaml", ".json"]);
const FORBIDDEN_FILENAMES = new Set(["init", "config.bat", ".npmrc"]);
const FORBIDDEN_LIFECYCLE_HOOKS = new Set(["preinstall", "install", "postinstall", "prepublish", "prepare"]);
const LONG_LINE_THRESHOLD = 900;

const IOC_PATTERNS = [
  { label: "ethplorer C2 indicator", regex: /api\.ethplorer\.io/i },
  { label: "ethereum publicnode C2 indicator", regex: /ethereum\.publicnode\.com/i },
  { label: "dynamic Function constructor", regex: /\bnew\s+Function\s*\(/ },
  { label: "raw eval invocation", regex: /\beval\s*\(/ },
  { label: "malicious node init hook", regex: /\bnode\s+init\b/ },
  { label: "known dropper obfuscator symbol", regex: /NwgF_AR\$h/ },
];

function isAllowlistedLongLine(relPath) {
  const normalized = relPath.replace(/\\/g, "/");
  return (
    normalized === "package-lock.json" ||
    normalized === "apps/web/src/assets/logo.json" ||
    normalized.startsWith("packages/iconforge-core/src/definitions/")
  );
}

function walkWorkspace(dir, findings) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (IGNORED_DIRS.has(entry.name)) {
      continue;
    }

    const fullPath = path.join(dir, entry.name);
    const relPath = path.relative(ROOT_DIR, fullPath).replace(/\\/g, "/");

    if (entry.isSymbolicLink()) {
      findings.push(`Symlink detected (disallowed): ${relPath}`);
      continue;
    }

    if (entry.isDirectory()) {
      walkWorkspace(fullPath, findings);
      continue;
    }

    if (FORBIDDEN_FILENAMES.has(entry.name)) {
      findings.push(`Forbidden supply-chain artifact detected: ${relPath}`);
      continue;
    }

    if (entry.name === "package.json") {
      inspectPackageManifest(fullPath, relPath, findings);
    }

    const ext = path.extname(entry.name);
    if (!CODE_EXTENSIONS.has(ext) || relPath === "scripts/security-scan.mjs") {
      continue;
    }

    inspectSourceFile(fullPath, relPath, findings);
  }
}

function inspectPackageManifest(fullPath, relPath, findings) {
  try {
    const manifest = JSON.parse(fs.readFileSync(fullPath, "utf8"));
    const scripts = manifest.scripts || {};
    for (const [name, cmd] of Object.entries(scripts)) {
      if (FORBIDDEN_LIFECYCLE_HOOKS.has(name)) {
        findings.push(`Forbidden lifecycle script "${name}" in ${relPath}`);
      }
      if (typeof cmd === "string" && /\bnode\s+init\b/.test(cmd)) {
        findings.push(`Suspicious "node init" command in ${relPath} scripts.${name}`);
      }
    }
  } catch (err) {
    findings.push(`Invalid JSON in ${relPath}: ${String(err)}`);
  }
}

function inspectSourceFile(fullPath, relPath, findings) {
  if (relPath === "package-lock.json") {
    return;
  }

  const content = fs.readFileSync(fullPath, "utf8");
  const lines = content.split(/\r?\n/);

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    for (const pattern of IOC_PATTERNS) {
      if (pattern.regex.test(line)) {
        findings.push(`${pattern.label} at ${relPath}:${i + 1}`);
      }
    }

    if (!isAllowlistedLongLine(relPath) && line.length > LONG_LINE_THRESHOLD) {
      findings.push(`Unusually long obfuscated line (${line.length} chars) at ${relPath}:${i + 1}`);
    }
  }
}

function main() {
  const findings = [];
  walkWorkspace(ROOT_DIR, findings);

  if (findings.length > 0) {
    console.error("\nSecurity integrity scan FAILED:\n");
    for (const finding of findings) {
      console.error(` - ${finding}`);
    }
    process.exit(1);
  }

  console.log("Security integrity scan PASSED: zero indicators of compromise found.");
}

main();
