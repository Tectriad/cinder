import type { IconDefinition } from "../types";
import { createTechIcons, type TechIconSpec } from "./tech-builder";

const DESIGN_SPECS: readonly TechIconSpec[] = [
  {
    name: "penpot",
    label: "Penpot",
    category: "design",
    tags: ["penpot", "design", "opensource", "svg"],
    aliases: ["penpot-app"],
    brandColor: "#10b981",
    secondaryColor: "#14b8a6",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M7 19.5V8l5-4 5 4v11.5" } },
      { tag: "path", attrs: { d: "M7 12h10M12 4v15.5" } },
    ],
  },
  {
    name: "sketch",
    label: "Sketch",
    category: "design",
    tags: ["sketch", "design", "macos", "ui"],
    aliases: ["sketch-app"],
    brandColor: "#f59e0b",
    secondaryColor: "#eab308",
    filledMode: "bold",
    outline: [
      { tag: "polygon", attrs: { points: "7 5 17 5 20.5 10 12 19.5 3.5 10" } },
      { tag: "path", attrs: { d: "M3.5 10h17M7 5l2 5 3 9.5L15 10l2-5" } },
    ],
  },
  {
    name: "affinity",
    label: "Affinity",
    category: "design",
    tags: ["affinity", "designer", "photo", "serif"],
    aliases: ["affinity-designer"],
    brandColor: "#0284c7",
    secondaryColor: "#38bdf8",
    filledMode: "bold",
    outline: [
      { tag: "polygon", attrs: { points: "12 4.5 19.5 18.5 4.5 18.5" } },
      { tag: "polyline", attrs: { points: "9 15 15 15 12 9.5" } },
    ],
  },
  {
    name: "excalidraw",
    label: "Excalidraw",
    category: "design",
    tags: ["excalidraw", "whiteboard", "sketch", "diagram"],
    aliases: ["excalidraw-app"],
    brandColor: "#6366f1",
    secondaryColor: "#8b5cf6",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M5 16.5 15.5 6l3 3L8 19.5H5v-3z" } },
      { tag: "path", attrs: { d: "m13 8.5 3 3M11 19.5h7.5" } },
    ],
  },
  {
    name: "plantuml",
    label: "PlantUML",
    category: "design",
    tags: ["plantuml", "uml", "diagram", "architecture"],
    aliases: ["puml"],
    brandColor: "#10b981",
    secondaryColor: "#059669",
    filledMode: "bold",
    outline: [
      { tag: "rect", attrs: { x: 4, y: 4, width: 7, height: 5, rx: 1 } },
      { tag: "rect", attrs: { x: 13, y: 15, width: 7, height: 5, rx: 1 } },
      { tag: "path", attrs: { d: "M11 6.5h5.5V15M7.5 9v8.5H13" } },
    ],
  },
];

export const TECH_DESIGN_ICONS: IconDefinition[] = createTechIcons(DESIGN_SPECS);
