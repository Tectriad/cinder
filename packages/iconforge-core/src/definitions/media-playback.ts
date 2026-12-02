import type { IconDefinition } from "../types";

export const MEDIA_PLAYBACK_ICONS: IconDefinition[] = [
  {
    name: "skip-back",
    label: "Skip Back",
    category: "media",
    tags: ["previous", "track", "back", "restart"],
    aliases: ["previous-track"],
    variants: {
      outline: [
        { tag: "polygon", attrs: { points: "19 20 9 12 19 4 19 20", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 5, y1: 19, x2: 5, y2: 5, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M5 4a1 1 0 0 1 1 1v14a1 1 0 1 1-2 0V5a1 1 0 0 1 1-1zm14.6.2a1.2 1.2 0 0 1 1.4 1v13.6a1.2 1.2 0 0 1-1.95.94l-9.2-6.8a1.2 1.2 0 0 1 0-1.9l9.2-6.8a1.2 1.2 0 0 1 .55-.04z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "polygon", attrs: { points: "19 20 9 12 19 4 19 20", fill: "currentColor", opacity: 0.22 } },
        { tag: "polygon", attrs: { points: "19 20 9 12 19 4 19 20", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 5, y1: 19, x2: 5, y2: 5, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      multicolor: [
        { tag: "line", attrs: { x1: 5, y1: 19, x2: 5, y2: 5, stroke: "#1d4ed8", strokeWidth: 2.5, strokeLinecap: "round" } },
        { tag: "polygon", attrs: { points: "19 20 9 12 19 4 19 20", fill: "#3b82f6" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M5 4a1 1 0 0 1 1 1v14a1 1 0 1 1-2 0V5a1 1 0 0 1 1-1zm14.6.2a1.2 1.2 0 0 1 1.4 1v13.6a1.2 1.2 0 0 1-1.95.94l-9.2-6.8a1.2 1.2 0 0 1 0-1.9l9.2-6.8a1.2 1.2 0 0 1 .55-.04z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M18.2 5.2A1.2 1.2 0 0 1 20 6.2v11.6a1.2 1.2 0 0 1-1.8 1l-8.4-5.8a1.2 1.2 0 0 1 0-2l8.4-5.8z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 5, y1: 5.5, x2: 5, y2: 18.5, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
    },
  },
  {
    name: "skip-forward",
    label: "Skip Forward",
    category: "media",
    tags: ["next", "track", "forward", "skip"],
    aliases: ["next-track"],
    variants: {
      outline: [
        { tag: "polygon", attrs: { points: "5 4 15 12 5 20 5 4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 19, y1: 5, x2: 19, y2: 19, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M19 4a1 1 0 0 0-1 1v14a1 1 0 1 0 2 0V5a1 1 0 0 0-1-1zM4.4 4.2A1.2 1.2 0 0 0 3 5.2v13.6a1.2 1.2 0 0 0 1.95.94l9.2-6.8a1.2 1.2 0 0 0 0-1.9l-9.2-6.8a1.2 1.2 0 0 0-.55-.04z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "polygon", attrs: { points: "5 4 15 12 5 20 5 4", fill: "currentColor", opacity: 0.22 } },
        { tag: "polygon", attrs: { points: "5 4 15 12 5 20 5 4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 19, y1: 5, x2: 19, y2: 19, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      multicolor: [
        { tag: "polygon", attrs: { points: "5 4 15 12 5 20 5 4", fill: "#3b82f6" } },
        { tag: "line", attrs: { x1: 19, y1: 5, x2: 19, y2: 19, stroke: "#1d4ed8", strokeWidth: 2.5, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M19 4a1 1 0 0 0-1 1v14a1 1 0 1 0 2 0V5a1 1 0 0 0-1-1zM4.4 4.2A1.2 1.2 0 0 0 3 5.2v13.6a1.2 1.2 0 0 0 1.95.94l9.2-6.8a1.2 1.2 0 0 0 0-1.9l-9.2-6.8a1.2 1.2 0 0 0-.55-.04z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M5.8 5.2A1.2 1.2 0 0 0 4 6.2v11.6a1.2 1.2 0 0 0 1.8 1l8.4-5.8a1.2 1.2 0 0 0 0-2L5.8 5.2z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 19, y1: 5.5, x2: 19, y2: 18.5, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
    },
  },
  {
    name: "rewind",
    label: "Rewind",
    category: "media",
    tags: ["backward", "seek", "scrub-back", "reverse"],
    aliases: ["seek-back"],
    variants: {
      outline: [
        { tag: "polygon", attrs: { points: "11 19 2 12 11 5 11 19", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "polygon", attrs: { points: "22 19 13 12 22 5 22 19", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M10.6 4.2a1 1 0 0 1 1.4.8v14a1 1 0 0 1-1.6.8l-9-7a1 1 0 0 1 0-1.6l9-7zm11 0A1 1 0 0 1 23 5v14a1 1 0 0 1-1.6.8l-9-7a1 1 0 0 1 0-1.6l9-7z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "polygon", attrs: { points: "11 19 2 12 11 5 11 19", fill: "currentColor", opacity: 0.22 } },
        { tag: "polygon", attrs: { points: "22 19 13 12 22 5 22 19", fill: "currentColor", opacity: 0.22 } },
        { tag: "polygon", attrs: { points: "11 19 2 12 11 5 11 19", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "polygon", attrs: { points: "22 19 13 12 22 5 22 19", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "polygon", attrs: { points: "11 19 2 12 11 5 11 19", fill: "#1d4ed8" } },
        { tag: "polygon", attrs: { points: "22 19 13 12 22 5 22 19", fill: "#3b82f6" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M10.6 4.2a1 1 0 0 1 1.4.8v14a1 1 0 0 1-1.6.8l-9-7a1 1 0 0 1 0-1.6l9-7zm11 0A1 1 0 0 1 23 5v14a1 1 0 0 1-1.6.8l-9-7a1 1 0 0 1 0-1.6l9-7z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M10.5 6.2L3 12l7.5 5.8V6.2zm11 0L14 12l7.5 5.8V6.2z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "fast-forward",
    label: "Fast Forward",
    category: "media",
    tags: ["speed", "seek-forward", "ahead", "accelerate"],
    aliases: ["seek-forward"],
    variants: {
      outline: [
        { tag: "polygon", attrs: { points: "13 19 22 12 13 5 13 19", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "polygon", attrs: { points: "2 19 11 12 2 5 2 19", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M2.4 4.2A1 1 0 0 0 1 5v14a1 1 0 0 0 1.6.8l9-7a1 1 0 0 0 0-1.6l-9-7zm11 0A1 1 0 0 0 12 5v14a1 1 0 0 0 1.6.8l9-7a1 1 0 0 0 0-1.6l-9-7z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "polygon", attrs: { points: "13 19 22 12 13 5 13 19", fill: "currentColor", opacity: 0.22 } },
        { tag: "polygon", attrs: { points: "2 19 11 12 2 5 2 19", fill: "currentColor", opacity: 0.22 } },
        { tag: "polygon", attrs: { points: "13 19 22 12 13 5 13 19", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "polygon", attrs: { points: "2 19 11 12 2 5 2 19", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "polygon", attrs: { points: "2 19 11 12 2 5 2 19", fill: "#3b82f6" } },
        { tag: "polygon", attrs: { points: "13 19 22 12 13 5 13 19", fill: "#1d4ed8" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M2.4 4.2A1 1 0 0 0 1 5v14a1 1 0 0 0 1.6.8l9-7a1 1 0 0 0 0-1.6l-9-7zm11 0A1 1 0 0 0 12 5v14a1 1 0 0 0 1.6.8l9-7a1 1 0 0 0 0-1.6l-9-7z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M2.5 6.2L10 12l-7.5 5.8V6.2zm11 0L21 12l-7.5 5.8V6.2z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "repeat",
    label: "Repeat Loop",
    category: "media",
    tags: ["loop", "replay", "cycle", "playback"],
    aliases: ["loop"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M17 2l4 4-4 4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M3 11v-1a4 4 0 0 1 4-4h14", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M7 22l-4-4 4-4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M21 13v1a4 4 0 0 1-4 4H3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M17 1.5a1 1 0 0 1 .7.3l4 4a1 1 0 0 1 0 1.4l-4 4A1 1 0 0 1 16 10.5V8H7a2 2 0 0 0-2 2v1a1 1 0 1 1-2 0v-1a4 4 0 0 1 4-4h9V3.5a1 1 0 0 1 1-2zM21 12a1 1 0 0 1 1 1v1a4 4 0 0 1-4 4H8v2.5a1 1 0 0 1-1.7.7l-4-4a1 1 0 0 1 0-1.4l4-4A1 1 0 0 1 8 13.5V16h10a2 2 0 0 0 2-2v-1a1 1 0 0 1 1-1z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 3, y: 6, width: 18, height: 12, rx: 4, fill: "currentColor", opacity: 0.14 } },
        { tag: "path", attrs: { d: "M17 2l4 4-4 4M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v1a4 4 0 0 1-4 4H3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M17 2l4 4-4 4M3 11v-1a4 4 0 0 1 4-4h14", fill: "none", stroke: "#3b82f6", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M7 22l-4-4 4-4M21 13v1a4 4 0 0 1-4 4H3", fill: "none", stroke: "#10b981", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M17 2l4 4-4 4M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v1a4 4 0 0 1-4 4H3", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.3, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M17.5 2.5L21 6l-3.5 3.5M3 11v-1a4 4 0 0 1 4-4h13.5M6.5 21.5L3 18l3.5-3.5M21 13v1a4 4 0 0 1-4 4H3.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "shuffle",
    label: "Shuffle",
    category: "media",
    tags: ["random", "mix", "playlist", "reorder"],
    aliases: ["random"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M18 14l4 4-4 4M18 2l4 4-4 4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M2 18h1.97a4 4 0 0 0 3.3-1.7l5.46-8.6A4 4 0 0 1 16.03 6H22", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M2 6h1.97a4 4 0 0 1 3.6 2.2M22 18h-6.04a4 4 0 0 1-3.3-1.8l-.36-.45", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M18 14l4 4-4 4M18 2l4 4-4 4M2 18h1.97a4 4 0 0 0 3.3-1.7l5.46-8.6A4 4 0 0 1 16.03 6H22M2 6h1.97a4 4 0 0 1 3.6 2.2M22 18h-6.04a4 4 0 0 1-3.3-1.8l-.36-.45", fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      duotone: [
        { tag: "circle", attrs: { cx: 11, cy: 12, r: 4, fill: "currentColor", opacity: 0.18 } },
        { tag: "path", attrs: { d: "M18 14l4 4-4 4M18 2l4 4-4 4M2 18h1.97a4 4 0 0 0 3.3-1.7l5.46-8.6A4 4 0 0 1 16.03 6H22M2 6h1.97a4 4 0 0 1 3.6 2.2M22 18h-6.04a4 4 0 0 1-3.3-1.8l-.36-.45", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M18 2l4 4-4 4M2 18h1.97a4 4 0 0 0 3.3-1.7l5.46-8.6A4 4 0 0 1 16.03 6H22", fill: "none", stroke: "#3b82f6", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M18 14l4 4-4 4M2 6h1.97a4 4 0 0 1 3.6 2.2M22 18h-6.04a4 4 0 0 1-3.3-1.8l-.36-.45", fill: "none", stroke: "#8b5cf6", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M18 14l4 4-4 4M18 2l4 4-4 4M2 18h1.97a4 4 0 0 0 3.3-1.7l5.46-8.6A4 4 0 0 1 16.03 6H22M2 6h1.97a4 4 0 0 1 3.6 2.2M22 18h-6.04a4 4 0 0 1-3.3-1.8l-.36-.45", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.3, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M18 14l4 4-4 4M18 2l4 4-4 4M2.5 18h1.5a4 4 0 0 0 3.3-1.7l5.4-8.6A4 4 0 0 1 16 6h5.5M2.5 6H4a4 4 0 0 1 3.6 2.2M21.5 18H16a4 4 0 0 1-3.3-1.8l-.4-.45", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
];
