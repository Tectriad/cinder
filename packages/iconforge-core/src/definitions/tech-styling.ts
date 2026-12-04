import type { IconDefinition } from "../types";
import { createTechIcons, type TechIconSpec } from "./tech-builder";

const STYLING_SPECS: readonly TechIconSpec[] = [
  {
    name: "material-ui",
    label: "MUI",
    category: "frontend",
    tags: ["mui", "material", "design-system", "react"],
    aliases: ["mui"],
    brandColor: "#007fff",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M3.5 16V6.5L9 10l5.5-3.5v7L10 16M14.5 11.5l5-3V15l-5 3-3.5-2" } },
    ],
  },
  {
    name: "shadcn-ui",
    label: "shadcn",
    category: "frontend",
    tags: ["shadcn", "radix", "tailwind", "components"],
    aliases: ["shadcn"],
    brandColor: "#64748b",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M18.5 5.5 5.5 18.5M19 12.5 12.5 19" } },
    ],
  },
  {
    name: "radix-ui",
    label: "Radix",
    category: "frontend",
    tags: ["radix", "primitives", "headless", "accessible"],
    aliases: ["radix"],
    brandColor: "#a855f7",
    filledMode: "solid",
    outline: [
      { tag: "circle", attrs: { cx: 16.5, cy: 6.5, r: 2.5 } },
      { tag: "rect", attrs: { x: 5.5, y: 4, width: 5, height: 5, rx: 1 } },
      { tag: "path", attrs: { d: "M10.5 11.5v9a4.5 4.5 0 0 1 0-9z" } },
    ],
  },
  {
    name: "chakra-ui",
    label: "Chakra",
    category: "frontend",
    tags: ["chakra", "react", "design-system"],
    aliases: ["chakra"],
    brandColor: "#319795",
    filledMode: "bold",
    outline: [
      { tag: "circle", attrs: { cx: 12, cy: 12, r: 8.5 } },
      { tag: "path", attrs: { d: "M13 6.5 8.5 13H12l-1 4.5 4.5-6.5H12l1-4.5z" } },
    ],
  },
  {
    name: "ant-design",
    label: "Ant Design",
    category: "frontend",
    tags: ["antd", "alibaba", "enterprise-ui"],
    aliases: ["antd"],
    brandColor: "#1677ff",
    secondaryColor: "#ff4d4f",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M15.5 6.5 12 3.5 4.5 11a1.5 1.5 0 0 0 0 2L12 20.5l3.5-3" } },
      { tag: "path", attrs: { d: "M18 9.5 20.5 12 18 14.5" } },
      { tag: "circle", attrs: { cx: 12, cy: 12, r: 2 } },
    ],
  },
  {
    name: "daisyui",
    label: "DaisyUI",
    category: "frontend",
    tags: ["tailwind", "themes", "components"],
    aliases: ["daisy"],
    brandColor: "#eab308",
    secondaryColor: "#0ea5e9",
    filledMode: "bold",
    outline: [
      { tag: "circle", attrs: { cx: 12, cy: 12, r: 8.5 } },
      { tag: "circle", attrs: { cx: 12, cy: 12, r: 3 } },
      { tag: "path", attrs: { d: "M12 3.5v5.5M12 15v5.5M3.5 12H9M15 12h5.5" } },
    ],
  },
  {
    name: "bulma",
    label: "Bulma",
    category: "frontend",
    tags: ["css", "flexbox", "framework"],
    aliases: ["bulma-css"],
    brandColor: "#00d1b2",
    outline: [
      { tag: "path", attrs: { d: "m11 3.5-5.5 5.5-1.5 7 7 4.5 7.5-4.5-3.8-3.8L18 9l-7-5.5z" } },
    ],
  },
  {
    name: "postcss",
    label: "PostCSS",
    category: "frontend",
    tags: ["plugins", "autoprefixer", "css"],
    aliases: ["postcss-cli"],
    brandColor: "#dd3a0a",
    filledMode: "bold",
    outline: [
      { tag: "circle", attrs: { cx: 12, cy: 12, r: 8.5 } },
      { tag: "path", attrs: { d: "m12 4.5 6.5 11.5h-13L12 4.5z" } },
    ],
  },
  {
    name: "framer-motion",
    label: "Framer Motion",
    category: "frontend",
    tags: ["motion", "animation", "springs", "react"],
    aliases: ["motion"],
    brandColor: "#e11d48",
    secondaryColor: "#7c3aed",
    outline: [
      { tag: "path", attrs: { d: "M6 3.5h12v5.5h-6L6 3.5zm0 5.5h6l6 5.5H6V9zm0 5.5h6v6l-6-6z" } },
    ],
  },
  {
    name: "threejs",
    label: "Three.js",
    category: "frontend",
    tags: ["webgl", "webgpu", "3d", "canvas"],
    aliases: ["three", "three-js"],
    brandColor: "#38bdf8",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M4.5 5.5 19.5 9.5 9.5 19.5l-5-14z" } },
      { tag: "path", attrs: { d: "M8.5 12.5 14.5 8.5l-1.5 6-4.5-2z" } },
    ],
  },
];

export const TECH_STYLING_ICONS: IconDefinition[] = createTechIcons(STYLING_SPECS);
