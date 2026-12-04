import type { IconDefinition } from "../types";

export const MEDIA_IMAGE_ICONS: IconDefinition[] = [
  {
    name: "image",
    label: "Image",
    category: "media",
    tags: ["photo", "picture", "gallery", "thumbnail", "landscape"],
    aliases: ["photo", "picture"],
    variants: {
      outline: [
        { tag: "rect", attrs: { x: 3, y: 3, width: 18, height: 18, rx: 2, ry: 2, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 9, cy: 9, r: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M21 15l-3.09-3.09a2 2 0 0 0-2.82 0L6 21", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M5 2a3 3 0 0 0-3 3v14a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V5a3 3 0 0 0-3-3H5zm4 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm7.5 4.5a2 2 0 0 1 1.41.59L20 14.17V19a1 1 0 0 1-1 1H7.41l7.68-7.91a2 2 0 0 1 1.41-.59z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 3, y: 3, width: 18, height: 18, rx: 2, fill: "currentColor", opacity: 0.2 } },
        { tag: "rect", attrs: { x: 3, y: 3, width: 18, height: 18, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 9, cy: 9, r: 2, fill: "currentColor" } },
        { tag: "path", attrs: { d: "M21 15l-3.09-3.09a2 2 0 0 0-2.82 0L6 21", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "rect", attrs: { x: 3, y: 3, width: 18, height: 18, rx: 2.5, fill: "#dbeafe", stroke: "#3b82f6", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 9, cy: 9, r: 2, fill: "#f59e0b" } },
        { tag: "path", attrs: { d: "M6.5 20l8.5-8.5a2 2 0 0 1 2.83 0L20 13.7V19a1 1 0 0 1-1 1H6.5z", fill: "#10b981" } },
      ],
      gradient: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M5 2a3 3 0 0 0-3 3v14a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V5a3 3 0 0 0-3-3H5zm4 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm7.5 4.5a2 2 0 0 1 1.41.59L20 14.17V19a1 1 0 0 1-1 1H7.41l7.68-7.91a2 2 0 0 1 1.41-.59z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "rect", attrs: { x: 3, y: 3, width: 18, height: 18, rx: 4, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 9, cy: 9, r: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M21 15l-3.09-3.09a2 2 0 0 0-2.82 0L6.5 20.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "images",
    label: "Images Gallery",
    category: "media",
    tags: ["gallery", "album", "photos", "stack", "collection"],
    aliases: ["gallery", "album"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M18 22H4a2 2 0 0 1-2-2V6", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M22 13l-1.3-1.3a2.41 2.41 0 0 0-3.4 0L11 18", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 8, r: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "rect", attrs: { x: 6, y: 2, width: 16, height: 16, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M8 1a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V4a3 3 0 0 0-3-3H8zm4 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm6.3 5.7a2.4 2.4 0 0 1 3.4 0V16a1 1 0 0 1-1 1H12l6.3-5.3z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "M3 6a1 1 0 0 0-2 0v14a3 3 0 0 0 3 3h14a1 1 0 1 0 0-2H4a1 1 0 0 1-1-1V6z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 6, y: 2, width: 16, height: 16, rx: 2, fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M18 22H4a2 2 0 0 1-2-2V6M22 13l-1.3-1.3a2.41 2.41 0 0 0-3.4 0L11 18", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 8, r: 2, fill: "currentColor" } },
        { tag: "rect", attrs: { x: 6, y: 2, width: 16, height: 16, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M18 22H4a2 2 0 0 1-2-2V6", fill: "none", stroke: "#94a3b8", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 6, y: 2, width: 16, height: 16, rx: 2, fill: "#eff6ff", stroke: "#3b82f6", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 12, cy: 8, r: 2, fill: "#f59e0b" } },
        { tag: "path", attrs: { d: "M11.5 17l5.8-5.3a2 2 0 0 1 2.8 0L21 12.6V17h-9.5z", fill: "#10b981" } },
      ],
      gradient: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M8 1a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V4a3 3 0 0 0-3-3H8zm4 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm6.3 5.7a2.4 2.4 0 0 1 3.4 0V16a1 1 0 0 1-1 1H12l6.3-5.3z", fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M3 6a1 1 0 0 0-2 0v14a3 3 0 0 0 3 3h14a1 1 0 1 0 0-2H4a1 1 0 0 1-1-1V6z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M18 22H5a3 3 0 0 1-3-3V6", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M22 13l-1.3-1.3a2.41 2.41 0 0 0-3.4 0L11 18", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 8, r: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "rect", attrs: { x: 6, y: 2, width: 16, height: 16, rx: 3.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
    },
  },
  {
    name: "image-plus",
    label: "Add Image",
    category: "media",
    tags: ["upload", "add-photo", "insert", "picture"],
    aliases: ["add-image", "insert-image"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M16 5h6M19 2v6", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 9, cy: 9, r: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M21 15l-3.09-3.09a2 2 0 0 0-2.82 0L6 21", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M19 2a1 1 0 0 1 1 1v2h2a1 1 0 1 1 0 2h-2v2a1 1 0 1 1-2 0V7h-2a1 1 0 1 1 0-2h2V3a1 1 0 0 1 1-1z", fill: "currentColor" } },
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M5 2a3 3 0 0 0-3 3v14a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3v-7.5a1 1 0 1 0-2 0v3.26l-2.17-2.17a2 2 0 0 0-2.83 0L7.41 20H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7.5a1 1 0 1 0 0-2H5zm4 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 3, y: 3, width: 18, height: 18, rx: 2, fill: "currentColor", opacity: 0.16 } },
        { tag: "path", attrs: { d: "M16 5h6M19 2v6M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 9, cy: 9, r: 2, fill: "currentColor" } },
        { tag: "path", attrs: { d: "M21 15l-3.09-3.09a2 2 0 0 0-2.82 0L6 21", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5", fill: "#eff6ff", stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M16 5h6M19 2v6", fill: "none", stroke: "#10b981", strokeWidth: 2.2, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 9, cy: 9, r: 2, fill: "#f59e0b" } },
        { tag: "path", attrs: { d: "M21 15l-3.09-3.09a2 2 0 0 0-2.82 0L6 21", fill: "none", stroke: "#10b981", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M19 2a1 1 0 0 1 1 1v2h2a1 1 0 1 1 0 2h-2v2a1 1 0 1 1-2 0V7h-2a1 1 0 1 1 0-2h2V3a1 1 0 0 1 1-1z", fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M5 2a3 3 0 0 0-3 3v14a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3v-7.5a1 1 0 1 0-2 0v3.26l-2.17-2.17a2 2 0 0 0-2.83 0L7.41 20H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7.5a1 1 0 1 0 0-2H5zm4 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M16 5h6M19 2v6M21 11.5V18a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h6.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 9, cy: 9, r: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M21 15l-3.09-3.09a2 2 0 0 0-2.82 0L6.5 20.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "image-off",
    label: "Image Off",
    category: "media",
    tags: ["broken", "missing", "disabled", "no-photo", "hidden"],
    aliases: ["no-image", "broken-image"],
    variants: {
      outline: [
        { tag: "line", attrs: { x1: 2, y1: 2, x2: 22, y2: 22, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M10.41 10.41a2 2 0 1 1-2.83-2.83", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 13.5, y1: 13.5, x2: 6, y2: 21, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 18, y1: 12, x2: 21, y2: 15, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M3.59 3.59A2 2 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.05-.22 1.41-.59", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M21 15V5a2 2 0 0 0-2-2H9", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M2.7 1.3a1 1 0 0 0-1.4 1.4l18 18a1 1 0 0 0 1.4-1.4l-18-18z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "M22 5a3 3 0 0 0-3-3H8.5l13.5 13.5V5zM2 6.5V19a3 3 0 0 0 3 3h12.5L2 6.5z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 3, y: 3, width: 18, height: 18, rx: 2, fill: "currentColor", opacity: 0.14 } },
        { tag: "line", attrs: { x1: 2, y1: 2, x2: 22, y2: 22, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M3.59 3.59A2 2 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.05-.22 1.41-.59M21 15V5a2 2 0 0 0-2-2H9", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M3.59 3.59A2 2 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.05-.22 1.41-.59M21 15V5a2 2 0 0 0-2-2H9", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 2, y1: 2, x2: 22, y2: 22, stroke: "#ef4444", strokeWidth: 2.2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M2.7 1.3a1 1 0 0 0-1.4 1.4l18 18a1 1 0 0 0 1.4-1.4l-18-18zM22 5a3 3 0 0 0-3-3H8.5l13.5 13.5V5zM2 6.5V19a3 3 0 0 0 3 3h12.5L2 6.5z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "line", attrs: { x1: 2.5, y1: 2.5, x2: 21.5, y2: 21.5, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M3.6 3.6A2.5 2.5 0 0 0 3 5.5v13A2.5 2.5 0 0 0 5.5 21h13c.7 0 1.3-.3 1.8-.7M21 15V5.5A2.5 2.5 0 0 0 18.5 3H9", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
    },
  },
  {
    name: "film",
    label: "Film Strip",
    category: "media",
    tags: ["cinema", "movie", "reel", "frames", "video"],
    aliases: ["movie", "cinema"],
    variants: {
      outline: [
        { tag: "rect", attrs: { x: 3, y: 3, width: 18, height: 18, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M7 3v18M17 3v18M3 12h18M3 7.5h4M3 16.5h4M17 7.5h4M17 16.5h4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M4 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H4zm4 2v7h8V4H8zm0 9v7h8v-7H8zM4 4h2v2.5H4V4zm0 4.5h2V11H4V8.5zM4 13h2v2.5H4V13zm0 4.5h2V20H4v-2.5zM18 4h2v2.5h-2V4zm0 4.5h2V11h-2V8.5zm0 4.5h2v2.5h-2V13zm0 4.5h2V20h-2v-2.5z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 7, y: 3, width: 10, height: 18, fill: "currentColor", opacity: 0.2 } },
        { tag: "rect", attrs: { x: 3, y: 3, width: 18, height: 18, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M7 3v18M17 3v18M3 12h18M3 7.5h4M3 16.5h4M17 7.5h4M17 16.5h4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      multicolor: [
        { tag: "rect", attrs: { x: 3, y: 3, width: 18, height: 18, rx: 2, fill: "#1e293b", stroke: "#475569", strokeWidth: 2 } },
        { tag: "rect", attrs: { x: 8, y: 5, width: 8, height: 6, rx: 1, fill: "#3b82f6" } },
        { tag: "rect", attrs: { x: 8, y: 13, width: 8, height: 6, rx: 1, fill: "#60a5fa" } },
      ],
      gradient: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M4 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H4zm4 2v7h8V4H8zm0 9v7h8v-7H8zM4 4h2v2.5H4V4zm0 4.5h2V11H4V8.5zM4 13h2v2.5H4V13zm0 4.5h2V20H4v-2.5zM18 4h2v2.5h-2V4zm0 4.5h2V11h-2V8.5zm0 4.5h2v2.5h-2V13zm0 4.5h2V20h-2v-2.5z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "rect", attrs: { x: 3, y: 3, width: 18, height: 18, rx: 4, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M7.5 3v18M16.5 3v18M3 12h18M3 7.5h4.5M3 16.5h4.5M16.5 7.5H21M16.5 16.5H21", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
    },
  },
];
