import type { IconDefinition } from "../types";

export const UTILITY_ICONS: IconDefinition[] = [
  {
    name: "eye",
    label: "Visible Eye",
    category: "miscellaneous",
    tags: ["view", "show", "preview", "visibility", "watch"],
    aliases: ["view", "show"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
      filled: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M12 4.5c-5.6 0-9.66 4.02-10.94 6.8a1.6 1.6 0 0 0 0 1.4C2.34 15.48 6.4 19.5 12 19.5s9.66-4.02 10.94-6.8a1.6 1.6 0 0 0 0-1.4C21.66 8.52 17.6 4.5 12 4.5zm0 11.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", fill: "currentColor" } },
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 2, fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0z", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 3, fill: "currentColor" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0z", fill: "#eff6ff", stroke: "#3b82f6", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 3, fill: "#1d4ed8" } },
      ],
      gradient: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M12 4.5c-5.6 0-9.66 4.02-10.94 6.8a1.6 1.6 0 0 0 0 1.4C2.34 15.48 6.4 19.5 12 19.5s9.66-4.02 10.94-6.8a1.6 1.6 0 0 0 0-1.4C21.66 8.52 17.6 4.5 12 4.5zm0 11.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", fill: "url(#icon-grad)" } },
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 2, fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M2.4 12.3a1 1 0 0 1 0-.6 10.2 10.2 0 0 1 19.2 0 1 1 0 0 1 0 .6 10.2 10.2 0 0 1-19.2 0z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 2.8, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
    },
  },
  {
    name: "eye-off",
    label: "Hidden Eye",
    category: "miscellaneous",
    tags: ["hide", "password", "private", "conceal", "invisible"],
    aliases: ["hide", "invisible"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M10.73 5.08A10.74 10.74 0 0 1 21.94 11.65a1 1 0 0 1 0 .7 10.75 10.75 0 0 1-1.45 2.49", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M14.08 14.16a3 3 0 0 1-4.24-4.24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M17.48 17.5a10.75 10.75 0 0 1-15.42-5.15 1 1 0 0 1 0-.7A10.75 10.75 0 0 1 6.51 6.51", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 2, y1: 2, x2: 22, y2: 22, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M2.7 1.3a1 1 0 0 0-1.4 1.4l18 18a1 1 0 0 0 1.4-1.4l-18-18z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "M12 4.5c-1.1 0-2.16.16-3.16.44l3.52 3.52a4 4 0 0 1 3.18 3.18l3.7 3.7c1.66-1.45 2.94-3.16 3.7-4.64a1.6 1.6 0 0 0 0-1.4C21.66 8.52 17.6 4.5 12 4.5zm-6.4 3C3.52 9.02 2.02 10.97 1.06 12.7a1.6 1.6 0 0 0 0-1.4C2.34 15.48 6.4 19.5 12 19.5c1.7 0 3.28-.37 4.68-1l-3.28-3.28a4 4 0 0 1-4.62-4.62L5.6 7.5z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0z", fill: "currentColor", opacity: 0.14 } },
        { tag: "path", attrs: { d: "M10.73 5.08A10.74 10.74 0 0 1 21.94 11.65a1 1 0 0 1 0 .7 10.75 10.75 0 0 1-1.45 2.49M14.08 14.16a3 3 0 0 1-4.24-4.24M17.48 17.5a10.75 10.75 0 0 1-15.42-5.15 1 1 0 0 1 0-.7A10.75 10.75 0 0 1 6.51 6.51", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 2, y1: 2, x2: 22, y2: 22, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M10.73 5.08A10.74 10.74 0 0 1 21.94 11.65a1 1 0 0 1 0 .7 10.75 10.75 0 0 1-1.45 2.49M17.48 17.5a10.75 10.75 0 0 1-15.42-5.15 1 1 0 0 1 0-.7A10.75 10.75 0 0 1 6.51 6.51", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 2, y1: 2, x2: 22, y2: 22, stroke: "#ef4444", strokeWidth: 2.2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M10.73 5.08A10.74 10.74 0 0 1 21.94 11.65a1 1 0 0 1 0 .7 10.75 10.75 0 0 1-1.45 2.49M14.08 14.16a3 3 0 0 1-4.24-4.24M17.48 17.5a10.75 10.75 0 0 1-15.42-5.15 1 1 0 0 1 0-.7A10.75 10.75 0 0 1 6.51 6.51", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 2, y1: 2, x2: 22, y2: 22, stroke: "url(#icon-grad)", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M10.7 5.2A10.2 10.2 0 0 1 21.6 11.7a1 1 0 0 1 0 .6 10.2 10.2 0 0 1-1.4 2.4M14 14a2.8 2.8 0 0 1-4-4M17.2 17.2A10.2 10.2 0 0 1 2.4 12.3a1 1 0 0 1 0-.6A10.2 10.2 0 0 1 6.8 6.8", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 2.5, y1: 2.5, x2: 21.5, y2: 21.5, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
    },
  },
  {
    name: "maximize-2",
    label: "Expand Fullscreen",
    category: "miscellaneous",
    tags: ["fullscreen", "expand", "enlarge", "scale-up", "diagonal"],
    aliases: ["fullscreen", "expand"],
    variants: {
      outline: [
        { tag: "polyline", attrs: { points: "15 3 21 3 21 9", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "polyline", attrs: { points: "9 21 3 21 3 15", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 21, y1: 3, x2: 14, y2: 10, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 3, y1: 21, x2: 10, y2: 14, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M15 2h6a1 1 0 0 1 1 1v6l-2.3-2.3-4.4 4.4a1 1 0 0 1-1.4-1.4l4.4-4.4L15 2zM9 22H3a1 1 0 0 1-1-1v-6l2.3 2.3 4.4-4.4a1 1 0 0 1 1.4 1.4l-4.4 4.4L9 22z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 6, y: 6, width: 12, height: 12, rx: 2, fill: "currentColor", opacity: 0.16 } },
        { tag: "polyline", attrs: { points: "15 3 21 3 21 9", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "polyline", attrs: { points: "9 21 3 21 3 15", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 21, y1: 3, x2: 14, y2: 10, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 3, y1: 21, x2: 10, y2: 14, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      multicolor: [
        { tag: "polyline", attrs: { points: "15 3 21 3 21 9", fill: "none", stroke: "#3b82f6", strokeWidth: 2.3, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 21, y1: 3, x2: 14, y2: 10, stroke: "#3b82f6", strokeWidth: 2.3, strokeLinecap: "round" } },
        { tag: "polyline", attrs: { points: "9 21 3 21 3 15", fill: "none", stroke: "#8b5cf6", strokeWidth: 2.3, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 3, y1: 21, x2: 10, y2: 14, stroke: "#8b5cf6", strokeWidth: 2.3, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M15 2h6a1 1 0 0 1 1 1v6l-2.3-2.3-4.4 4.4a1 1 0 0 1-1.4-1.4l4.4-4.4L15 2zM9 22H3a1 1 0 0 1-1-1v-6l2.3 2.3 4.4-4.4a1 1 0 0 1 1.4 1.4l-4.4 4.4L9 22z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "polyline", attrs: { points: "15.5 3.5 20.5 3.5 20.5 8.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "polyline", attrs: { points: "8.5 20.5 3.5 20.5 3.5 15.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 20, y1: 4, x2: 14, y2: 10, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 4, y1: 20, x2: 10, y2: 14, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
    },
  },
  {
    name: "minimize-2",
    label: "Minimize Shrink",
    category: "miscellaneous",
    tags: ["collapse", "shrink", "exit-fullscreen", "restore"],
    aliases: ["collapse", "exit-fullscreen"],
    variants: {
      outline: [
        { tag: "polyline", attrs: { points: "4 14 10 14 10 20", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "polyline", attrs: { points: "20 10 14 10 14 4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 14, y1: 10, x2: 21, y2: 3, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 3, y1: 21, x2: 10, y2: 14, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M21.7 3.7l-4.4 4.4L19.6 10.4a.5.5 0 0 1-.4.9H13.5a.5.5 0 0 1-.5-.5V5.1a.5.5 0 0 1 .9-.4l2.3 2.3 4.4-4.4a1 1 0 0 1 1.4 1.4zM2.3 20.3l4.4-4.4L4.4 13.6a.5.5 0 0 1 .4-.9h5.7a.5.5 0 0 1 .5.5v5.7a.5.5 0 0 1-.9.4l-2.3-2.3-4.4 4.4a1 1 0 0 1-1.4-1.4z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 6, y: 6, width: 12, height: 12, rx: 2, fill: "currentColor", opacity: 0.16 } },
        { tag: "polyline", attrs: { points: "4 14 10 14 10 20", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "polyline", attrs: { points: "20 10 14 10 14 4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 14, y1: 10, x2: 21, y2: 3, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 3, y1: 21, x2: 10, y2: 14, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      multicolor: [
        { tag: "polyline", attrs: { points: "20 10 14 10 14 4", fill: "none", stroke: "#3b82f6", strokeWidth: 2.3, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 14, y1: 10, x2: 21, y2: 3, stroke: "#3b82f6", strokeWidth: 2.3, strokeLinecap: "round" } },
        { tag: "polyline", attrs: { points: "4 14 10 14 10 20", fill: "none", stroke: "#8b5cf6", strokeWidth: 2.3, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 3, y1: 21, x2: 10, y2: 14, stroke: "#8b5cf6", strokeWidth: 2.3, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M21.7 3.7l-4.4 4.4L19.6 10.4a.5.5 0 0 1-.4.9H13.5a.5.5 0 0 1-.5-.5V5.1a.5.5 0 0 1 .9-.4l2.3 2.3 4.4-4.4a1 1 0 0 1 1.4 1.4zM2.3 20.3l4.4-4.4L4.4 13.6a.5.5 0 0 1 .4-.9h5.7a.5.5 0 0 1 .5.5v5.7a.5.5 0 0 1-.9.4l-2.3-2.3-4.4 4.4a1 1 0 0 1-1.4-1.4z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "polyline", attrs: { points: "4.5 14 10 14 10 19.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "polyline", attrs: { points: "19.5 10 14 10 14 4.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 14, y1: 10, x2: 20.5, y2: 3.5, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 3.5, y1: 20.5, x2: 10, y2: 14, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
    },
  },
  {
    name: "zoom-in",
    label: "Zoom In",
    category: "miscellaneous",
    tags: ["magnify", "enlarge", "plus", "inspect", "scale"],
    aliases: ["magnify-in"],
    variants: {
      outline: [
        { tag: "circle", attrs: { cx: 11, cy: 11, r: 8, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "line", attrs: { x1: 21, y1: 21, x2: 16.65, y2: 16.65, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 11, y1: 8, x2: 11, y2: 14, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 8, y1: 11, x2: 14, y2: 11, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M11 2a9 9 0 1 0 5.62 16.03l3.67 3.68a1 1 0 0 0 1.42-1.42l-3.68-3.67A9 9 0 0 0 11 2zm1 6a1 1 0 1 0-2 0v2H8a1 1 0 1 0 0 2h2v2a1 1 0 1 0 2 0v-2h2a1 1 0 1 0 0-2h-2V8z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "circle", attrs: { cx: 11, cy: 11, r: 8, fill: "currentColor", opacity: 0.2 } },
        { tag: "circle", attrs: { cx: 11, cy: 11, r: 8, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "line", attrs: { x1: 21, y1: 21, x2: 16.65, y2: 16.65, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 11, y1: 8, x2: 11, y2: 14, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 8, y1: 11, x2: 14, y2: 11, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      multicolor: [
        { tag: "line", attrs: { x1: 21, y1: 21, x2: 16.65, y2: 16.65, stroke: "#64748b", strokeWidth: 2.5, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 11, cy: 11, r: 8, fill: "#eff6ff", stroke: "#3b82f6", strokeWidth: 2 } },
        { tag: "line", attrs: { x1: 11, y1: 8, x2: 11, y2: 14, stroke: "#10b981", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 8, y1: 11, x2: 14, y2: 11, stroke: "#10b981", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M11 2a9 9 0 1 0 5.62 16.03l3.67 3.68a1 1 0 0 0 1.42-1.42l-3.68-3.67A9 9 0 0 0 11 2zm1 6a1 1 0 1 0-2 0v2H8a1 1 0 1 0 0 2h2v2a1 1 0 1 0 2 0v-2h2a1 1 0 1 0 0-2h-2V8z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "circle", attrs: { cx: 11, cy: 11, r: 7.8, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "line", attrs: { x1: 20.5, y1: 20.5, x2: 16.6, y2: 16.6, stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 11, y1: 8.5, x2: 11, y2: 13.5, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 8.5, y1: 11, x2: 13.5, y2: 11, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
    },
  },
  {
    name: "zoom-out",
    label: "Zoom Out",
    category: "miscellaneous",
    tags: ["shrink", "reduce", "minus", "magnify", "scale"],
    aliases: ["magnify-out"],
    variants: {
      outline: [
        { tag: "circle", attrs: { cx: 11, cy: 11, r: 8, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "line", attrs: { x1: 21, y1: 21, x2: 16.65, y2: 16.65, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 8, y1: 11, x2: 14, y2: 11, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M11 2a9 9 0 1 0 5.62 16.03l3.67 3.68a1 1 0 0 0 1.42-1.42l-3.68-3.67A9 9 0 0 0 11 2zM8 10a1 1 0 1 0 0 2h6a1 1 0 1 0 0-2H8z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "circle", attrs: { cx: 11, cy: 11, r: 8, fill: "currentColor", opacity: 0.2 } },
        { tag: "circle", attrs: { cx: 11, cy: 11, r: 8, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "line", attrs: { x1: 21, y1: 21, x2: 16.65, y2: 16.65, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 8, y1: 11, x2: 14, y2: 11, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      multicolor: [
        { tag: "line", attrs: { x1: 21, y1: 21, x2: 16.65, y2: 16.65, stroke: "#64748b", strokeWidth: 2.5, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 11, cy: 11, r: 8, fill: "#eff6ff", stroke: "#3b82f6", strokeWidth: 2 } },
        { tag: "line", attrs: { x1: 8, y1: 11, x2: 14, y2: 11, stroke: "#ef4444", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M11 2a9 9 0 1 0 5.62 16.03l3.67 3.68a1 1 0 0 0 1.42-1.42l-3.68-3.67A9 9 0 0 0 11 2zM8 10a1 1 0 1 0 0 2h6a1 1 0 1 0 0-2H8z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "circle", attrs: { cx: 11, cy: 11, r: 7.8, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "line", attrs: { x1: 20.5, y1: 20.5, x2: 16.6, y2: 16.6, stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 8.5, y1: 11, x2: 13.5, y2: 11, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
    },
  },
];
