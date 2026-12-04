import type { IconDefinition } from "../types";

export const MEDIA_VIDEO_ICONS: IconDefinition[] = [
  {
    name: "video",
    label: "Video Camera",
    category: "media",
    tags: ["camera", "record", "meeting", "stream", "camcorder"],
    aliases: ["camcorder", "record"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M16 13l5.22 3.48a.5.5 0 0 0 .78-.42V7.87a.5.5 0 0 0-.75-.43L16 10.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 2, y: 6, width: 14, height: 12, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M4 5a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-2.1l4.4 2.93A1 1 0 0 0 23 16V8a1 1 0 0 0-1.6-.83L17 10.1V8a3 3 0 0 0-3-3H4z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 2, y: 6, width: 14, height: 12, rx: 2, fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M16 13l5.22 3.48a.5.5 0 0 0 .78-.42V7.87a.5.5 0 0 0-.75-.43L16 10.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 2, y: 6, width: 14, height: 12, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
      multicolor: [
        { tag: "rect", attrs: { x: 2, y: 6, width: 14, height: 12, rx: 2.5, fill: "#3b82f6" } },
        { tag: "path", attrs: { d: "M16 10.5l5.25-3.06a.5.5 0 0 1 .75.43v8.2a.5.5 0 0 1-.78.41L16 13v-2.5z", fill: "#1d4ed8" } },
        { tag: "circle", attrs: { cx: 6, cy: 9.5, r: 1.5, fill: "#ef4444" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M4 5a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-2.1l4.4 2.93A1 1 0 0 0 23 16V8a1 1 0 0 0-1.6-.83L17 10.1V8a3 3 0 0 0-3-3H4z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M16 13l4.8 3.1a.8.8 0 0 0 1.2-.67V8.57a.8.8 0 0 0-1.2-.67L16 11", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 2, y: 6, width: 14, height: 12, rx: 3.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
    },
  },
  {
    name: "video-off",
    label: "Video Off",
    category: "media",
    tags: ["mute-video", "camera-off", "disabled", "call"],
    aliases: ["camera-disabled"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M10.66 6H14a2 2 0 0 1 2 2v2.5l5.25-3.06a.5.5 0 0 1 .75.43v8.2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 2, y1: 2, x2: 22, y2: 22, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M2.7 1.3a1 1 0 0 0-1.4 1.4l18 18a1 1 0 0 0 1.4-1.4l-18-18z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "M17 10.1V8a3 3 0 0 0-3-3H8.5l8.5 8.5v-3.4l4.4-2.93A1 1 0 0 1 23 8v8.2l-6-6.1zM1 7.5V16a3 3 0 0 0 3 3h10.5L1.3 5.8 1 7.5z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 2, y: 6, width: 14, height: 12, rx: 2, fill: "currentColor", opacity: 0.14 } },
        { tag: "path", attrs: { d: "M10.66 6H14a2 2 0 0 1 2 2v2.5l5.25-3.06a.5.5 0 0 1 .75.43v8.2M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 2, y1: 2, x2: 22, y2: 22, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M10.66 6H14a2 2 0 0 1 2 2v2.5l5.25-3.06a.5.5 0 0 1 .75.43v8.2M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 2, y1: 2, x2: 22, y2: 22, stroke: "#ef4444", strokeWidth: 2.2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M2.7 1.3a1 1 0 0 0-1.4 1.4l18 18a1 1 0 0 0 1.4-1.4l-18-18zM17 10.1V8a3 3 0 0 0-3-3H8.5L23 16.2V8a1 1 0 0 0-1.6-.83L17 10.1zM1 7.5V16a3 3 0 0 0 3 3h10.5L1 7.5z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M11 6h2a3 3 0 0 1 3 3v1.5l4.8-2.8a.8.8 0 0 1 1.2.67v7.1M16 16a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3h1", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 2.5, y1: 2.5, x2: 21.5, y2: 21.5, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
    },
  },
  {
    name: "play",
    label: "Play",
    category: "media",
    tags: ["start", "run", "resume", "watch", "listen"],
    aliases: ["start"],
    variants: {
      outline: [
        { tag: "polygon", attrs: { points: "6 3 20 12 6 21 6 3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M6 3.75a1.5 1.5 0 0 1 2.27-1.28l12.25 8.25a1.5 1.5 0 0 1 0 2.56L8.27 21.53A1.5 1.5 0 0 1 6 20.25V3.75z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "polygon", attrs: { points: "6 3 20 12 6 21 6 3", fill: "currentColor", opacity: 0.22 } },
        { tag: "polygon", attrs: { points: "6 3 20 12 6 21 6 3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M6 3.75a1.5 1.5 0 0 1 2.27-1.28l12.25 8.25a1.5 1.5 0 0 1 0 2.56L8.27 21.53A1.5 1.5 0 0 1 6 20.25V3.75z", fill: "#3b82f6" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M6 3.75a1.5 1.5 0 0 1 2.27-1.28l12.25 8.25a1.5 1.5 0 0 1 0 2.56L8.27 21.53A1.5 1.5 0 0 1 6 20.25V3.75z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M6.5 4.8a1.5 1.5 0 0 1 2.26-1.28l10.8 7.2a1.5 1.5 0 0 1 0 2.56l-10.8 7.2A1.5 1.5 0 0 1 6.5 19.2V4.8z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "pause",
    label: "Pause",
    category: "media",
    tags: ["hold", "wait", "break", "suspend"],
    aliases: ["hold"],
    variants: {
      outline: [
        { tag: "rect", attrs: { x: 6, y: 4, width: 4, height: 16, rx: 1, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 14, y: 4, width: 4, height: 16, rx: 1, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "rect", attrs: { x: 5.5, y: 3.5, width: 4.5, height: 17, rx: 1.5, fill: "currentColor" } },
        { tag: "rect", attrs: { x: 14, y: 3.5, width: 4.5, height: 17, rx: 1.5, fill: "currentColor" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 6, y: 4, width: 4, height: 16, rx: 1, fill: "currentColor", opacity: 0.22 } },
        { tag: "rect", attrs: { x: 14, y: 4, width: 4, height: 16, rx: 1, fill: "currentColor", opacity: 0.22 } },
        { tag: "rect", attrs: { x: 6, y: 4, width: 4, height: 16, rx: 1, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "rect", attrs: { x: 14, y: 4, width: 4, height: 16, rx: 1, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
      multicolor: [
        { tag: "rect", attrs: { x: 6, y: 4, width: 4.5, height: 16, rx: 1.5, fill: "#3b82f6" } },
        { tag: "rect", attrs: { x: 13.5, y: 4, width: 4.5, height: 16, rx: 1.5, fill: "#60a5fa" } },
      ],
      gradient: [
        { tag: "rect", attrs: { x: 5.5, y: 3.5, width: 4.5, height: 17, rx: 1.5, fill: "url(#icon-grad)" } },
        { tag: "rect", attrs: { x: 14, y: 3.5, width: 4.5, height: 17, rx: 1.5, fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "rect", attrs: { x: 6, y: 4, width: 4, height: 16, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "rect", attrs: { x: 14, y: 4, width: 4, height: 16, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
    },
  },
  {
    name: "stop",
    label: "Stop",
    category: "media",
    tags: ["halt", "end", "abort", "terminate", "square"],
    aliases: ["halt", "end"],
    variants: {
      outline: [
        { tag: "rect", attrs: { x: 4, y: 4, width: 16, height: 16, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "rect", attrs: { x: 3.5, y: 3.5, width: 17, height: 17, rx: 3, fill: "currentColor" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 4, y: 4, width: 16, height: 16, rx: 2, fill: "currentColor", opacity: 0.22 } },
        { tag: "rect", attrs: { x: 4, y: 4, width: 16, height: 16, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
      multicolor: [
        { tag: "rect", attrs: { x: 4, y: 4, width: 16, height: 16, rx: 3, fill: "#ef4444" } },
      ],
      gradient: [
        { tag: "rect", attrs: { x: 3.5, y: 3.5, width: 17, height: 17, rx: 3, fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "rect", attrs: { x: 4, y: 4, width: 16, height: 16, rx: 4, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
    },
  },
];
