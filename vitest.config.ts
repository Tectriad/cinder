import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@tec-triad/cinder-ui/styles.css": fileURLToPath(
        new URL("./packages/cinder/src/styles/cinder.css", import.meta.url),
      ),
      "@tec-triad/cinder-ui": fileURLToPath(
        new URL("./packages/cinder/src/index.ts", import.meta.url),
      ),
      "@cinder-ui/core/styles.css": fileURLToPath(
        new URL("./packages/cinder/src/styles/cinder.css", import.meta.url),
      ),
      "@cinder-ui/core": fileURLToPath(
        new URL("./packages/cinder/src/index.ts", import.meta.url),
      ),
      "@cinderui/core/styles.css": fileURLToPath(
        new URL("./packages/cinder/src/styles/cinder.css", import.meta.url),
      ),
      "@cinderui/core": fileURLToPath(
        new URL("./packages/cinder/src/index.ts", import.meta.url),
      ),
      "@tec-triad/iconforge-core": fileURLToPath(
        new URL("./packages/iconforge-core/src/index.ts", import.meta.url),
      ),
      "@tec-triad/iconforge-react": fileURLToPath(
        new URL("./packages/iconforge-react/src/index.ts", import.meta.url),
      ),
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: ["./tests/setup.ts"],
    include: ["tests/**/*.test.{ts,tsx}"],
    css: true,
    testTimeout: 15000,
    coverage: {
      provider: "v8",
      reporter: ["text", "json-summary", "lcov"],
      reportsDirectory: "./coverage",
      include: [
        "packages/cinder/src/**/*.{ts,tsx}",
        "packages/iconforge-core/src/**/*.ts",
        "packages/iconforge-react/src/**/*.{ts,tsx}",
        "apps/web/src/**/*.{ts,tsx}",
      ],
      exclude: [
        "**/*.d.ts",
        "**/types.ts",
        "**/types/index.ts",
        "**/index.ts",
        "**/vite-env.d.ts",
        "apps/web/src/main.tsx",
        "packages/iconforge-core/src/definitions/**",
      ],
    },
  },
});
