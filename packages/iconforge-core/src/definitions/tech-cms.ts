import type { IconDefinition } from "../types";
import { createTechIcons, type TechIconSpec } from "./tech-builder";

const CMS_SPECS: readonly TechIconSpec[] = [
  {
    name: "strapi",
    label: "Strapi",
    category: "cms",
    tags: ["headless-cms", "nodejs", "api", "content"],
    aliases: ["strapi-cms"],
    brandColor: "#4945ff",
    outline: [
      { tag: "path", attrs: { d: "M5 5h14v14l-5-5H5V5z" } },
    ],
  },
  {
    name: "contentful",
    label: "Contentful",
    category: "cms",
    tags: ["headless-cms", "content-model", "api"],
    aliases: ["contentful-cms"],
    brandColor: "#2478cc",
    secondaryColor: "#eab308",
    filledMode: "bold",
    outline: [
      { tag: "circle", attrs: { cx: 15.5, cy: 7.5, r: 2.3 } },
      { tag: "circle", attrs: { cx: 15.5, cy: 16.5, r: 2.3 } },
      { tag: "path", attrs: { d: "M13.5 7.5a6 6 0 0 0-6 4.5 6 6 0 0 0 6 4.5" } },
    ],
  },
  {
    name: "payload-cms",
    label: "Payload",
    category: "cms",
    tags: ["typescript", "nextjs", "headless-cms"],
    aliases: ["payload"],
    brandColor: "#64748b",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "m12 3.5 7.5 4.3v8.4L12 20.5V12L4.5 7.8 12 3.5z" } },
      { tag: "path", attrs: { d: "M4.5 12v4.2L12 20.5" } },
    ],
  },
  {
    name: "ghost",
    label: "Ghost",
    category: "cms",
    tags: ["publishing", "newsletters", "blog", "cms"],
    aliases: ["ghost-cms"],
    brandColor: "#38bdf8",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M4.5 6.5h5.5M14 6.5h5.5M4.5 12h15M4.5 17.5h9.5M17.5 17.5h2" } },
    ],
  },
  {
    name: "joomla",
    label: "Joomla",
    category: "cms",
    tags: ["php", "cms", "websites"],
    aliases: ["joomla-cms"],
    brandColor: "#5091cd",
    secondaryColor: "#f44321",
    filledMode: "solid",
    outline: [
      { tag: "circle", attrs: { cx: 8, cy: 8, r: 2.8 } },
      { tag: "circle", attrs: { cx: 16, cy: 8, r: 2.8 } },
      { tag: "circle", attrs: { cx: 8, cy: 16, r: 2.8 } },
      { tag: "circle", attrs: { cx: 16, cy: 16, r: 2.8 } },
    ],
  },
  {
    name: "prismic",
    label: "Prismic",
    category: "cms",
    tags: ["slices", "headless-cms", "nextjs"],
    aliases: ["prismic-io"],
    brandColor: "#5163ba",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M12 3.5 4.5 19h15L12 3.5z" } },
      { tag: "path", attrs: { d: "M12 3.5V19M8.5 14h7" } },
    ],
  },
  {
    name: "hygraph",
    label: "Hygraph",
    category: "cms",
    tags: ["graphcms", "federation", "graphql", "cms"],
    aliases: ["graphcms"],
    brandColor: "#6366f1",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M6 5v14M18 5v14M6 12l6-4 6 4" } },
    ],
  },
  {
    name: "builder-io",
    label: "Builder",
    category: "cms",
    tags: ["visual-cms", "qwik", "figma-to-code"],
    aliases: ["builder"],
    brandColor: "#ac7ef4",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M4.5 8.5 12 4.2l7.5 4.3-7.5 4.3-7.5-4.3z" } },
      { tag: "path", attrs: { d: "M4.5 8.5v7L12 19.8v-7M19.5 8.5v7L12 19.8" } },
    ],
  },
  {
    name: "framer",
    label: "Framer",
    category: "cms",
    tags: ["sites", "prototyping", "motion", "cms"],
    aliases: ["framer-sites"],
    brandColor: "#0055ff",
    outline: [
      { tag: "path", attrs: { d: "M6 3.5h12v5.5h-6L6 3.5zm0 5.5h6l6 5.5H6V9zm0 5.5h6v6l-6-6z" } },
    ],
  },
];

export const TECH_CMS_ICONS: IconDefinition[] = createTechIcons(CMS_SPECS);
