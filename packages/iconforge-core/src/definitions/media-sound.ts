import type { IconDefinition } from "../types";

export const MEDIA_SOUND_ICONS: IconDefinition[] = [
  {
    name: "headphones",
    label: "Headphones",
    category: "media",
    tags: ["audio", "listen", "headset", "music", "support"],
    aliases: ["headset"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M12 2a10 10 0 0 0-10 10v7a3 3 0 0 0 3 3h1a3 3 0 0 0 3-3v-3a3 3 0 0 0-3-3H4v-1a8 8 0 0 1 16 0v1h-2a3 3 0 0 0-3 3v3a3 3 0 0 0 3 3h1a3 3 0 0 0 3-3v-7A10 10 0 0 0 12 2z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 3, y: 14, width: 5, height: 7, rx: 2, fill: "currentColor", opacity: 0.25 } },
        { tag: "rect", attrs: { x: 16, y: 14, width: 5, height: 7, rx: 2, fill: "currentColor", opacity: 0.25 } },
        { tag: "path", attrs: { d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M3 14v-2a9 9 0 0 1 18 0v2", fill: "none", stroke: "#475569", strokeWidth: 2.2, strokeLinecap: "round" } },
        { tag: "rect", attrs: { x: 3, y: 14, width: 5, height: 7, rx: 2, fill: "#3b82f6" } },
        { tag: "rect", attrs: { x: 16, y: 14, width: 5, height: 7, rx: 2, fill: "#3b82f6" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M12 2a10 10 0 0 0-10 10v7a3 3 0 0 0 3 3h1a3 3 0 0 0 3-3v-3a3 3 0 0 0-3-3H4v-1a8 8 0 0 1 16 0v1h-2a3 3 0 0 0-3 3v3a3 3 0 0 0 3 3h1a3 3 0 0 0 3-3v-7A10 10 0 0 0 12 2z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M3 14h2.5A2.5 2.5 0 0 1 8 16.5v2A2.5 2.5 0 0 1 5.5 21H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-.5a2.5 2.5 0 0 1-2.5-2.5v-2a2.5 2.5 0 0 1 2.5-2.5H21", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "speaker",
    label: "Studio Speaker",
    category: "media",
    tags: ["audio", "woofer", "sound", "hi-fi", "monitor"],
    aliases: ["woofer", "monitor-speaker"],
    variants: {
      outline: [
        { tag: "rect", attrs: { x: 4, y: 2, width: 16, height: 20, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 14, r: 4, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 12, cy: 6, r: 1, fill: "currentColor" } },
        { tag: "circle", attrs: { cx: 12, cy: 14, r: 1, fill: "currentColor" } },
      ],
      filled: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M6 1a3 3 0 0 0-3 3v16a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V4a3 3 0 0 0-3-3H6zm6 4a1.25 1.25 0 1 0 0 2.5A1.25 1.25 0 0 0 12 5zm0 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8z", fill: "currentColor" } },
        { tag: "circle", attrs: { cx: 12, cy: 14, r: 1.5, fill: "currentColor" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 4, y: 2, width: 16, height: 20, rx: 2, fill: "currentColor", opacity: 0.2 } },
        { tag: "rect", attrs: { x: 4, y: 2, width: 16, height: 20, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 12, cy: 14, r: 4, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 12, cy: 6, r: 1, fill: "currentColor" } },
        { tag: "circle", attrs: { cx: 12, cy: 14, r: 1, fill: "currentColor" } },
      ],
      multicolor: [
        { tag: "rect", attrs: { x: 4, y: 2, width: 16, height: 20, rx: 2.5, fill: "#1e293b", stroke: "#475569", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 12, cy: 14, r: 4, fill: "#3b82f6" } },
        { tag: "circle", attrs: { cx: 12, cy: 14, r: 1.4, fill: "#1e293b" } },
        { tag: "circle", attrs: { cx: 12, cy: 6, r: 1.2, fill: "#60a5fa" } },
      ],
      gradient: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M6 1a3 3 0 0 0-3 3v16a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V4a3 3 0 0 0-3-3H6zm6 4a1.25 1.25 0 1 0 0 2.5A1.25 1.25 0 0 0 12 5zm0 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8z", fill: "url(#icon-grad)" } },
        { tag: "circle", attrs: { cx: 12, cy: 14, r: 1.5, fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "rect", attrs: { x: 4, y: 2, width: 16, height: 20, rx: 4, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 12, cy: 14, r: 4, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 12, cy: 6, r: 1, fill: "currentColor" } },
      ],
    },
  },
  {
    name: "music",
    label: "Music Note",
    category: "media",
    tags: ["song", "melody", "track", "audio", "playlist"],
    aliases: ["song", "note"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M9 18V5l12-2v13", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 6, cy: 18, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 18, cy: 16, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M21 3a1 1 0 0 0-1.17-.99l-12 2A1 1 0 0 0 8 5v9.55A4 4 0 1 0 10 18V9.85l10-1.67v4.37A4 4 0 1 0 22 16V3h-1z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "circle", attrs: { cx: 6, cy: 18, r: 3, fill: "currentColor", opacity: 0.25 } },
        { tag: "circle", attrs: { cx: 18, cy: 16, r: 3, fill: "currentColor", opacity: 0.25 } },
        { tag: "path", attrs: { d: "M9 18V5l12-2v13", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 6, cy: 18, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 18, cy: 16, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M9 18V5l12-2v13", fill: "none", stroke: "#8b5cf6", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 6, cy: 18, r: 3, fill: "#3b82f6" } },
        { tag: "circle", attrs: { cx: 18, cy: 16, r: 3, fill: "#ec4899" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M21 3a1 1 0 0 0-1.17-.99l-12 2A1 1 0 0 0 8 5v9.55A4 4 0 1 0 10 18V9.85l10-1.67v4.37A4 4 0 1 0 22 16V3h-1z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M9 18V6.2a1.5 1.5 0 0 1 1.25-1.48l9-1.5A1.5 1.5 0 0 1 21 4.7V16", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 6, cy: 18, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 18, cy: 16, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
    },
  },
  {
    name: "radio",
    label: "Radio Broadcast",
    category: "media",
    tags: ["broadcast", "live", "signal", "podcast", "stream"],
    aliases: ["broadcast", "live"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 3, fill: "currentColor" } },
        { tag: "path", attrs: { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5M19.1 4.9C23 8.8 23 15.1 19.1 19", fill: "none", stroke: "currentColor", strokeWidth: 2.3, strokeLinecap: "round" } },
      ],
      duotone: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 5, fill: "currentColor", opacity: 0.18 } },
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 2, fill: "currentColor" } },
        { tag: "path", attrs: { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5M19.1 4.9C23 8.8 23 15.1 19.1 19", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      multicolor: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 2.5, fill: "#ef4444" } },
        { tag: "path", attrs: { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", fill: "none", stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9M19.1 4.9C23 8.8 23 15.1 19.1 19", fill: "none", stroke: "#60a5fa", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 2.5, fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5M19.1 4.9C23 8.8 23 15.1 19.1 19", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.1, strokeLinecap: "round" } },
      ],
      rounded: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M5 19a9.9 9.9 0 0 1 0-14M7.8 16.2a6 6 0 0 1 0-8.4M16.2 7.8a6 6 0 0 1 0 8.4M19 5a9.9 9.9 0 0 1 0 14", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
    },
  },
  {
    name: "waveform",
    label: "Audio Waveform",
    category: "media",
    tags: ["equalizer", "voice", "sound-wave", "frequency", "bars"],
    aliases: ["equalizer", "audio-wave"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M2 10v3M6 6v11M10 3v18M14 8v7M18 5v13M22 10v3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "rect", attrs: { x: 1, y: 9, width: 2.2, height: 5, rx: 1.1, fill: "currentColor" } },
        { tag: "rect", attrs: { x: 5, y: 5, width: 2.2, height: 13, rx: 1.1, fill: "currentColor" } },
        { tag: "rect", attrs: { x: 9, y: 2, width: 2.2, height: 20, rx: 1.1, fill: "currentColor" } },
        { tag: "rect", attrs: { x: 13, y: 7, width: 2.2, height: 9, rx: 1.1, fill: "currentColor" } },
        { tag: "rect", attrs: { x: 17, y: 4, width: 2.2, height: 15, rx: 1.1, fill: "currentColor" } },
        { tag: "rect", attrs: { x: 21, y: 9, width: 2.2, height: 5, rx: 1.1, fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M2 10v3M14 8v7M22 10v3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", opacity: 0.4 } },
        { tag: "path", attrs: { d: "M6 6v11M10 3v18M18 5v13", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      multicolor: [
        { tag: "line", attrs: { x1: 2, y1: 10, x2: 2, y2: 13, stroke: "#60a5fa", strokeWidth: 2.2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 6, y1: 6, x2: 6, y2: 17, stroke: "#3b82f6", strokeWidth: 2.2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 10, y1: 3, x2: 10, y2: 21, stroke: "#8b5cf6", strokeWidth: 2.2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 14, y1: 8, x2: 14, y2: 15, stroke: "#3b82f6", strokeWidth: 2.2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 18, y1: 5, x2: 18, y2: 18, stroke: "#8b5cf6", strokeWidth: 2.2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 22, y1: 10, x2: 22, y2: 13, stroke: "#60a5fa", strokeWidth: 2.2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M2 10v3M6 6v11M10 3v18M14 8v7M18 5v13M22 10v3", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.4, strokeLinecap: "round" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M2 10.5v2M6 6.5v10M10 3.5v17M14 8.5v6M18 5.5v12M22 10.5v2", fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round" } },
      ],
    },
  },
];
