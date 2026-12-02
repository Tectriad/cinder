import type { IconDefinition } from "../types";
import { createTechIcons, type TechIconSpec } from "./tech-builder";

const BACKEND_SPECS: readonly TechIconSpec[] = [
  {
    name: "nodejs",
    label: "Node.js",
    category: "backend",
    tags: ["node", "v8", "javascript", "runtime"],
    aliases: ["node", "node-js"],
    brandColor: "#5fa04e",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M12 2.5 19.5 7v10L12 21.5 4.5 17V7L12 2.5z" } },
      { tag: "path", attrs: { d: "M9.5 15V9l5 6V9" } },
    ],
  },
  {
    name: "fastify",
    label: "Fastify",
    category: "backend",
    tags: ["node", "performance", "http", "framework"],
    aliases: ["fastify-io"],
    brandColor: "#38bdf8",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M4.5 6h15l-2.3 3.8H8.5l-1.5 2.2H16l-2 4H6.5l-2 4" } },
    ],
  },
  {
    name: "fastapi",
    label: "FastAPI",
    category: "backend",
    tags: ["python", "openapi", "pydantic", "async"],
    aliases: ["fast-api"],
    brandColor: "#009688",
    filledMode: "bold",
    outline: [
      { tag: "circle", attrs: { cx: 12, cy: 12, r: 8.5 } },
      { tag: "path", attrs: { d: "M13 6.5 8.5 13H12l-1 4.5 4.5-6.5H12l1-4.5z" } },
    ],
  },
  {
    name: "gin",
    label: "Gin",
    category: "backend",
    tags: ["golang", "http", "router"],
    aliases: ["gin-gonic"],
    brandColor: "#00add8",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M5 5h14l-7 8-7-8zM12 13v7M8 20h8" } },
      { tag: "circle", attrs: { cx: 12, cy: 8.5, r: 0.9, fill: "currentColor", stroke: "none" } },
    ],
  },
  {
    name: "fiber",
    label: "Fiber",
    category: "backend",
    tags: ["golang", "fasthttp", "express-style"],
    aliases: ["gofiber"],
    brandColor: "#00acd7",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M5 5.5h14l-3 4.5H9l-1.5 2H15l-2.5 4.5H7.5L5 20.5" } },
    ],
  },
  {
    name: "actix",
    label: "Actix",
    category: "backend",
    tags: ["rust", "actix-web", "actors"],
    aliases: ["actix-web"],
    brandColor: "#f97316",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M4.5 18.5 12 4.5l7.5 14" } },
      { tag: "path", attrs: { d: "M7.5 14.5h9M9 18.5l3-5 3 5" } },
    ],
  },
  {
    name: "axum",
    label: "Axum",
    category: "backend",
    tags: ["rust", "tokio", "hyper"],
    aliases: ["axum-rs"],
    brandColor: "#ea580c",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M12 3.5 4.5 18.5h4l3.5-7.5 3.5 7.5h4L12 3.5z" } },
      { tag: "circle", attrs: { cx: 12, cy: 15, r: 1.4, fill: "currentColor", stroke: "none" } },
    ],
  },
  {
    name: "grpc",
    label: "gRPC",
    category: "backend",
    tags: ["protobuf", "rpc", "microservices", "http2"],
    aliases: ["grpc-io"],
    brandColor: "#14b8a6",
    secondaryColor: "#2dd4bf",
    filledMode: "bold",
    outline: [
      { tag: "rect", attrs: { x: 3, y: 5.5, width: 18, height: 13, rx: 3 } },
      { tag: "path", attrs: { d: "M8.5 10 6 12l2.5 2M15.5 10 18 12l-2.5 2M10.5 12h3" } },
    ],
  },
];

export const TECH_BACKEND_ICONS: IconDefinition[] = createTechIcons(BACKEND_SPECS);
