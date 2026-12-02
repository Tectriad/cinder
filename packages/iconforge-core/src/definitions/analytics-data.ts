import type { IconDefinition } from "../types";

export const ANALYTICS_DATA_ICONS: IconDefinition[] = [
  {
    name: "data-lineage",
    label: "Data Lineage",
    category: "analytics",
    tags: ["lineage", "dag", "provenance", "upstream", "downstream", "data"],
    aliases: ["lineage-graph", "data-provenance"],
    variants: {
      outline: [
        { tag: "rect", attrs: { x: 2, y: 9, width: 6, height: 6, rx: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "rect", attrs: { x: 16, y: 3, width: 6, height: 6, rx: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "rect", attrs: { x: 16, y: 15, width: 6, height: 6, rx: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M8 12h4M16 6h-2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "rect", attrs: { x: 2, y: 9, width: 6, height: 6, rx: 1.75, fill: "currentColor" } },
        { tag: "rect", attrs: { x: 16, y: 3, width: 6, height: 6, rx: 1.75, fill: "currentColor" } },
        { tag: "rect", attrs: { x: 16, y: 15, width: 6, height: 6, rx: 1.75, fill: "currentColor" } },
        { tag: "path", attrs: { d: "M8 12h4M16 6h-2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 2, y: 9, width: 6, height: 6, rx: 1.5, fill: "currentColor", opacity: 0.2 } },
        { tag: "rect", attrs: { x: 16, y: 3, width: 6, height: 6, rx: 1.5, fill: "currentColor", opacity: 0.2 } },
        { tag: "rect", attrs: { x: 16, y: 15, width: 6, height: 6, rx: 1.5, fill: "currentColor", opacity: 0.2 } },
        { tag: "rect", attrs: { x: 2, y: 9, width: 6, height: 6, rx: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "rect", attrs: { x: 16, y: 3, width: 6, height: 6, rx: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "rect", attrs: { x: 16, y: 15, width: 6, height: 6, rx: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M8 12h4M16 6h-2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M8 12h4M16 6h-2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 2, y: 9, width: 6, height: 6, rx: 1.5, fill: "#3b82f6", opacity: 0.2, stroke: "#3b82f6", strokeWidth: 2 } },
        { tag: "rect", attrs: { x: 16, y: 3, width: 6, height: 6, rx: 1.5, fill: "#10b981", opacity: 0.2, stroke: "#10b981", strokeWidth: 2 } },
        { tag: "rect", attrs: { x: 16, y: 15, width: 6, height: 6, rx: 1.5, fill: "#8b5cf6", opacity: 0.2, stroke: "#8b5cf6", strokeWidth: 2 } },
      ],
      gradient: [
        { tag: "rect", attrs: { x: 2, y: 9, width: 6, height: 6, rx: 1.75, fill: "url(#icon-grad)" } },
        { tag: "rect", attrs: { x: 16, y: 3, width: 6, height: 6, rx: 1.75, fill: "url(#icon-grad)" } },
        { tag: "rect", attrs: { x: 16, y: 15, width: 6, height: 6, rx: 1.75, fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M8 12h4M16 6h-2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      rounded: [
        { tag: "rect", attrs: { x: 2, y: 9, width: 6, height: 6, rx: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "rect", attrs: { x: 16, y: 3, width: 6, height: 6, rx: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "rect", attrs: { x: 16, y: 15, width: 6, height: 6, rx: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "path", attrs: { d: "M8 12h4M16 6h-2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "cohort-analysis",
    label: "Cohort Analysis",
    category: "analytics",
    tags: ["cohort", "retention", "matrix", "churn", "analytics", "saas"],
    aliases: ["retention-matrix", "cohort-chart"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M3 3v16a2 2 0 0 0 2 2h16", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 7, y: 5, width: 13, height: 3, rx: 0.75, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "rect", attrs: { x: 7, y: 10, width: 9, height: 3, rx: 0.75, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "rect", attrs: { x: 7, y: 15, width: 5, height: 3, rx: 0.75, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M3 3v16a2 2 0 0 0 2 2h16", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 7, y: 5, width: 13, height: 3.25, rx: 1, fill: "currentColor" } },
        { tag: "rect", attrs: { x: 7, y: 10, width: 9, height: 3.25, rx: 1, fill: "currentColor" } },
        { tag: "rect", attrs: { x: 7, y: 15, width: 5, height: 3.25, rx: 1, fill: "currentColor" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 7, y: 5, width: 13, height: 3, rx: 0.75, fill: "currentColor", opacity: 0.3 } },
        { tag: "rect", attrs: { x: 7, y: 10, width: 9, height: 3, rx: 0.75, fill: "currentColor", opacity: 0.2 } },
        { tag: "rect", attrs: { x: 7, y: 15, width: 5, height: 3, rx: 0.75, fill: "currentColor", opacity: 0.12 } },
        { tag: "path", attrs: { d: "M3 3v16a2 2 0 0 0 2 2h16", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 7, y: 5, width: 13, height: 3, rx: 0.75, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "rect", attrs: { x: 7, y: 10, width: 9, height: 3, rx: 0.75, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "rect", attrs: { x: 7, y: 15, width: 5, height: 3, rx: 0.75, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M3 3v16a2 2 0 0 0 2 2h16", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 7, y: 5, width: 13, height: 3, rx: 1, fill: "#3b82f6" } },
        { tag: "rect", attrs: { x: 7, y: 10, width: 9, height: 3, rx: 1, fill: "#6366f1" } },
        { tag: "rect", attrs: { x: 7, y: 15, width: 5, height: 3, rx: 1, fill: "#10b981" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M3 3v16a2 2 0 0 0 2 2h16", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 7, y: 5, width: 13, height: 3.25, rx: 1, fill: "url(#icon-grad)" } },
        { tag: "rect", attrs: { x: 7, y: 10, width: 9, height: 3.25, rx: 1, fill: "url(#icon-grad)" } },
        { tag: "rect", attrs: { x: 7, y: 15, width: 5, height: 3.25, rx: 1, fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M3 3v15a3 3 0 0 0 3 3h15", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 7, y: 5, width: 13, height: 3, rx: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "rect", attrs: { x: 7, y: 10, width: 9, height: 3, rx: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "rect", attrs: { x: 7, y: 15, width: 5, height: 3, rx: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
      ],
    },
  },
  {
    name: "funnel-analysis",
    label: "Funnel Analysis",
    category: "analytics",
    tags: ["funnel", "conversion", "pipeline", "dropoff", "stages", "analytics"],
    aliases: ["conversion-funnel", "sales-funnel"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M3 4h18l-2 4H5zM6 10.5h12l-2 4H8zM9 17h6l-1 3.5h-4z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M3 4h18l-2 4H5zM6 10.5h12l-2 4H8zM9 17h6l-1 3.5h-4z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M3 4h18l-2 4H5zM6 10.5h12l-2 4H8zM9 17h6l-1 3.5h-4z", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M3 4h18l-2 4H5zM6 10.5h12l-2 4H8zM9 17h6l-1 3.5h-4z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M3 4h18l-2 4H5z", fill: "#3b82f6" } },
        { tag: "path", attrs: { d: "M6 10.5h12l-2 4H8z", fill: "#6366f1" } },
        { tag: "path", attrs: { d: "M9 17h6l-1 3.5h-4z", fill: "#10b981" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M3 4h18l-2 4H5zM6 10.5h12l-2 4H8zM9 17h6l-1 3.5h-4z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M3 4h18l-2 4H5zM6 10.5h12l-2 4H8zM9 17h6l-1 3.5h-4z", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "anomaly-detection",
    label: "Anomaly Detection",
    category: "analytics",
    tags: ["anomaly", "outlier", "spike", "alert", "telemetry", "monitoring"],
    aliases: ["outlier-detection", "spike-alert"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M2 16h4.5l2 3L12 6l3.5 13 2-3H22", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 6, r: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M2 16h4.5l2 3L12 6l3.5 13 2-3H22", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 6, r: 3.25, fill: "currentColor" } },
      ],
      duotone: [
        { tag: "circle", attrs: { cx: 12, cy: 6, r: 3, fill: "currentColor", opacity: 0.25 } },
        { tag: "path", attrs: { d: "M2 16h4.5l2 3L12 6l3.5 13 2-3H22", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 6, r: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M2 16h4.5l2 3L12 6l3.5 13 2-3H22", fill: "none", stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 6, r: 2.75, fill: "#ef4444", opacity: 0.2, stroke: "#ef4444", strokeWidth: 2 } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M2 16h4.5l2 3L12 6l3.5 13 2-3H22", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 6, r: 3.25, fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M2 16h4.5l2 3L12 6l3.5 13 2-3H22", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 6, r: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
      ],
    },
  },
  {
    name: "data-pipeline",
    label: "Data Pipeline",
    category: "analytics",
    tags: ["etl", "elt", "ingest", "stream", "workflow", "warehouse"],
    aliases: ["etl-pipeline", "data-flow"],
    variants: {
      outline: [
        { tag: "ellipse", attrs: { cx: 5.5, cy: 6.5, rx: 3.5, ry: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M2 6.5v10.5c0 .8 1.6 1.5 3.5 1.5S9 17.8 9 17V6.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M10.5 12h4m-1.5-2 2 2-2 2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 16, y: 5.5, width: 6, height: 13, rx: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M16 10h6M16 14h6", fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
      filled: [
        { tag: "ellipse", attrs: { cx: 5.5, cy: 6.5, rx: 3.5, ry: 1.5, fill: "currentColor" } },
        { tag: "path", attrs: { d: "M2 9.25V17c0 .8 1.6 1.5 3.5 1.5S9 17.8 9 17V9.25c-.8.5-2.1.75-3.5.75s-2.7-.25-3.5-.75z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "M10.5 12h4m-1.5-2 2 2-2 2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M17.5 5.5h3A1.5 1.5 0 0 1 22 7v2h-6V7a1.5 1.5 0 0 1 1.5-1.5zM16 10.5h6v3h-6v-3zm0 4.5h6v2a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 16 17v-2z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M2 6.5v10.5c0 .8 1.6 1.5 3.5 1.5S9 17.8 9 17V6.5a3.5 1.5 0 0 0-7 0z", fill: "currentColor", opacity: 0.2 } },
        { tag: "rect", attrs: { x: 16, y: 5.5, width: 6, height: 13, rx: 1.5, fill: "currentColor", opacity: 0.2 } },
        { tag: "ellipse", attrs: { cx: 5.5, cy: 6.5, rx: 3.5, ry: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M2 6.5v10.5c0 .8 1.6 1.5 3.5 1.5S9 17.8 9 17V6.5M10.5 12h4m-1.5-2 2 2-2 2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 16, y: 5.5, width: 6, height: 13, rx: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M16 10h6M16 14h6", fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
      multicolor: [
        { tag: "ellipse", attrs: { cx: 5.5, cy: 6.5, rx: 3.5, ry: 1.5, fill: "#38bdf8", opacity: 0.25, stroke: "#0284c7", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M2 6.5v10.5c0 .8 1.6 1.5 3.5 1.5S9 17.8 9 17V6.5", fill: "none", stroke: "#0284c7", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M10.5 12h4m-1.5-2 2 2-2 2", fill: "none", stroke: "#10b981", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 16, y: 5.5, width: 6, height: 13, rx: 1.5, fill: "#8b5cf6", opacity: 0.15, stroke: "#8b5cf6", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M16 10h6M16 14h6", fill: "none", stroke: "#8b5cf6", strokeWidth: 2 } },
      ],
      gradient: [
        { tag: "ellipse", attrs: { cx: 5.5, cy: 6.5, rx: 3.5, ry: 1.5, fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M2 9.25V17c0 .8 1.6 1.5 3.5 1.5S9 17.8 9 17V9.25c-.8.5-2.1.75-3.5.75s-2.7-.25-3.5-.75z", fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M10.5 12h4m-1.5-2 2 2-2 2", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M17.5 5.5h3A1.5 1.5 0 0 1 22 7v2h-6V7a1.5 1.5 0 0 1 1.5-1.5zM16 10.5h6v3h-6v-3zm0 4.5h6v2a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 16 17v-2z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "ellipse", attrs: { cx: 5.5, cy: 6.5, rx: 3.5, ry: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "path", attrs: { d: "M2 6.5v10.5c0 .8 1.6 1.5 3.5 1.5S9 17.8 9 17V6.5M10.5 12h4m-1.5-2 2 2-2 2", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 16, y: 5.5, width: 6, height: 13, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "path", attrs: { d: "M16 10h6M16 14h6", fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
    },
  },
];
