import type { IconDefinition } from "../types";
import { createTechIcons, type TechIconSpec } from "./tech-builder";

const MOBILE_SPECS: readonly TechIconSpec[] = [
  {
    name: "kotlin-multiplatform",
    label: "KMP",
    category: "mobile",
    tags: ["kmp", "kotlin", "cross-platform", "shared"],
    aliases: ["kmp", "kmm"],
    brandColor: "#7f52ff",
    secondaryColor: "#38bdf8",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M4 5h10l-5 5 5 5H4V5z" } },
      { tag: "rect", attrs: { x: 13.5, y: 8.5, width: 6.5, height: 11, rx: 1.5 } },
      { tag: "path", attrs: { d: "M16 17h1.5" } },
    ],
  },
  {
    name: "ionic",
    label: "Ionic",
    category: "mobile",
    tags: ["capacitor", "hybrid", "web-mobile"],
    aliases: ["ionic-framework"],
    brandColor: "#3880ff",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M15.6 4.8A8 8 0 1 0 19.2 8.4" } },
      { tag: "circle", attrs: { cx: 12, cy: 12, r: 3.5 } },
      { tag: "circle", attrs: { cx: 17.8, cy: 6.2, r: 1.4, fill: "currentColor", stroke: "none" } },
    ],
  },
  {
    name: "tauri",
    label: "Tauri",
    category: "mobile",
    tags: ["desktop", "rust", "webview", "cross-platform"],
    aliases: ["tauri-apps"],
    brandColor: "#eab308",
    secondaryColor: "#24c8db",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M16 7.5a5.5 5.5 0 0 0-9.5 3.8M8 16.5a5.5 5.5 0 0 0 9.5-3.8" } },
      { tag: "circle", attrs: { cx: 14.2, cy: 8.2, r: 2 } },
      { tag: "circle", attrs: { cx: 9.8, cy: 15.8, r: 2 } },
    ],
  },
];

export const TECH_MOBILE_ICONS: IconDefinition[] = createTechIcons(MOBILE_SPECS);
