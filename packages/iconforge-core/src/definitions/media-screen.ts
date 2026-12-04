import type { IconDefinition } from "../types";

export const MEDIA_SCREEN_ICONS: IconDefinition[] = [
  {
    name: "tv",
    label: "Television",
    category: "media",
    tags: ["screen", "monitor", "display", "broadcast", "watch"],
    aliases: ["television", "screen"],
    variants: {
      outline: [
        { tag: "rect", attrs: { x: 2, y: 7, width: 20, height: 15, rx: 2, ry: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "polyline", attrs: { points: "17 2 12 7 7 2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M17.7 1.3a1 1 0 0 0-1.4 0L12 5.6 7.7 1.3a1 1 0 0 0-1.4 1.4L9.6 6H4a3 3 0 0 0-3 3v11a3 3 0 0 0 3 3h16a3 3 0 0 0 3-3V9a3 3 0 0 0-3-3h-5.6l3.3-3.3a1 1 0 0 0 0-1.4z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 2, y: 7, width: 20, height: 15, rx: 2, fill: "currentColor", opacity: 0.2 } },
        { tag: "rect", attrs: { x: 2, y: 7, width: 20, height: 15, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "polyline", attrs: { points: "17 2 12 7 7 2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "polyline", attrs: { points: "17 2 12 7 7 2", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 2, y: 7, width: 20, height: 15, rx: 2.5, fill: "#1e293b", stroke: "#3b82f6", strokeWidth: 2 } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M17.7 1.3a1 1 0 0 0-1.4 0L12 5.6 7.7 1.3a1 1 0 0 0-1.4 1.4L9.6 6H4a3 3 0 0 0-3 3v11a3 3 0 0 0 3 3h16a3 3 0 0 0 3-3V9a3 3 0 0 0-3-3h-5.6l3.3-3.3a1 1 0 0 0 0-1.4z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "rect", attrs: { x: 2, y: 7, width: 20, height: 15, rx: 4, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "polyline", attrs: { points: "16.5 2.5 12 7 7.5 2.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "cast",
    label: "Screen Cast",
    category: "media",
    tags: ["chromecast", "stream", "wireless", "mirror", "display"],
    aliases: ["mirror", "stream-screen"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M2 12a9 9 0 0 1 8 8M2 16a5 5 0 0 1 4 4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 2.25, cy: 19.75, r: 0.75, fill: "currentColor" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M4 3a3 3 0 0 0-3 3v2a1 1 0 1 0 2 0V6a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-6a1 1 0 1 0 0 2h6a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3H4z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "M2 12a9 9 0 0 1 8 8M2 16a5 5 0 0 1 4 4", fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 2.25, cy: 19.75, r: 1, fill: "currentColor" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 2, y: 4, width: 20, height: 16, rx: 2, fill: "currentColor", opacity: 0.14 } },
        { tag: "path", attrs: { d: "M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6M2 12a9 9 0 0 1 8 8M2 16a5 5 0 0 1 4 4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 2.25, cy: 19.75, r: 0.75, fill: "currentColor" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6", fill: "none", stroke: "#475569", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M2 12a9 9 0 0 1 8 8M2 16a5 5 0 0 1 4 4", fill: "none", stroke: "#3b82f6", strokeWidth: 2.2, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 2.25, cy: 19.75, r: 1, fill: "#3b82f6" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6M2 12a9 9 0 0 1 8 8M2 16a5 5 0 0 1 4 4", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 2.25, cy: 19.75, r: 1, fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M2 8V7a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-5M2 12a9 9 0 0 1 8 8M2 16a5 5 0 0 1 4 4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 2.25, cy: 19.75, r: 0.75, fill: "currentColor" } },
      ],
    },
  },
  {
    name: "airplay",
    label: "Airplay",
    category: "media",
    tags: ["stream", "wireless", "screen", "project", "mirror"],
    aliases: ["wireless-display"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M5 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "polygon", attrs: { points: "12 15 17 21 7 21 12 15", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M4 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h1a1 1 0 1 0 0-2H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-1a1 1 0 1 0 0 2h1a3 3 0 0 0 3-3V5a3 3 0 0 0-3-3H4z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "M12.8 14.3a1 1 0 0 0-1.6 0l-5 6a1 1 0 0 0 .8 1.7h10a1 1 0 0 0 .8-1.7l-5-6z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 2, y: 3, width: 20, height: 14, rx: 2, fill: "currentColor", opacity: 0.16 } },
        { tag: "polygon", attrs: { points: "12 15 17 21 7 21 12 15", fill: "currentColor", opacity: 0.25 } },
        { tag: "path", attrs: { d: "M5 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "polygon", attrs: { points: "12 15 17 21 7 21 12 15", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M5 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1", fill: "none", stroke: "#475569", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "polygon", attrs: { points: "12 15 17 21 7 21 12 15", fill: "#3b82f6" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M4 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h1a1 1 0 1 0 0-2H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-1a1 1 0 1 0 0 2h1a3 3 0 0 0 3-3V5a3 3 0 0 0-3-3H4zm8.8 12.3a1 1 0 0 0-1.6 0l-5 6a1 1 0 0 0 .8 1.7h10a1 1 0 0 0 .8-1.7l-5-6z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M5.5 17H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M12.7 15.6l4 4.8a.6.6 0 0 1-.5 1H7.8a.6.6 0 0 1-.5-1l4-4.8a.9.9 0 0 1 1.4 0z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "subtitles",
    label: "Subtitles",
    category: "media",
    tags: ["captions", "cc", "transcript", "video-text", "accessibility"],
    aliases: ["captions", "cc"],
    variants: {
      outline: [
        { tag: "rect", attrs: { x: 3, y: 5, width: 18, height: 14, rx: 2, ry: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M7 15h4M15 15h2M7 11h2M13 11h4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M5 4a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H5zm2 6a1 1 0 1 0 0 2h2a1 1 0 1 0 0-2H7zm6 0a1 1 0 1 0 0 2h4a1 1 0 1 0 0-2h-4zm-6 4a1 1 0 1 0 0 2h4a1 1 0 1 0 0-2H7zm8 0a1 1 0 1 0 0 2h2a1 1 0 1 0 0-2h-2z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 3, y: 5, width: 18, height: 14, rx: 2, fill: "currentColor", opacity: 0.2 } },
        { tag: "rect", attrs: { x: 3, y: 5, width: 18, height: 14, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M7 15h4M15 15h2M7 11h2M13 11h4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      multicolor: [
        { tag: "rect", attrs: { x: 3, y: 5, width: 18, height: 14, rx: 2.5, fill: "#eff6ff", stroke: "#3b82f6", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M7 11h2M13 11h4M7 15h4M15 15h2", fill: "none", stroke: "#1d4ed8", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M5 4a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H5zm2 6a1 1 0 1 0 0 2h2a1 1 0 1 0 0-2H7zm6 0a1 1 0 1 0 0 2h4a1 1 0 1 0 0-2h-4zm-6 4a1 1 0 1 0 0 2h4a1 1 0 1 0 0-2H7zm8 0a1 1 0 1 0 0 2h2a1 1 0 1 0 0-2h-2z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "rect", attrs: { x: 3, y: 5, width: 18, height: 14, rx: 4, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M7 15h4M15 15h2M7 11h2M13 11h4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
    },
  },
  {
    name: "picture-in-picture",
    label: "Picture in Picture",
    category: "media",
    tags: ["pip", "mini-player", "floating", "video", "overlay"],
    aliases: ["pip", "mini-player"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M21 9V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 12, y: 13, width: 10, height: 7, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M4 3a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h4a1 1 0 1 0 0-2H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h15a1 1 0 0 1 1 1v3a1 1 0 1 0 2 0V6a3 3 0 0 0-3-3H4z", fill: "currentColor" } },
        { tag: "rect", attrs: { x: 11.5, y: 12.5, width: 11, height: 8, rx: 2, fill: "currentColor" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 12, y: 13, width: 10, height: 7, rx: 2, fill: "currentColor", opacity: 0.25 } },
        { tag: "path", attrs: { d: "M21 9V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "rect", attrs: { x: 12, y: 13, width: 10, height: 7, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M21 9V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h4", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "rect", attrs: { x: 12, y: 13, width: 10, height: 7, rx: 2, fill: "#3b82f6" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M4 3a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h4a1 1 0 1 0 0-2H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h15a1 1 0 0 1 1 1v3a1 1 0 1 0 2 0V6a3 3 0 0 0-3-3H4z", fill: "url(#icon-grad)" } },
        { tag: "rect", attrs: { x: 11.5, y: 12.5, width: 11, height: 8, rx: 2, fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M21 9V7a3 3 0 0 0-3-3H5a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "rect", attrs: { x: 12, y: 13, width: 10, height: 7, rx: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
    },
  },
];
