import type { IconDefinition } from "../types";

export const DEV_HARDWARE_ICONS: IconDefinition[] = [
  {
    name: "cpu",
    label: "CPU",
    category: "hardware",
    tags: ["processor", "chip", "silicon", "hardware", "compute"],
    aliases: ["processor", "chip"],
    variants: {
      outline: [
        { tag: "rect", attrs: { width: 16, height: 16, x: 4, y: 4, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { width: 6, height: 6, x: 9, y: 9, rx: 1, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm4 5a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1h-4z", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      duotone: [
        { tag: "rect", attrs: { width: 16, height: 16, x: 4, y: 4, rx: 2, fill: "currentColor", opacity: 0.2 } },
        { tag: "rect", attrs: { width: 16, height: 16, x: 4, y: 4, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { width: 6, height: 6, x: 9, y: 9, rx: 1, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2", fill: "none", stroke: "#f59e0b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { width: 16, height: 16, x: 4, y: 4, rx: 2, fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { width: 6, height: 6, x: 9, y: 9, rx: 1, fill: "#3b82f6", opacity: 0.25, stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm4 5a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1h-4z", fill: "url(#icon-grad)", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      rounded: [
        { tag: "rect", attrs: { width: 16, height: 16, x: 4, y: 4, rx: 3.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { width: 6, height: 6, x: 9, y: 9, rx: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "database",
    label: "Database",
    category: "databases",
    tags: ["storage", "sql", "data", "records", "table", "persistence"],
    aliases: ["sql", "storage"],
    variants: {
      outline: [
        { tag: "ellipse", attrs: { cx: 12, cy: 5, rx: 9, ry: 3, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M3 5v14a9 3 0 0 0 18 0V5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M3 12a9 3 0 0 0 18 0", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "ellipse", attrs: { cx: 12, cy: 5, rx: 9, ry: 3, fill: "currentColor" } },
        { tag: "path", attrs: { d: "M3 7.5v4c0 1.4 4.03 2.5 9 2.5s9-1.1 9-2.5v-4c-1.8 1.2-5.16 2-9 2s-7.2-.8-9-2z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "M3 14.5v4.5a9 3 0 0 0 18 0v-4.5c-1.8 1.2-5.16 2-9 2s-7.2-.8-9-2z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M3 5v14a9 3 0 0 0 18 0V5a9 3 0 0 0-18 0z", fill: "currentColor", opacity: 0.2 } },
        { tag: "ellipse", attrs: { cx: 12, cy: 5, rx: 9, ry: 3, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "ellipse", attrs: { cx: 12, cy: 5, rx: 9, ry: 3, fill: "#38bdf8", opacity: 0.25, stroke: "#0284c7", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M3 5v14a9 3 0 0 0 18 0V5", fill: "none", stroke: "#0284c7", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M3 12a9 3 0 0 0 18 0", fill: "none", stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "ellipse", attrs: { cx: 12, cy: 5, rx: 9, ry: 3, fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M3 7.5v4c0 1.4 4.03 2.5 9 2.5s9-1.1 9-2.5v-4c-1.8 1.2-5.16 2-9 2s-7.2-.8-9-2z", fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M3 14.5v4.5a9 3 0 0 0 18 0v-4.5c-1.8 1.2-5.16 2-9 2s-7.2-.8-9-2z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "ellipse", attrs: { cx: 12, cy: 5, rx: 9, ry: 3, fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
];
