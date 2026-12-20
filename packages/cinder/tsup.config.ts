import { defineConfig } from "tsup";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  entry: [
    "src/index.ts",
    "src/tokens/index.ts",
    "src/theme/index.ts",
    "src/components/index.ts",
  ],
  format: ["esm", "cjs"],
  dts: true,
  splitting: true,
  sourcemap: true,
  clean: true,
  treeshake: true,
  external: ["react", "react-dom"],
  outExtension({ format }): { js: string; } {
    return {
      js: format === "esm" ? ".js" : ".cjs",
    };
  },
  async onSuccess(): Promise<void> {
    const stylesDir: string = path.resolve(__dirname, "src/styles");
    const masterCssPath: string = path.join(stylesDir, "cinder.css");
    const destCss: string = path.resolve(__dirname, "dist/styles.css");
    const masterCss: string = fs.readFileSync(masterCssPath, "utf-8");
    const importRegex: RegExp = /@import\s+["']\.\/([^"']+\.css)["'];/g;
    const moduleFiles: string[] = [];
    let match: RegExpExecArray | null = importRegex.exec(masterCss);
    while (match !== null) {
      moduleFiles.push(match[1]);
      match = importRegex.exec(masterCss);
    }
    let bundledCss: string =
      "/**\n * Cinder UI - Official Cinder Slate Design System Stylesheet\n */\n";
    for (const file of moduleFiles) {
      const filePath: string = path.join(stylesDir, file);
      if (!fs.existsSync(filePath)) {
        throw new Error(`Missing stylesheet module referenced in cinder.css: ${file}`);
      }
      bundledCss +=
        `\n/* --- Module: ${file} --- */\n` +
        fs.readFileSync(filePath, "utf-8");
    }
    fs.writeFileSync(destCss, bundledCss, "utf-8");
    console.log(`Bundled ${moduleFiles.length} modular styles into dist/styles.css`);
  },
});
