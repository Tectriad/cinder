import type { IconDefinition } from "../types";
import { createTechIcons, type TechIconSpec } from "./tech-builder";

const API_TOOL_SPECS: readonly TechIconSpec[] = [
  {
    name: "stoplight",
    label: "Stoplight",
    category: "backend",
    tags: ["openapi", "design-first", "api"],
    aliases: ["stoplight-io"],
    brandColor: "#2563eb",
    filledMode: "bold",
    outline: [
      { tag: "rect", attrs: { x: 7, y: 3, width: 10, height: 18, rx: 4 } },
      { tag: "circle", attrs: { cx: 12, cy: 7.5, r: 1.4 } },
      { tag: "circle", attrs: { cx: 12, cy: 12, r: 1.4 } },
      { tag: "circle", attrs: { cx: 12, cy: 16.5, r: 1.4 } },
    ],
  },
  {
    name: "scalar",
    label: "Scalar",
    category: "backend",
    tags: ["openapi", "api-docs", "playground"],
    aliases: ["scalar-docs"],
    brandColor: "#64748b",
    filledMode: "bold",
    outline: [
      { tag: "circle", attrs: { cx: 12, cy: 12, r: 8.5 } },
      { tag: "path", attrs: { d: "m8.5 15.5 7-7M11 8.5h4.5V13" } },
    ],
  },
  {
    name: "kong",
    label: "Kong",
    category: "backend",
    tags: ["api-gateway", "mesh", "lua", "nginx"],
    aliases: ["kong-gateway"],
    brandColor: "#0ea5e9",
    secondaryColor: "#22d3ee",
    outline: [
      { tag: "path", attrs: { d: "M4.5 17 8 9.5l4 2 4-5 3.5 6.8-2.8 3.7h-4l-1.7-2.8-1.7 2.8H4.5z" } },
    ],
  },
  {
    name: "tyk",
    label: "Tyk",
    category: "backend",
    tags: ["api-gateway", "golang", "open-source"],
    aliases: ["tyk-io"],
    brandColor: "#14b8a6",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M4.5 6.5h15M12 6.5v12.5M8.5 10.5l3.5-4 3.5 4" } },
    ],
  },
  {
    name: "apigee",
    label: "Apigee",
    category: "backend",
    tags: ["google-cloud", "api-management", "gateway"],
    aliases: ["gcp-apigee"],
    brandColor: "#ff6d00",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M12 3.5 4.5 18.5h3.8l3.7-7.5 3.7 7.5h3.8L12 3.5z" } },
      { tag: "path", attrs: { d: "M7.5 14h9" } },
    ],
  },
  {
    name: "gravitee",
    label: "Gravitee",
    category: "backend",
    tags: ["api-management", "gateway", "event-native"],
    aliases: ["gravitee-io"],
    brandColor: "#8b5cf6",
    filledMode: "bold",
    outline: [
      { tag: "circle", attrs: { cx: 12, cy: 12, r: 8.5 } },
      { tag: "circle", attrs: { cx: 12, cy: 12, r: 2.8 } },
      { tag: "path", attrs: { d: "M14.8 12h5.7" } },
    ],
  },
  {
    name: "websocket",
    label: "WebSocket",
    category: "backend",
    tags: ["ws", "realtime", "bidirectional", "protocol"],
    aliases: ["ws"],
    brandColor: "#38bdf8",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M4.5 8.5h12L13.8 5.5M19.5 15.5h-12l2.7 3M7.5 4.5v4M16.5 15.5v4" } },
    ],
  },
  {
    name: "socket-io",
    label: "Socket.IO",
    category: "backend",
    tags: ["realtime", "events", "nodejs", "websocket"],
    aliases: ["socketio"],
    brandColor: "#64748b",
    filledMode: "bold",
    outline: [
      { tag: "circle", attrs: { cx: 12, cy: 12, r: 8.5 } },
      { tag: "path", attrs: { d: "M11 11h1l2.8-3.8L11 11zM12 13h1l-3.8 3.8L12 13z" } },
    ],
  },
  {
    name: "kafka",
    label: "Kafka",
    category: "backend",
    tags: ["apache-kafka", "streaming", "events", "broker"],
    aliases: ["apache-kafka"],
    brandColor: "#38bdf8",
    filledMode: "bold",
    outline: [
      { tag: "circle", attrs: { cx: 8, cy: 12, r: 2.8 } },
      { tag: "circle", attrs: { cx: 8, cy: 5.5, r: 1.8 } },
      { tag: "circle", attrs: { cx: 8, cy: 18.5, r: 1.8 } },
      { tag: "circle", attrs: { cx: 16.5, cy: 7.5, r: 1.8 } },
      { tag: "circle", attrs: { cx: 16.5, cy: 16.5, r: 1.8 } },
      { tag: "path", attrs: { d: "M8 7.3v1.9M8 14.8v1.9M10.4 10.6l4.4-2.2M10.4 13.4l4.4 2.2" } },
    ],
  },
];

export const TECH_API_TOOL_ICONS: IconDefinition[] = createTechIcons(API_TOOL_SPECS);
