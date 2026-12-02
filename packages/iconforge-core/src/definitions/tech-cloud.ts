import type { IconDefinition } from "../types";
import { createTechIcons, type TechIconSpec } from "./tech-builder";

const CLOUD_SPECS: readonly TechIconSpec[] = [
  {
    name: "azure",
    label: "Azure",
    category: "cloud",
    tags: ["microsoft", "cloud", "aks", "entra"],
    aliases: ["microsoft-azure"],
    brandColor: "#0078d4",
    secondaryColor: "#0ea5e9",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M6.5 19.5 14.5 5H9L3 16.5h3.5z" } },
      { tag: "path", attrs: { d: "M10.5 16.5 12.5 19.5H20l-6.5-11-3 8z" } },
    ],
  },
  {
    name: "digitalocean",
    label: "DigitalOcean",
    category: "cloud",
    tags: ["droplet", "spaces", "paas", "cloud"],
    aliases: ["do-cloud"],
    brandColor: "#0080ff",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M12.5 19a7.5 7.5 0 1 0-7.5-7.5M12.5 19v-3.5h-3v3.5h3z" } },
      { tag: "rect", attrs: { x: 6.5, y: 15.5, width: 3, height: 3, rx: 0.6 } },
      { tag: "rect", attrs: { x: 4, y: 13.5, width: 2.5, height: 2.5, rx: 0.5 } },
    ],
  },
  {
    name: "vercel",
    label: "Vercel",
    category: "cloud",
    tags: ["nextjs", "edge", "hosting", "deployments"],
    aliases: ["vercel-cloud"],
    brandColor: "#64748b",
    outline: [
      { tag: "path", attrs: { d: "M12 4.5 20.5 19.5H3.5L12 4.5z" } },
    ],
  },
  {
    name: "netlify",
    label: "Netlify",
    category: "cloud",
    tags: ["jamstack", "edge-functions", "hosting", "cicd"],
    aliases: ["netlify-cloud"],
    brandColor: "#00c7b7",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M12 3.5 20.5 12 12 20.5 3.5 12 12 3.5z" } },
      { tag: "path", attrs: { d: "M12 7v10M7 12h10" } },
    ],
  },
  {
    name: "railway",
    label: "Railway",
    category: "cloud",
    tags: ["paas", "deployments", "infra", "cloud"],
    aliases: ["railway-app"],
    brandColor: "#a855f7",
    filledMode: "bold",
    outline: [
      { tag: "circle", attrs: { cx: 12, cy: 12, r: 8.5 } },
      { tag: "path", attrs: { d: "M5.5 10h11.5M6.5 14H17l-1.5 3H8" } },
    ],
  },
  {
    name: "aws-amplify",
    label: "Amplify",
    category: "cloud",
    tags: ["aws", "fullstack", "hosting", "mobile"],
    aliases: ["amplify"],
    brandColor: "#ff9900",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M3.5 18.5 9.5 6.5l2.8 5.5-4.3 6.5H3.5z" } },
      { tag: "path", attrs: { d: "M11 18.5 14 12l3.2 6.5H11zM14.2 5.5l6.3 13" } },
    ],
  },
  {
    name: "koyeb",
    label: "Koyeb",
    category: "cloud",
    tags: ["serverless", "gpu", "containers", "paas"],
    aliases: ["koyeb-cloud"],
    brandColor: "#12b886",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M4.5 8.5 12 4l7.5 4.5v7L12 20l-7.5-4.5v-7z" } },
      { tag: "path", attrs: { d: "M9 8v8M15 8l-6 4 6 4" } },
    ],
  },
  {
    name: "sst",
    label: "SST",
    category: "cloud",
    tags: ["ion", "aws", "serverless", "pulumi"],
    aliases: ["sst-dev"],
    brandColor: "#e27152",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M5 7h11l3 3.5H8L5 7z" } },
      { tag: "path", attrs: { d: "M5 13.5h11l3 3.5H8l-3-3.5z" } },
    ],
  },
  {
    name: "zeabur",
    label: "Zeabur",
    category: "cloud",
    tags: ["paas", "deploy", "containers", "cloud"],
    aliases: ["zeabur-app"],
    brandColor: "#6366f1",
    outline: [
      { tag: "path", attrs: { d: "M4.5 6h15l-9.5 6h9.5v6h-15l9.5-6h-9.5V6z" } },
    ],
  },
  {
    name: "northflank",
    label: "Northflank",
    category: "cloud",
    tags: ["containers", "kubernetes", "paas", "cloud"],
    aliases: ["northflank-io"],
    brandColor: "#2563eb",
    secondaryColor: "#38bdf8",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M4.5 18V6l7.5 4.8v9L4.5 18z" } },
      { tag: "path", attrs: { d: "M12 10.8 19.5 6v12L12 19.8v-9z" } },
    ],
  },
];

export const TECH_CLOUD_ICONS: IconDefinition[] = createTechIcons(CLOUD_SPECS);
