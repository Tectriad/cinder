import type { IconDefinition } from "../types";

export const API_PLATFORM_ICONS: IconDefinition[] = [
  {
    name: "webhook-delivery",
    label: "Webhook Delivery",
    category: "backend",
    tags: ["webhook", "event", "callback", "payload", "http", "api"],
    aliases: ["webhook", "event-delivery"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2M6 17l3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06M12 6l3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 6, r: 2, fill: "currentColor" } },
        { tag: "circle", attrs: { cx: 6, cy: 17, r: 2, fill: "currentColor" } },
        { tag: "circle", attrs: { cx: 18, cy: 17, r: 2, fill: "currentColor" } },
      ],
      duotone: [
        { tag: "circle", attrs: { cx: 12, cy: 6, r: 2.5, fill: "currentColor", opacity: 0.2 } },
        { tag: "circle", attrs: { cx: 6, cy: 17, r: 2.5, fill: "currentColor", opacity: 0.2 } },
        { tag: "circle", attrs: { cx: 18, cy: 17, r: 2.5, fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2m3.43 2 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06M12 6l3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2", fill: "none", stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06", fill: "none", stroke: "#8b5cf6", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8", fill: "none", stroke: "#10b981", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2m3.43 2 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06M12 6l3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 6, r: 2, fill: "url(#icon-grad)" } },
        { tag: "circle", attrs: { cx: 6, cy: 17, r: 2, fill: "url(#icon-grad)" } },
        { tag: "circle", attrs: { cx: 18, cy: 17, r: 2, fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2m3.43 2 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06M12 6l3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "api-gateway",
    label: "API Gateway",
    category: "backend",
    tags: ["gateway", "proxy", "routing", "ingress", "microservices", "api"],
    aliases: ["ingress-gateway", "edge-proxy"],
    variants: {
      outline: [
        { tag: "rect", attrs: { x: 6, y: 5, width: 6, height: 14, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M2 12h4M12 8h4l2-2M12 12h6M12 16h4l2 2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 20, cy: 6, r: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 20, cy: 12, r: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 20, cy: 18, r: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M8 5h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm1 5.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd" } },
        { tag: "path", attrs: { d: "M2 12h4M12 8h4l2-2M12 12h6M12 16h4l2 2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 20, cy: 6, r: 2, fill: "currentColor" } },
        { tag: "circle", attrs: { cx: 20, cy: 12, r: 2, fill: "currentColor" } },
        { tag: "circle", attrs: { cx: 20, cy: 18, r: 2, fill: "currentColor" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 6, y: 5, width: 6, height: 14, rx: 2, fill: "currentColor", opacity: 0.2 } },
        { tag: "rect", attrs: { x: 6, y: 5, width: 6, height: 14, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M2 12h4M12 8h4l2-2M12 12h6M12 16h4l2 2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 20, cy: 6, r: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 20, cy: 12, r: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 20, cy: 18, r: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M2 12h4", fill: "none", stroke: "#f59e0b", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "rect", attrs: { x: 6, y: 5, width: 6, height: 14, rx: 2, fill: "#3b82f6", opacity: 0.2, stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M12 8h4l2-2M12 12h6M12 16h4l2 2", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 20, cy: 6, r: 1.5, fill: "#10b981" } },
        { tag: "circle", attrs: { cx: 20, cy: 12, r: 1.5, fill: "#38bdf8" } },
        { tag: "circle", attrs: { cx: 20, cy: 18, r: 1.5, fill: "#8b5cf6" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M8 5h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm1 5.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z", fill: "url(#icon-grad)", fillRule: "evenodd", clipRule: "evenodd" } },
        { tag: "path", attrs: { d: "M2 12h4M12 8h4l2-2M12 12h6M12 16h4l2 2", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 20, cy: 6, r: 2, fill: "url(#icon-grad)" } },
        { tag: "circle", attrs: { cx: 20, cy: 12, r: 2, fill: "url(#icon-grad)" } },
        { tag: "circle", attrs: { cx: 20, cy: 18, r: 2, fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "rect", attrs: { x: 6, y: 5, width: 6, height: 14, rx: 3, fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M2 12h4M12 8h4l2-2M12 12h6M12 16h4l2 2", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 20, cy: 6, r: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "circle", attrs: { cx: 20, cy: 12, r: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "circle", attrs: { cx: 20, cy: 18, r: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
      ],
    },
  },
  {
    name: "rate-limit",
    label: "Rate Limit",
    category: "backend",
    tags: ["throttle", "quota", "rps", "gauge", "limiter", "api"],
    aliases: ["throttle", "quota-gauge"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "m12 14 4-4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M3.34 17a9.5 9.5 0 1 1 17.32 0", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 14, r: 1.5, fill: "currentColor" } },
        { tag: "path", attrs: { d: "M6 20h12", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M12 3.5a9.5 9.5 0 0 0-8.66 13.5h17.32A9.5 9.5 0 0 0 12 3.5zm4.71 5.29a1 1 0 0 1 0 1.42l-4 4a1 1 0 1 1-1.42-1.42l4-4a1 1 0 0 1 1.42 0z", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd" } },
        { tag: "path", attrs: { d: "M6 20h12", fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M3.34 17a9.5 9.5 0 1 1 17.32 0Z", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "m12 14 4-4M3.34 17a9.5 9.5 0 1 1 17.32 0M6 20h12", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 14, r: 1.5, fill: "currentColor" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M3.34 17a9.5 9.5 0 0 1 13.66-12.5", fill: "none", stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M19 6.7a9.5 9.5 0 0 1 1.66 10.3", fill: "none", stroke: "#ef4444", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m12 14 4-4M6 20h12", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M12 3.5a9.5 9.5 0 0 0-8.66 13.5h17.32A9.5 9.5 0 0 0 12 3.5zm4.71 5.29a1 1 0 0 1 0 1.42l-4 4a1 1 0 1 1-1.42-1.42l4-4a1 1 0 0 1 1.42 0z", fill: "url(#icon-grad)", fillRule: "evenodd", clipRule: "evenodd" } },
        { tag: "path", attrs: { d: "M6 20h12", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "m12 14 4-4M3.34 17a9.5 9.5 0 1 1 17.32 0M6 20h12", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 14, r: 1.5, fill: "currentColor" } },
      ],
    },
  },
  {
    name: "request-tracing",
    label: "Request Tracing",
    category: "backend",
    tags: ["tracing", "opentelemetry", "spans", "waterfall", "latency", "observability"],
    aliases: ["distributed-tracing", "span-waterfall"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M4 4v15", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M4 6h4M4 12h6M4 18h8", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 8, y: 4.5, width: 10, height: 3, rx: 1, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "rect", attrs: { x: 10, y: 10.5, width: 11, height: 3, rx: 1, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "rect", attrs: { x: 12, y: 16.5, width: 9, height: 3, rx: 1, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M4 4v15M4 6h4M4 12h6M4 18h8", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 8, y: 4.5, width: 10, height: 3, rx: 1.25, fill: "currentColor" } },
        { tag: "rect", attrs: { x: 10, y: 10.5, width: 11, height: 3, rx: 1.25, fill: "currentColor" } },
        { tag: "rect", attrs: { x: 12, y: 16.5, width: 9, height: 3, rx: 1.25, fill: "currentColor" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 8, y: 4.5, width: 10, height: 3, rx: 1, fill: "currentColor", opacity: 0.25 } },
        { tag: "rect", attrs: { x: 10, y: 10.5, width: 11, height: 3, rx: 1, fill: "currentColor", opacity: 0.25 } },
        { tag: "rect", attrs: { x: 12, y: 16.5, width: 9, height: 3, rx: 1, fill: "currentColor", opacity: 0.25 } },
        { tag: "path", attrs: { d: "M4 4v15M4 6h4M4 12h6M4 18h8", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 8, y: 4.5, width: 10, height: 3, rx: 1, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "rect", attrs: { x: 10, y: 10.5, width: 11, height: 3, rx: 1, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "rect", attrs: { x: 12, y: 16.5, width: 9, height: 3, rx: 1, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M4 4v15M4 6h4M4 12h6M4 18h8", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 8, y: 4.5, width: 10, height: 3, rx: 1.25, fill: "#3b82f6" } },
        { tag: "rect", attrs: { x: 10, y: 10.5, width: 11, height: 3, rx: 1.25, fill: "#8b5cf6" } },
        { tag: "rect", attrs: { x: 12, y: 16.5, width: 9, height: 3, rx: 1.25, fill: "#10b981" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M4 4v15M4 6h4M4 12h6M4 18h8", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 8, y: 4.5, width: 10, height: 3, rx: 1.25, fill: "url(#icon-grad)" } },
        { tag: "rect", attrs: { x: 10, y: 10.5, width: 11, height: 3, rx: 1.25, fill: "url(#icon-grad)" } },
        { tag: "rect", attrs: { x: 12, y: 16.5, width: 9, height: 3, rx: 1.25, fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M4 4.5v14M4 6h4M4 12h6M4 18h8", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 8, y: 4.5, width: 10, height: 3, rx: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "rect", attrs: { x: 10, y: 10.5, width: 11, height: 3, rx: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "rect", attrs: { x: 12, y: 16.5, width: 9, height: 3, rx: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
      ],
    },
  },
  {
    name: "schema-validation",
    label: "Schema Validation",
    category: "backend",
    tags: ["json-schema", "zod", "validation", "contract", "api", "types"],
    aliases: ["json-validate", "contract-check"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M8 4H7a2 2 0 0 0-2 2v3a2 2 0 0 1-2 2 2 2 0 0 1 2 2v3a2 2 0 0 0 2 2h1", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M16 4h1a2 2 0 0 1 2 2v3a2 2 0 0 0 2 2 2 2 0 0 0-2 2v3a2 2 0 0 1-2 2h-1", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m9.5 12.5 1.8 1.8 3.7-4.3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M8 4H7a2 2 0 0 0-2 2v3a2 2 0 0 1-2 2 2 2 0 0 1 2 2v3a2 2 0 0 0 2 2h1M16 4h1a2 2 0 0 1 2 2v3a2 2 0 0 0 2 2 2 2 0 0 0-2 2v3a2 2 0 0 1-2 2h-1", fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m9.5 12.5 1.8 1.8 3.7-4.3", fill: "none", stroke: "currentColor", strokeWidth: 2.75, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 5, y: 4, width: 14, height: 16, rx: 3, fill: "currentColor", opacity: 0.16 } },
        { tag: "path", attrs: { d: "M8 4H7a2 2 0 0 0-2 2v3a2 2 0 0 1-2 2 2 2 0 0 1 2 2v3a2 2 0 0 0 2 2h1M16 4h1a2 2 0 0 1 2 2v3a2 2 0 0 0 2 2 2 2 0 0 0-2 2v3a2 2 0 0 1-2 2h-1m-6.5-7.5 1.8 1.8 3.7-4.3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M8 4H7a2 2 0 0 0-2 2v3a2 2 0 0 1-2 2 2 2 0 0 1 2 2v3a2 2 0 0 0 2 2h1M16 4h1a2 2 0 0 1 2 2v3a2 2 0 0 0 2 2 2 2 0 0 0-2 2v3a2 2 0 0 1-2 2h-1", fill: "none", stroke: "#6366f1", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m9.5 12.5 1.8 1.8 3.7-4.3", fill: "none", stroke: "#10b981", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M8 4H7a2 2 0 0 0-2 2v3a2 2 0 0 1-2 2 2 2 0 0 1 2 2v3a2 2 0 0 0 2 2h1M16 4h1a2 2 0 0 1 2 2v3a2 2 0 0 0 2 2 2 2 0 0 0-2 2v3a2 2 0 0 1-2 2h-1m-6.5-7.5 1.8 1.8 3.7-4.3", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M8 4H7a2 2 0 0 0-2 2v3a2 2 0 0 1-2 2 2 2 0 0 1 2 2v3a2 2 0 0 0 2 2h1M16 4h1a2 2 0 0 1 2 2v3a2 2 0 0 0 2 2 2 2 0 0 0-2 2v3a2 2 0 0 1-2 2h-1m-6.5-7.5 1.8 1.8 3.7-4.3", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "circuit-breaker",
    label: "Circuit Breaker",
    category: "backend",
    tags: ["resilience", "failover", "fallback", "fault-tolerance", "switch", "api"],
    aliases: ["failover-switch", "trip-switch"],
    variants: {
      outline: [
        { tag: "circle", attrs: { cx: 6, cy: 15, r: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 18, cy: 15, r: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M2 15h1.5M20.5 15H22M8 13.5 16 7M12 4v2M15.5 5l-1 1.5M8.5 5l1 1.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "circle", attrs: { cx: 6, cy: 15, r: 3, fill: "currentColor" } },
        { tag: "circle", attrs: { cx: 18, cy: 15, r: 3, fill: "currentColor" } },
        { tag: "path", attrs: { d: "M2 15h1.5M20.5 15H22M8 13.5 16 7M12 4v2M15.5 5l-1 1.5M8.5 5l1 1.5", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      duotone: [
        { tag: "circle", attrs: { cx: 6, cy: 15, r: 2.5, fill: "currentColor", opacity: 0.2 } },
        { tag: "circle", attrs: { cx: 18, cy: 15, r: 2.5, fill: "currentColor", opacity: 0.2 } },
        { tag: "circle", attrs: { cx: 6, cy: 15, r: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 18, cy: 15, r: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M2 15h1.5M20.5 15H22M8 13.5 16 7M12 4v2M15.5 5l-1 1.5M8.5 5l1 1.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "circle", attrs: { cx: 6, cy: 15, r: 2.5, fill: "none", stroke: "#3b82f6", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 18, cy: 15, r: 2.5, fill: "none", stroke: "#64748b", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M2 15h1.5M20.5 15H22M8 13.5 16 7", fill: "none", stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M12 4v2M15.5 5l-1 1.5M8.5 5l1 1.5", fill: "none", stroke: "#f59e0b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "circle", attrs: { cx: 6, cy: 15, r: 3, fill: "url(#icon-grad)" } },
        { tag: "circle", attrs: { cx: 18, cy: 15, r: 3, fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M2 15h1.5M20.5 15H22M8 13.5 16 7M12 4v2M15.5 5l-1 1.5M8.5 5l1 1.5", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      rounded: [
        { tag: "circle", attrs: { cx: 6, cy: 15, r: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "circle", attrs: { cx: 18, cy: 15, r: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "path", attrs: { d: "M2 15h1.5M20.5 15H22M8 13.5 16 7M12 4v2M15.5 5l-1 1.5M8.5 5l1 1.5", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "idempotency-key",
    label: "Idempotency Key",
    category: "backend",
    tags: ["idempotent", "dedup", "retry-safe", "key", "api", "request"],
    aliases: ["idempotent-key", "dedup-key"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M3 12a9 9 0 0 1 16.5-5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M20 3v4h-4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 9, cy: 16, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "m11.5 14 6.5-6M16 10l1.5 1.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M3 12a9 9 0 0 1 16.5-5M20 3v4h-4", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M9 12.5a3.5 3.5 0 1 0 2.9 5.4l1.1-1.1 5.7-5.7a1 1 0 1 0-1.4-1.4l-.8.8-.8-.8a1 1 0 0 0-1.4 1.4l.8.8-3.8 3.8A3.5 3.5 0 0 0 9 12.5zm0 2a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      duotone: [
        { tag: "circle", attrs: { cx: 9, cy: 16, r: 3, fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M3 12a9 9 0 0 1 16.5-5M20 3v4h-4m-4.5 7 6.5-6M16 10l1.5 1.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 9, cy: 16, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M3 12a9 9 0 0 1 16.5-5M20 3v4h-4", fill: "none", stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 9, cy: 16, r: 3, fill: "none", stroke: "#f59e0b", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "m11.5 14 6.5-6M16 10l1.5 1.5", fill: "none", stroke: "#f59e0b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M3 12a9 9 0 0 1 16.5-5M20 3v4h-4", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M9 12.5a3.5 3.5 0 1 0 2.9 5.4l6.8-6.8a1 1 0 1 0-1.4-1.4l-.8.8-.8-.8a1 1 0 0 0-1.4 1.4l.8.8-3.8 3.8A3.5 3.5 0 0 0 9 12.5zm0 2a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z", fill: "url(#icon-grad)", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M3 12a9 9 0 0 1 16.5-5M20 3v4h-4m-4.5 7 6.5-6M16 10l1.5 1.5", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 9, cy: 16, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
      ],
    },
  },
];
