import type { IconDefinition } from "../types";

export const PHOTOGRAPHY_CAMERA_ICONS: IconDefinition[] = [
  {
    name: "camera",
    label: "Camera",
    category: "photography",
    tags: ["photo", "snapshot", "capture", "lens", "dslr"],
    aliases: ["snapshot", "capture"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 13, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
      filled: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M9.5 3a1 1 0 0 0-.8.4L6.5 6H4a3 3 0 0 0-3 3v9a3 3 0 0 0 3 3h16a3 3 0 0 0 3-3V9a3 3 0 0 0-3-3h-2.5l-2.2-2.6a1 1 0 0 0-.8-.4h-5zM12 10a3 3 0 1 0 0 6 3 3 0 0 0 0-6z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 13, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z", fill: "#1e293b", stroke: "#475569", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 13, r: 3.5, fill: "#3b82f6" } },
      ],
      gradient: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M9.5 3a1 1 0 0 0-.8.4L6.5 6H4a3 3 0 0 0-3 3v9a3 3 0 0 0 3 3h16a3 3 0 0 0 3-3V9a3 3 0 0 0-3-3h-2.5l-2.2-2.6a1 1 0 0 0-.8-.4h-5zM12 10a3 3 0 1 0 0 6 3 3 0 0 0 0-6z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M14.2 4.2a1 1 0 0 0-.8-.4h-2.8a1 1 0 0 0-.8.4L7.5 7H5a3 3 0 0 0-3 3v7a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3v-7a3 3 0 0 0-3-3h-2.5l-2.3-2.8z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 13.5, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
    },
  },
  {
    name: "camera-off",
    label: "Camera Off",
    category: "photography",
    tags: ["disabled", "no-camera", "privacy", "photo-off"],
    aliases: ["no-camera"],
    variants: {
      outline: [
        { tag: "line", attrs: { x1: 2, y1: 2, x2: 22, y2: 22, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M9.5 4h5L17 7h3a2 2 0 0 1 2 2v7.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14.12 15.12A3 3 0 1 1 9.88 10.88", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M2.7 1.3a1 1 0 0 0-1.4 1.4l18 18a1 1 0 0 0 1.4-1.4l-18-18z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "M9.5 3a1 1 0 0 0-.8.4l-.8 1L22 18.5V9a3 3 0 0 0-3-3h-2.5l-2.2-2.6a1 1 0 0 0-.8-.4h-4zM1 8.5V18a3 3 0 0 0 3 3h13.5L2.4 5.9A3 3 0 0 0 1 8.5z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 2, y: 7, width: 20, height: 13, rx: 2, fill: "currentColor", opacity: 0.14 } },
        { tag: "line", attrs: { x1: 2, y1: 2, x2: 22, y2: 22, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16M9.5 4h5L17 7h3a2 2 0 0 1 2 2v7.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16M9.5 4h5L17 7h3a2 2 0 0 1 2 2v7.5", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 2, y1: 2, x2: 22, y2: 22, stroke: "#ef4444", strokeWidth: 2.2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M2.7 1.3a1 1 0 0 0-1.4 1.4l18 18a1 1 0 0 0 1.4-1.4l-18-18zM9.5 3a1 1 0 0 0-.8.4l-.8 1L22 18.5V9a3 3 0 0 0-3-3h-2.5l-2.2-2.6a1 1 0 0 0-.8-.4h-4zM1 8.5V18a3 3 0 0 0 3 3h13.5L2.4 5.9A3 3 0 0 0 1 8.5z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "line", attrs: { x1: 2.5, y1: 2.5, x2: 21.5, y2: 21.5, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M7 7H5a3 3 0 0 0-3 3v7a3 3 0 0 0 3 3h14M10 4h4l2.5 3H19a3 3 0 0 1 3 3v6", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "aperture",
    label: "Aperture Shutter",
    category: "photography",
    tags: ["shutter", "lens", "exposure", "iris", "camera"],
    aliases: ["shutter", "iris"],
    variants: {
      outline: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 10, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M14.31 8l5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16L3.95 6.06M14.31 16H2.83M16.62 12l-5.74 9.94", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 10, fill: "none", stroke: "currentColor", strokeWidth: 2.4 } },
        { tag: "path", attrs: { d: "M14.31 8l5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16L3.95 6.06M14.31 16H2.83M16.62 12l-5.74 9.94", fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 3, fill: "currentColor" } },
      ],
      duotone: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 10, fill: "currentColor", opacity: 0.18 } },
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 10, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M14.31 8l5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16L3.95 6.06M14.31 16H2.83M16.62 12l-5.74 9.94", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      multicolor: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 10, fill: "#eff6ff", stroke: "#3b82f6", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M14.31 8l5.74 9.94M9.69 16L3.95 6.06", fill: "none", stroke: "#8b5cf6", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M9.69 8h11.48M14.31 16H2.83", fill: "none", stroke: "#10b981", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M7.38 12l5.74-9.94M16.62 12l-5.74 9.94", fill: "none", stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 10, fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.2 } },
        { tag: "path", attrs: { d: "M14.31 8l5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16L3.95 6.06M14.31 16H2.83M16.62 12l-5.74 9.94", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      rounded: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 9.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M14.1 8.3l5.2 9M9.9 8.3h10.4M7.8 12l5.2-9M9.9 15.7l-5.2-9M14.1 15.7H3.7M16.2 12l-5.2 9", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
    },
  },
  {
    name: "focus",
    label: "Focus Target",
    category: "photography",
    tags: ["autofocus", "target", "reticle", "center", "scan"],
    aliases: ["autofocus", "reticle"],
    variants: {
      outline: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 3.5, fill: "currentColor" } },
        { tag: "path", attrs: { d: "M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2", fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round" } },
      ],
      duotone: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 5.5, fill: "currentColor", opacity: 0.18 } },
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 3, fill: "currentColor" } },
        { tag: "path", attrs: { d: "M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2", fill: "none", stroke: "#3b82f6", strokeWidth: 2.2, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 3, fill: "#ef4444" } },
      ],
      gradient: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 3.5, fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.2, strokeLinecap: "round" } },
      ],
      rounded: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M3 8V6a3 3 0 0 1 3-3h2M16 3h2a3 3 0 0 1 3 3v2M21 16v2a3 3 0 0 1-3 3h-2M8 21H6a3 3 0 0 1-3-3v-2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
    },
  },
  {
    name: "flash",
    label: "Flash Lightning",
    category: "photography",
    tags: ["strobe", "bolt", "light", "lightning", "power"],
    aliases: ["strobe", "bolt"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14H4z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14H4z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14H4z", fill: "currentColor", opacity: 0.22 } },
        { tag: "path", attrs: { d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14H4z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14H4z", fill: "#f59e0b" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14H4z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M4.5 13.8a1 1 0 0 1-.75-1.65l9.1-9.4a.5.5 0 0 1 .85.45l-1.8 5.8A1 1 0 0 0 12.8 10h6.7a1 1 0 0 1 .75 1.65l-9.1 9.4a.5.5 0 0 1-.85-.45l1.8-5.8a1 1 0 0 0-.9-1H4.5z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
      ],
    },
  },
];
