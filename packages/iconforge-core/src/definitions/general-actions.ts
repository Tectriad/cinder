import type { IconDefinition } from "../types";

export const GENERAL_ACTION_ICONS: IconDefinition[] = [
  {
    name: "bell",
    label: "Bell",
    category: "general",
    tags: ["alert", "notification", "reminder", "chime", "alarm"],
    aliases: ["alarm", "notification"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M10.268 21a2 2 0 0 0 3.464 0", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "M9.5 19a2.5 2.5 0 0 0 5 0h-5z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326z", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M10.268 21a2 2 0 0 0 3.464 0", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326", fill: "#f59e0b", opacity: 0.2, stroke: "#f59e0b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M10.268 21a2 2 0 0 0 3.464 0", fill: "none", stroke: "#d97706", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326z", fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M9.5 19a2.5 2.5 0 0 0 5 0h-5z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M10.268 21a2 2 0 0 0 3.464 0", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M3.5 15.2A1.5 1.5 0 0 0 4.7 17h14.6a1.5 1.5 0 0 0 1.2-1.8C19.2 13.8 18 12.3 18 8A6 6 0 0 0 6 8c0 4.3-1.2 5.8-2.5 7.2", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "search",
    label: "Search",
    category: "general",
    tags: ["find", "magnifier", "lookup", "explore", "inspect"],
    aliases: ["find", "magnifier"],
    variants: {
      outline: [
        { tag: "circle", attrs: { cx: 11, cy: 11, r: 8, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m21 21-4.3-4.3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M11 2a9 9 0 1 0 5.62 16.03l4.67 4.68a1 1 0 0 0 1.42-1.42l-4.68-4.67A9 9 0 0 0 11 2zm0 2a7 7 0 1 1 0 14 7 7 0 0 1 0-14z", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      duotone: [
        { tag: "circle", attrs: { cx: 11, cy: 11, r: 8, fill: "currentColor", opacity: 0.2 } },
        { tag: "circle", attrs: { cx: 11, cy: 11, r: 8, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m21 21-4.3-4.3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "circle", attrs: { cx: 11, cy: 11, r: 8, fill: "#38bdf8", opacity: 0.2 } },
        { tag: "circle", attrs: { cx: 11, cy: 11, r: 8, fill: "none", stroke: "#0284c7", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m21 21-4.3-4.3", fill: "none", stroke: "#64748b", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M11 2a9 9 0 1 0 5.62 16.03l4.67 4.68a1 1 0 0 0 1.42-1.42l-4.68-4.67A9 9 0 0 0 11 2zm0 2a7 7 0 1 1 0 14 7 7 0 0 1 0-14z", fill: "url(#icon-grad)", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      rounded: [
        { tag: "circle", attrs: { cx: 11, cy: 11, r: 8, fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m21 21-4.3-4.3", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "menu",
    label: "Menu",
    category: "general",
    tags: ["hamburger", "navigation", "bars", "drawer", "sidebar"],
    aliases: ["hamburger", "bars"],
    variants: {
      outline: [
        { tag: "line", attrs: { x1: 4, y1: 12, x2: 20, y2: 12, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 4, y1: 6, x2: 20, y2: 6, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 4, y1: 18, x2: 20, y2: 18, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "rect", attrs: { x: 4, y: 5, width: 16, height: 2.5, rx: 1.25, fill: "currentColor" } },
        { tag: "rect", attrs: { x: 4, y: 10.75, width: 16, height: 2.5, rx: 1.25, fill: "currentColor" } },
        { tag: "rect", attrs: { x: 4, y: 16.5, width: 16, height: 2.5, rx: 1.25, fill: "currentColor" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 4, y: 10.5, width: 16, height: 3, rx: 1.5, fill: "currentColor", opacity: 0.2 } },
        { tag: "line", attrs: { x1: 4, y1: 6, x2: 20, y2: 6, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 4, y1: 12, x2: 20, y2: 12, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 4, y1: 18, x2: 20, y2: 18, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      multicolor: [
        { tag: "line", attrs: { x1: 4, y1: 6, x2: 20, y2: 6, stroke: "#3b82f6", strokeWidth: 2.25, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 4, y1: 12, x2: 16, y2: 12, stroke: "#6366f1", strokeWidth: 2.25, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 4, y1: 18, x2: 20, y2: 18, stroke: "#8b5cf6", strokeWidth: 2.25, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "rect", attrs: { x: 4, y: 5, width: 16, height: 2.5, rx: 1.25, fill: "url(#icon-grad)" } },
        { tag: "rect", attrs: { x: 4, y: 10.75, width: 16, height: 2.5, rx: 1.25, fill: "url(#icon-grad)" } },
        { tag: "rect", attrs: { x: 4, y: 16.5, width: 16, height: 2.5, rx: 1.25, fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M4 6h16M4 12h16M4 18h16", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
];
