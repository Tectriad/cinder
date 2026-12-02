import type { IconDefinition } from "../types";

export const NAVIGATION_ICONS: IconDefinition[] = [
  {
    name: "arrow-right",
    label: "Arrow Right",
    category: "arrows",
    tags: ["forward", "next", "right", "direction", "pointer"],
    aliases: ["forward", "next"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M5 12h14", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m12 5 7 7-7 7", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M5 11a1 1 0 1 0 0 2h10.59l-4.3 4.29a1 1 0 0 0 1.42 1.42l6-6a1 1 0 0 0 0-1.42l-6-6a1 1 0 1 0-1.42 1.42L15.59 11H5z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M5 12h10", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", opacity: 0.45 } },
        { tag: "path", attrs: { d: "m12 5 7 7-7 7", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M5 12h14", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "m12 5 7 7-7 7", fill: "none", stroke: "#3b82f6", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M5 11a1 1 0 1 0 0 2h10.59l-4.3 4.29a1 1 0 0 0 1.42 1.42l6-6a1 1 0 0 0 0-1.42l-6-6a1 1 0 1 0-1.42 1.42L15.59 11H5z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M5 12h14m-7-7 7 7-7 7", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "arrow-left",
    label: "Arrow Left",
    category: "arrows",
    tags: ["back", "previous", "left", "return", "pointer"],
    aliases: ["back", "previous"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "m12 19-7-7 7-7", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M19 12H5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M19 11H8.41l4.3-4.29a1 1 0 1 0-1.42-1.42l-6 6a1 1 0 0 0 0 1.42l6 6a1 1 0 0 0 1.42-1.42L8.41 13H19a1 1 0 1 0 0-2z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M19 12H9", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", opacity: 0.45 } },
        { tag: "path", attrs: { d: "m12 19-7-7 7-7", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M19 12H5", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "m12 19-7-7 7-7", fill: "none", stroke: "#3b82f6", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M19 11H8.41l4.3-4.29a1 1 0 1 0-1.42-1.42l-6 6a1 1 0 0 0 0 1.42l6 6a1 1 0 0 0 1.42-1.42L8.41 13H19a1 1 0 1 0 0-2z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "m12 19-7-7 7-7M19 12H5", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "arrow-up",
    label: "Arrow Up",
    category: "arrows",
    tags: ["top", "ascend", "north", "upward", "scroll-top"],
    aliases: ["up", "top"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "m5 12 7-7 7 7", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M12 19V5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M11 19a1 1 0 1 0 2 0V8.41l4.29 4.3a1 1 0 0 0 1.42-1.42l-6-6a1 1 0 0 0-1.42 0l-6 6a1 1 0 1 0 1.42 1.42L11 8.41V19z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M12 19V9", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", opacity: 0.45 } },
        { tag: "path", attrs: { d: "m5 12 7-7 7 7", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M12 19V5", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "m5 12 7-7 7 7", fill: "none", stroke: "#10b981", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M11 19a1 1 0 1 0 2 0V8.41l4.29 4.3a1 1 0 0 0 1.42-1.42l-6-6a1 1 0 0 0-1.42 0l-6 6a1 1 0 1 0 1.42 1.42L11 8.41V19z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "m5 12 7-7 7 7M12 19V5", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "arrow-down",
    label: "Arrow Down",
    category: "arrows",
    tags: ["bottom", "descend", "south", "downward", "download-arrow"],
    aliases: ["down", "bottom"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M12 5v14", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m19 12-7 7-7-7", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M13 5a1 1 0 1 0-2 0v10.59l-4.29-4.3a1 1 0 0 0-1.42 1.42l6 6a1 1 0 0 0 1.42 0l6-6a1 1 0 0 0-1.42-1.42L13 15.59V5z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M12 5v10", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", opacity: 0.45 } },
        { tag: "path", attrs: { d: "m19 12-7 7-7-7", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M12 5v14", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "m19 12-7 7-7-7", fill: "none", stroke: "#3b82f6", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M13 5a1 1 0 1 0-2 0v10.59l-4.29-4.3a1 1 0 0 0-1.42 1.42l6 6a1 1 0 0 0 1.42 0l6-6a1 1 0 0 0-1.42-1.42L13 15.59V5z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M12 5v14m7-7-7 7-7-7", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "chevron-down",
    label: "Chevron Down",
    category: "navigation",
    tags: ["dropdown", "expand", "caret", "arrow", "collapse"],
    aliases: ["dropdown", "caret-down"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "m6 9 6 6 6-6", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M12 16.5a1 1 0 0 1-.71-.29l-6-6a1 1 0 0 1 1.42-1.42L12 14.09l5.29-5.3a1 1 0 0 1 1.42 1.42l-6 6a1 1 0 0 1-.71.29z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "polygon", attrs: { points: "6 9 12 15 18 9", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "m6 9 6 6 6-6", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "m6 9 6 6 6-6", fill: "none", stroke: "#3b82f6", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M12 16.5a1 1 0 0 1-.71-.29l-6-6a1 1 0 0 1 1.42-1.42L12 14.09l5.29-5.3a1 1 0 0 1 1.42 1.42l-6 6a1 1 0 0 1-.71.29z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "m6 9 6 6 6-6", fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "chevron-up",
    label: "Chevron Up",
    category: "navigation",
    tags: ["collapse", "up", "caret", "arrow", "hide"],
    aliases: ["caret-up"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "m18 15-6-6-6 6", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M12 7.5a1 1 0 0 1 .71.29l6 6a1 1 0 0 1-1.42 1.42L12 9.91l-5.29 5.3a1 1 0 0 1-1.42-1.42l6-6a1 1 0 0 1 .71-.29z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "polygon", attrs: { points: "18 15 12 9 6 15", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "m18 15-6-6-6 6", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "m18 15-6-6-6 6", fill: "none", stroke: "#3b82f6", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M12 7.5a1 1 0 0 1 .71.29l6 6a1 1 0 0 1-1.42 1.42L12 9.91l-5.29 5.3a1 1 0 0 1-1.42-1.42l6-6a1 1 0 0 1 .71-.29z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "m18 15-6-6-6 6", fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "external-link",
    label: "External Link",
    category: "navigation",
    tags: ["outbound", "open", "new-tab", "window", "link"],
    aliases: ["outbound", "new-window"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M15 3h6v6", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M10 14 21 3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6v2H5v11h11v-6h2zm-4-10v2h3.59l-8.3 8.29a1 1 0 1 0 1.42 1.42L19 6.41V10h2V3h-7z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 3, y: 6, width: 15, height: 15, rx: 2, fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M15 3h6v6", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M10 14 21 3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M15 3h6v6", fill: "none", stroke: "#3b82f6", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M10 14 21 3", fill: "none", stroke: "#3b82f6", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6v2H5v11h11v-6h2zm-4-10v2h3.59l-8.3 8.29a1 1 0 1 0 1.42 1.42L19 6.41V10h2V3h-7z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
];
