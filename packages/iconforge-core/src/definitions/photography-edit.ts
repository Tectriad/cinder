import type { IconDefinition } from "../types";

export const PHOTOGRAPHY_EDIT_ICONS: IconDefinition[] = [
  {
    name: "flash-off",
    label: "Flash Off",
    category: "photography",
    tags: ["no-flash", "strobe-off", "disabled", "camera"],
    aliases: ["no-flash"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M10.51 4.86L13.12 2.17a.5.5 0 0 1 .86.46L12.6 6.95", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M15.66 10H20a1 1 0 0 1 .78 1.63l-1.72 1.77", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M16.27 16.27l-5.39 5.56a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14H4a1 1 0 0 1-.78-1.63l4.51-4.64", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 2, y1: 2, x2: 22, y2: 22, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M2.7 1.3a1 1 0 0 0-1.4 1.4l18 18a1 1 0 0 0 1.4-1.4l-18-18z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "M14 2.6L10.5 6.1l4.9 4.9H20a1 1 0 0 1 .78 1.63l-2.4 2.48 3 3-8.6 8.85a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14H4a1 1 0 0 1-.78-1.63l4.2-4.32-3.7-3.7L14 2.6z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46L12.06 9A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14H4z", fill: "currentColor", opacity: 0.14 } },
        { tag: "path", attrs: { d: "M10.51 4.86L13.12 2.17a.5.5 0 0 1 .86.46L12.6 6.95M15.66 10H20a1 1 0 0 1 .78 1.63l-1.72 1.77M16.27 16.27l-5.39 5.56a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14H4a1 1 0 0 1-.78-1.63l4.51-4.64", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 2, y1: 2, x2: 22, y2: 22, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M10.51 4.86L13.12 2.17a.5.5 0 0 1 .86.46L12.6 6.95M15.66 10H20a1 1 0 0 1 .78 1.63l-1.72 1.77M16.27 16.27l-5.39 5.56a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14H4a1 1 0 0 1-.78-1.63l4.51-4.64", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 2, y1: 2, x2: 22, y2: 22, stroke: "#ef4444", strokeWidth: 2.2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M10.51 4.86L13.12 2.17a.5.5 0 0 1 .86.46L12.6 6.95M15.66 10H20a1 1 0 0 1 .78 1.63l-1.72 1.77M16.27 16.27l-5.39 5.56a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14H4a1 1 0 0 1-.78-1.63l4.51-4.64", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 2, y1: 2, x2: 22, y2: 22, stroke: "url(#icon-grad)", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M10.8 4.8L13 2.5a.5.5 0 0 1 .85.45l-1.2 4M15.7 10H19.5a1 1 0 0 1 .75 1.65l-1.4 1.5M16 16.2l-5 5.2a.5.5 0 0 1-.85-.45l1.8-5.8a1 1 0 0 0-.9-1H4.5a1 1 0 0 1-.75-1.65l4.1-4.2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 2.5, y1: 2.5, x2: 21.5, y2: 21.5, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
    },
  },
  {
    name: "crop",
    label: "Crop",
    category: "photography",
    tags: ["trim", "resize", "aspect", "cut", "edit"],
    aliases: ["trim", "resize-frame"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M6 2v14a2 2 0 0 0 2 2h14", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M18 22V8a2 2 0 0 0-2-2H2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M6 1a1 1 0 0 1 1 1v3h9a3 3 0 0 1 3 3v9h3a1 1 0 1 1 0 2h-3v3a1 1 0 1 1-2 0v-3H8a3 3 0 0 1-3-3V7H2a1 1 0 1 1 0-2h3V2a1 1 0 0 1 1-1zm1 6v9a1 1 0 0 0 1 1h9V8a1 1 0 0 0-1-1H7z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 6, y: 6, width: 12, height: 12, rx: 1, fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M6 2v14a2 2 0 0 0 2 2h14M18 22V8a2 2 0 0 0-2-2H2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M6 2v14a2 2 0 0 0 2 2h14", fill: "none", stroke: "#3b82f6", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M18 22V8a2 2 0 0 0-2-2H2", fill: "none", stroke: "#1d4ed8", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M6 2v14a2 2 0 0 0 2 2h14M18 22V8a2 2 0 0 0-2-2H2", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M6 2.5V15a3 3 0 0 0 3 3h12.5M18 21.5V9a3 3 0 0 0-3-3H2.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "sliders-horizontal",
    label: "Adjust Sliders",
    category: "photography",
    tags: ["adjustments", "filters", "settings", "equalizer", "tuning"],
    aliases: ["adjustments", "tone"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M14 2v4M8 10v4M16 18v4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3", fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 4, r: 2.5, fill: "currentColor" } },
        { tag: "circle", attrs: { cx: 10, cy: 12, r: 2.5, fill: "currentColor" } },
        { tag: "circle", attrs: { cx: 14, cy: 20, r: 2.5, fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", opacity: 0.45 } },
        { tag: "path", attrs: { d: "M14 2v4M8 10v4M16 18v4", fill: "none", stroke: "currentColor", strokeWidth: 2.4, strokeLinecap: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3", fill: "none", stroke: "#94a3b8", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 14, y1: 2, x2: 14, y2: 6, stroke: "#3b82f6", strokeWidth: 2.5, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 8, y1: 10, x2: 8, y2: 14, stroke: "#8b5cf6", strokeWidth: 2.5, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 16, y1: 18, x2: 16, y2: 22, stroke: "#10b981", strokeWidth: 2.5, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.2, strokeLinecap: "round" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M20.5 4H14M10 4H3.5M20.5 12H12M8 12H3.5M20.5 20H16M12 20H3.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 4, r: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 10, cy: 12, r: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 14, cy: 20, r: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
    },
  },
  {
    name: "wand",
    label: "Magic Wand",
    category: "photography",
    tags: ["retouch", "enhance", "auto-fix", "magic", "filter"],
    aliases: ["retouch", "enhance"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M21.64 3.64l-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 7l3 3M5 6v4M19 14v4M10 2v2M7 8H3M21 16h-4M11 3H9", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M21.64 3.64l-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "M5 6v4M19 14v4M10 2v2M7 8H3M21 16h-4M11 3H9", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M21.64 3.64l-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72z", fill: "currentColor", opacity: 0.22 } },
        { tag: "path", attrs: { d: "M21.64 3.64l-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 7l3 3M5 6v4M19 14v4M7 8H3M21 16h-4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M21.64 3.64l-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72z", fill: "#3b82f6" } },
        { tag: "path", attrs: { d: "M5 6v4M19 14v4M10 2v2M7 8H3M21 16h-4M11 3H9", fill: "none", stroke: "#f59e0b", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M21.64 3.64l-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72z", fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M5 6v4M19 14v4M7 8H3M21 16h-4", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M21.2 3.8l-1-1a1.2 1.2 0 0 0-1.7 0L2.8 18.5a1.2 1.2 0 0 0 0 1.7l1 1a1.2 1.2 0 0 0 1.7 0L21.2 5.5a1.2 1.2 0 0 0 0-1.7z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 7l3 3M5 6.5v3M19 14.5v3M6.5 8h-3M20.5 16h-3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
    },
  },
  {
    name: "frame",
    label: "Frame Bounds",
    category: "photography",
    tags: ["artboard", "guides", "grid", "aspect", "canvas"],
    aliases: ["artboard", "guides"],
    variants: {
      outline: [
        { tag: "line", attrs: { x1: 22, y1: 6, x2: 2, y2: 6, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 22, y1: 18, x2: 2, y2: 18, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 6, y1: 2, x2: 6, y2: 22, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 18, y1: 2, x2: 18, y2: 22, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "rect", attrs: { x: 6, y: 6, width: 12, height: 12, rx: 1, fill: "currentColor" } },
        { tag: "line", attrs: { x1: 22, y1: 6, x2: 2, y2: 6, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 22, y1: 18, x2: 2, y2: 18, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 6, y1: 2, x2: 6, y2: 22, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 18, y1: 2, x2: 18, y2: 22, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 6, y: 6, width: 12, height: 12, fill: "currentColor", opacity: 0.2 } },
        { tag: "line", attrs: { x1: 22, y1: 6, x2: 2, y2: 6, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 22, y1: 18, x2: 2, y2: 18, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 6, y1: 2, x2: 6, y2: 22, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 18, y1: 2, x2: 18, y2: 22, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      multicolor: [
        { tag: "rect", attrs: { x: 6, y: 6, width: 12, height: 12, fill: "#eff6ff" } },
        { tag: "line", attrs: { x1: 22, y1: 6, x2: 2, y2: 6, stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 22, y1: 18, x2: 2, y2: 18, stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 6, y1: 2, x2: 6, y2: 22, stroke: "#8b5cf6", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 18, y1: 2, x2: 18, y2: 22, stroke: "#8b5cf6", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "line", attrs: { x1: 22, y1: 6, x2: 2, y2: 6, stroke: "url(#icon-grad)", strokeWidth: 2.2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 22, y1: 18, x2: 2, y2: 18, stroke: "url(#icon-grad)", strokeWidth: 2.2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 6, y1: 2, x2: 6, y2: 22, stroke: "url(#icon-grad)", strokeWidth: 2.2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 18, y1: 2, x2: 18, y2: 22, stroke: "url(#icon-grad)", strokeWidth: 2.2, strokeLinecap: "round" } },
      ],
      rounded: [
        { tag: "line", attrs: { x1: 21, y1: 6, x2: 3, y2: 6, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 21, y1: 18, x2: 3, y2: 18, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 6, y1: 3, x2: 6, y2: 21, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 18, y1: 3, x2: 18, y2: 21, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
    },
  },
];
