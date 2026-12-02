import type { IconDefinition } from "../types";

export const ANALYTICS_ICONS: IconDefinition[] = [
  {
    name: "line-chart",
    label: "Line Chart",
    category: "analytics",
    tags: ["graph", "metrics", "timeseries", "analytics", "trend"],
    aliases: ["graph", "timeseries"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M3 3v16a2 2 0 0 0 2 2h16", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M19 9l-5 5-4-4-3 3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M3 2a1 1 0 0 1 1 1v16a1 1 0 0 0 1 1h16a1 1 0 1 1 0 2H5a3 3 0 0 1-3-3V3a1 1 0 0 1 1-1z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "M7 13l3-3 4 4 5-5v8H7v-4z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M7 13l3-3 4 4 5-5v9H7v-5z", fill: "currentColor", opacity: 0.22 } },
        { tag: "path", attrs: { d: "M3 3v16a2 2 0 0 0 2 2h16M19 9l-5 5-4-4-3 3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M3 3v16a2 2 0 0 0 2 2h16", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M19 9l-5 5-4-4-3 3", fill: "none", stroke: "#3b82f6", strokeWidth: 2.3, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 19, cy: 9, r: 1.5, fill: "#10b981" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M3 3v16a2 2 0 0 0 2 2h16M19 9l-5 5-4-4-3 3", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M3 3.5V18a3 3 0 0 0 3 3h14.5M18.5 9.5L14 14l-4-4-3 3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "pie-chart",
    label: "Pie Chart",
    category: "analytics",
    tags: ["donut", "distribution", "share", "report", "stats"],
    aliases: ["donut-chart", "distribution"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M21 12c.55 0 1-.45.95-1a10 10 0 0 0-8.95-8.95c-.55-.05-1 .4-1 .95v8a1 1 0 0 0 1 1h8z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M21.21 15.89A10 10 0 1 1 8 2.83", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M21.21 15.89A10 10 0 1 1 8 2.83c.55-.2 1.15.2 1.15.79v7.88a1.5 1.5 0 0 0 1.5 1.5h7.88c.6 0 .99.6.68 1.89z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "M21 11c.55 0 1-.45.95-1a10 10 0 0 0-8.95-8.95c-.55-.05-1 .4-1 .95v8a1 1 0 0 0 1 1h8z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M21 12c.55 0 1-.45.95-1a10 10 0 0 0-8.95-8.95c-.55-.05-1 .4-1 .95v8a1 1 0 0 0 1 1h8z", fill: "currentColor", opacity: 0.25 } },
        { tag: "path", attrs: { d: "M21 12c.55 0 1-.45.95-1a10 10 0 0 0-8.95-8.95c-.55-.05-1 .4-1 .95v8a1 1 0 0 0 1 1h8z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M21.21 15.89A10 10 0 1 1 8 2.83", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M21.21 15.89A10 10 0 1 1 8 2.83c.55-.2 1.15.2 1.15.79v7.88a1.5 1.5 0 0 0 1.5 1.5h7.88c.6 0 .99.6.68 1.89z", fill: "#3b82f6" } },
        { tag: "path", attrs: { d: "M21 11c.55 0 1-.45.95-1a10 10 0 0 0-8.95-8.95c-.55-.05-1 .4-1 .95v8a1 1 0 0 0 1 1h8z", fill: "#10b981" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M21.21 15.89A10 10 0 1 1 8 2.83c.55-.2 1.15.2 1.15.79v7.88a1.5 1.5 0 0 0 1.5 1.5h7.88c.6 0 .99.6.68 1.89zM21 11c.55 0 1-.45.95-1a10 10 0 0 0-8.95-8.95c-.55-.05-1 .4-1 .95v8a1 1 0 0 0 1 1h8z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M20.5 12c.55 0 1-.45.95-1a9.5 9.5 0 0 0-8.45-8.45c-.55-.05-1 .4-1 .95v7.5a1 1 0 0 0 1 1h7.5z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M20.7 15.6A9.5 9.5 0 1 1 8.4 3.3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
    },
  },
  {
    name: "trending-up",
    label: "Trending Up",
    category: "analytics",
    tags: ["growth", "increase", "profit", "bullish", "surge"],
    aliases: ["growth", "increase"],
    variants: {
      outline: [
        { tag: "polyline", attrs: { points: "22 7 13.5 15.5 8.5 10.5 2 17", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "polyline", attrs: { points: "16 7 22 7 22 13", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "polyline", attrs: { points: "22 7 13.5 15.5 8.5 10.5 2 17", fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "polygon", attrs: { points: "15 7 22 7 22 14 15 7", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M22 7l-8.5 8.5-5-5L2 17v3h20V7z", fill: "currentColor", opacity: 0.16 } },
        { tag: "polyline", attrs: { points: "22 7 13.5 15.5 8.5 10.5 2 17", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "polyline", attrs: { points: "16 7 22 7 22 13", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "polyline", attrs: { points: "22 7 13.5 15.5 8.5 10.5 2 17", fill: "none", stroke: "#10b981", strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "polyline", attrs: { points: "16 7 22 7 22 13", fill: "none", stroke: "#059669", strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "polyline", attrs: { points: "22 7 13.5 15.5 8.5 10.5 2 17", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "polyline", attrs: { points: "16 7 22 7 22 13", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      rounded: [
        { tag: "polyline", attrs: { points: "21.5 7.5 13.5 15.5 8.5 10.5 2.5 16.5", fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "polyline", attrs: { points: "16.5 7.5 21.5 7.5 21.5 12.5", fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "trending-down",
    label: "Trending Down",
    category: "analytics",
    tags: ["decline", "decrease", "drop", "loss", "bearish"],
    aliases: ["decline", "drop"],
    variants: {
      outline: [
        { tag: "polyline", attrs: { points: "22 17 13.5 8.5 8.5 13.5 2 7", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "polyline", attrs: { points: "16 17 22 17 22 11", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "polyline", attrs: { points: "22 17 13.5 8.5 8.5 13.5 2 7", fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "polygon", attrs: { points: "15 17 22 17 22 10 15 17", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M22 17l-8.5-8.5-5 5L2 7v13h20v-3z", fill: "currentColor", opacity: 0.16 } },
        { tag: "polyline", attrs: { points: "22 17 13.5 8.5 8.5 13.5 2 7", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "polyline", attrs: { points: "16 17 22 17 22 11", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "polyline", attrs: { points: "22 17 13.5 8.5 8.5 13.5 2 7", fill: "none", stroke: "#ef4444", strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "polyline", attrs: { points: "16 17 22 17 22 11", fill: "none", stroke: "#dc2626", strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "polyline", attrs: { points: "22 17 13.5 8.5 8.5 13.5 2 7", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "polyline", attrs: { points: "16 17 22 17 22 11", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      rounded: [
        { tag: "polyline", attrs: { points: "21.5 16.5 13.5 8.5 8.5 13.5 2.5 7.5", fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "polyline", attrs: { points: "16.5 16.5 21.5 16.5 21.5 11.5", fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "activity",
    label: "Activity Pulse",
    category: "analytics",
    tags: ["pulse", "heartbeat", "telemetry", "health", "monitor"],
    aliases: ["pulse", "telemetry"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0L6.41 10.54A2 2 0 0 1 4.49 12H2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0L6.41 10.54A2 2 0 0 1 4.49 12H2", fill: "none", stroke: "currentColor", strokeWidth: 2.6, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      duotone: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 9, fill: "currentColor", opacity: 0.14 } },
        { tag: "path", attrs: { d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0L6.41 10.54A2 2 0 0 1 4.49 12H2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0L6.41 10.54A2 2 0 0 1 4.49 12H2", fill: "none", stroke: "#3b82f6", strokeWidth: 2.3, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0L6.41 10.54A2 2 0 0 1 4.49 12H2", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.3, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M21.5 12h-2a2 2 0 0 0-1.93 1.46L15.2 21.5a.25.25 0 0 1-.48 0L9.28 2.5a.25.25 0 0 0-.48 0L6.45 10.54A2 2 0 0 1 4.5 12H2.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
];
