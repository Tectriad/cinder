import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

const rawBase = (typeof process !== "undefined" && process.env.VITE_BASE_PATH) || "/";
const base = rawBase.endsWith("/") ? rawBase : `${rawBase}/`;

export default defineConfig({
  base,
  plugins: [react()],
  resolve: {
    alias: {
      "@tec-triad/cinder-ui/styles.css": fileURLToPath(new URL("../../packages/cinder/src/styles/cinder.css", import.meta.url)),
      "@tec-triad/cinder-ui": fileURLToPath(new URL("../../packages/cinder/src/index.ts", import.meta.url)),
      "@cinder-ui/core/styles.css": fileURLToPath(new URL("../../packages/cinder/src/styles/cinder.css", import.meta.url)),
      "@cinder-ui/core": fileURLToPath(new URL("../../packages/cinder/src/index.ts", import.meta.url)),
      "@cinderui/core/styles.css": fileURLToPath(new URL("../../packages/cinder/src/styles/cinder.css", import.meta.url)),
      "@cinderui/core": fileURLToPath(new URL("../../packages/cinder/src/index.ts", import.meta.url)),
      "@tec-triad/iconforge-core": fileURLToPath(new URL("../../packages/iconforge-core/src/index.ts", import.meta.url)),
      "@tec-triad/iconforge-react": fileURLToPath(new URL("../../packages/iconforge-react/src/index.ts", import.meta.url)),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id: string): string | undefined {
          if (id.includes("node_modules/lottie-web/")) {
            return "vendor-lottie";
          }
          if (id.includes("node_modules/chart.js/")) {
            return "vendor-charts";
          }
          if (
            id.includes("node_modules/react/") ||
            id.includes("node_modules/react-dom/") ||
            id.includes("node_modules/react-router-dom/") ||
            id.includes("node_modules/react-router/")
          ) {
            return "vendor-react";
          }
          return undefined;
        },
      },
    },
  },
  server: {
    port: 3000,
  },
});
