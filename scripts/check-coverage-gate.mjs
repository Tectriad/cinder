import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT_DIR = process.cwd();
const SUMMARY_PATH = path.resolve(ROOT_DIR, "coverage", "coverage-summary.json");
const BASELINE_REL_PATH = ".github/coverage-baseline.json";
const BASELINE_PATH = path.resolve(ROOT_DIR, BASELINE_REL_PATH);
const METRICS = ["lines", "statements", "functions", "branches"];
const SAFE_GIT_REF_RE = /^[A-Za-z0-9._/-]+$/;

function readJson(filePath) {
  if (!fs.existsSync(filePath)) {
    return null;
  }
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function readGitPreviousBaseline() {
  const candidates = [];
  const baseRef = process.env.GITHUB_BASE_REF;
  if (baseRef && SAFE_GIT_REF_RE.test(baseRef) && !baseRef.startsWith("-")) {
    candidates.push(`origin/${baseRef}`);
  }
  candidates.push("HEAD~1", "origin/main");

  for (const ref of candidates) {
    try {
      const raw = execFileSync("git", ["show", `${ref}:${BASELINE_REL_PATH}`], {
        cwd: ROOT_DIR,
        stdio: ["ignore", "pipe", "ignore"],
      }).toString("utf8");
      const parsed = JSON.parse(raw);
      return { ref, scores: parsed };
    } catch {
      // Try next ref when shallow clone or new repo has no prior ref
    }
  }
  return null;
}

function main() {
  const summary = readJson(SUMMARY_PATH);
  if (!summary || !summary.total) {
    console.error(`Coverage summary not found at ${SUMMARY_PATH}. Run "npm run test:coverage" first.`);
    process.exit(1);
  }

  const workspaceBaseline = readJson(BASELINE_PATH);
  if (!workspaceBaseline) {
    console.error(`Coverage baseline not found at ${BASELINE_PATH}.`);
    process.exit(1);
  }

  const currentEngine = String(workspaceBaseline.engine ?? "vitest-v8-3");
  const previousGit = readGitPreviousBaseline();
  const previousEngine = previousGit ? String(previousGit.scores.engine ?? "vitest-v8-3") : null;
  const enginesMatch = Boolean(previousGit && previousEngine === currentEngine);
  const effectiveBaseline = {};
  for (const metric of METRICS) {
    const localVal = Number(workspaceBaseline[metric] ?? 0);
    const gitVal = enginesMatch ? Number(previousGit.scores[metric] ?? 0) : 0;
    effectiveBaseline[metric] = Math.max(localVal, gitVal);
  }

  console.log("\n=== Cinder Coverage Gate ===");
  if (enginesMatch) {
    console.log(`Comparing against max(.github/coverage-baseline.json, ${previousGit.ref}) [engine: ${currentEngine}]`);
  } else if (previousGit) {
    console.log(
      `Coverage engine changed (${previousEngine} -> ${currentEngine}); using .github/coverage-baseline.json`,
    );
  } else {
    console.log(`Comparing against .github/coverage-baseline.json [engine: ${currentEngine}]`);
  }
  console.log("Metric       | Current | Required | Delta   | Status");
  console.log("-------------|---------|----------|---------|-------");

  let failed = false;
  for (const metric of METRICS) {
    const currentPct = Number(summary.total[metric]?.pct ?? 0);
    const requiredPct = Number(effectiveBaseline[metric] ?? 0);
    const delta = currentPct - requiredPct;
    const ok = currentPct >= requiredPct;
    if (!ok) {
      failed = true;
    }

    const deltaStr = `${delta >= 0 ? "+" : ""}${delta.toFixed(2)}%`;
    console.log(
      `${metric.padEnd(12)} | ${currentPct.toFixed(2).padStart(6)}% | ${requiredPct.toFixed(2).padStart(7)}% | ${deltaStr.padStart(7)} | ${ok ? "PASS" : "FAIL"}`,
    );
  }

  console.log("");
  if (failed) {
    console.error(
      "Coverage gate FAILED: coverage dropped below the previous baseline score. Deployment blocked.",
    );
    process.exit(1);
  }

  console.log("Coverage gate PASSED: all metrics meet or exceed the baseline.");
}

main();
