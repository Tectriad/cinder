import type { IconDefinition } from "../types";

export const GENERAL_STATUS_ICONS: IconDefinition[] = [
  {
    name: "x-close",
    label: "Close",
    category: "general",
    tags: ["dismiss", "cross", "cancel", "delete", "clear"],
    aliases: ["close", "dismiss"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M18 6 6 18", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m6 6 12 12", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zm6 7.59L9.71 8.29a1 1 0 0 0-1.42 1.42L10.59 12l-2.3 2.29a1 1 0 1 0 1.42 1.42L12 13.41l2.29 2.3a1 1 0 0 0 1.42-1.42L13.41 12l2.3-2.29a1 1 0 0 0-1.42-1.42L12 10.59z", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 3, y: 3, width: 18, height: 18, rx: 3, fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M16 8 8 16", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m8 8 8 8", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "rect", attrs: { x: 3, y: 3, width: 18, height: 18, rx: 3, fill: "#ef4444", opacity: 0.15 } },
        { tag: "path", attrs: { d: "M16 8 8 16", fill: "none", stroke: "#ef4444", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m8 8 8 8", fill: "none", stroke: "#ef4444", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        {
          tag: "defs",
          attrs: {},
          children: [
            {
              tag: "linearGradient",
              attrs: { id: "cg-x-close", x1: "0%", y1: "0%", x2: "100%", y2: "100%" },
              children: [
                { tag: "stop", attrs: { offset: "0%", stopColor: "#f43f5e" } },
                { tag: "stop", attrs: { offset: "100%", stopColor: "#ef4444" } },
              ],
            },
          ],
        },
        { tag: "path", attrs: { d: "M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zm6 7.59L9.71 8.29a1 1 0 0 0-1.42 1.42L10.59 12l-2.3 2.29a1 1 0 1 0 1.42 1.42L12 13.41l2.29 2.3a1 1 0 0 0 1.42-1.42L13.41 12l2.3-2.29a1 1 0 0 0-1.42-1.42L12 10.59z", fill: "url(#cg-x-close)", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M18 6 6 18", fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m6 6 12 12", fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "check",
    label: "Check",
    category: "general",
    tags: ["checkmark", "tick", "success", "done", "confirm"],
    aliases: ["checkmark", "tick"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M20 6 9 17l-5-5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M20 6 9 17l-5-5", fill: "none", stroke: "currentColor", strokeWidth: 3.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 3, y: 3, width: 18, height: 18, rx: 4, fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M17 9 10.5 15.5 7 12", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M20 6 9 17l-5-5", fill: "none", stroke: "#10b981", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        {
          tag: "defs",
          attrs: {},
          children: [
            {
              tag: "linearGradient",
              attrs: { id: "cg-check", x1: "0%", y1: "0%", x2: "100%", y2: "100%" },
              children: [
                { tag: "stop", attrs: { offset: "0%", stopColor: "#10b981" } },
                { tag: "stop", attrs: { offset: "100%", stopColor: "#06b6d4" } },
              ],
            },
          ],
        },
        { tag: "path", attrs: { d: "M20 6 9 17l-5-5", fill: "none", stroke: "url(#cg-check)", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M20 6 9 17l-5-5", fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "check-circle",
    label: "Check Circle",
    category: "general",
    tags: ["approved", "success", "verified", "passed", "done"],
    aliases: ["approved", "verified"],
    variants: {
      outline: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 10, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m9 12 2 2 4-4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm3.71 7.29a1 1 0 0 1 0 1.42l-4 4a1 1 0 0 1-1.42 0l-2-2a1 1 0 1 1 1.42-1.42L11 12.59l3.29-3.3a1 1 0 0 1 1.42 0z", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      duotone: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 10, fill: "currentColor", opacity: 0.2 } },
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 10, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m9 12 2 2 4-4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 10, fill: "#10b981", opacity: 0.15, stroke: "#10b981", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m9 12 2 2 4-4", fill: "none", stroke: "#10b981", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        {
          tag: "defs",
          attrs: {},
          children: [
            {
              tag: "linearGradient",
              attrs: { id: "cg-check-circle", x1: "0%", y1: "0%", x2: "100%", y2: "100%" },
              children: [
                { tag: "stop", attrs: { offset: "0%", stopColor: "#10b981" } },
                { tag: "stop", attrs: { offset: "100%", stopColor: "#06b6d4" } },
              ],
            },
          ],
        },
        { tag: "path", attrs: { d: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm3.71 7.29a1 1 0 0 1 0 1.42l-4 4a1 1 0 0 1-1.42 0l-2-2a1 1 0 1 1 1.42-1.42L11 12.59l3.29-3.3a1 1 0 0 1 1.42 0z", fill: "url(#cg-check-circle)", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      rounded: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 10, fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m9 12 2 2 4-4", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
];
