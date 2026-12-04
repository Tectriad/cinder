import type { IconDefinition } from "../types";

export const DEV_CORE_ICONS: IconDefinition[] = [
  {
    name: "code",
    label: "Code",
    category: "development",
    tags: ["programming", "brackets", "html", "syntax", "source"],
    aliases: ["code-xml", "brackets"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "m18 16 4-4-4-4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m6 8-4 4 4 4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m14.5 4-5 16", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "m18 16 4-4-4-4", fill: "none", stroke: "currentColor", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m6 8-4 4 4 4", fill: "none", stroke: "currentColor", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m14.5 4-5 16", fill: "none", stroke: "currentColor", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "m14.5 4-5 16", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", opacity: 0.4 } },
        { tag: "path", attrs: { d: "m18 16 4-4-4-4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m6 8-4 4 4 4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "m18 16 4-4-4-4", fill: "none", stroke: "#38bdf8", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m6 8-4 4 4 4", fill: "none", stroke: "#38bdf8", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m14.5 4-5 16", fill: "none", stroke: "#818cf8", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        {
          tag: "defs",
          attrs: {},
          children: [
            {
              tag: "linearGradient",
              attrs: { id: "cg-code", x1: "0%", y1: "0%", x2: "100%", y2: "100%" },
              children: [
                { tag: "stop", attrs: { offset: "0%", stopColor: "#38bdf8" } },
                { tag: "stop", attrs: { offset: "100%", stopColor: "#8b5cf6" } },
              ],
            },
          ],
        },
        { tag: "path", attrs: { d: "m18 16 4-4-4-4", fill: "none", stroke: "url(#cg-code)", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m6 8-4 4 4 4", fill: "none", stroke: "url(#cg-code)", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m14.5 4-5 16", fill: "none", stroke: "url(#cg-code)", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "m18 16 4-4-4-4", fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m6 8-4 4 4 4", fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m14.5 4-5 16", fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "terminal",
    label: "Terminal",
    category: "development",
    tags: ["console", "cli", "command", "bash", "shell", "prompt"],
    aliases: ["console", "cli"],
    variants: {
      outline: [
        { tag: "polyline", attrs: { points: "4 17 10 11 4 5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 12, x2: 20, y1: 19, y2: 19, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm1.79 4.29a1 1 0 0 1 1.42 0l3 3a1 1 0 0 1 0 1.42l-3 3a1 1 0 0 1-1.42-1.42L8.09 12l-2.3-2.29a1 1 0 0 1 0-1.42zM12 14a1 1 0 1 0 0 2h6a1 1 0 1 0 0-2h-6z", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 2, y: 4, width: 20, height: 16, rx: 2, fill: "currentColor", opacity: 0.2 } },
        { tag: "rect", attrs: { x: 2, y: 4, width: 20, height: 16, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "polyline", attrs: { points: "6.5 9 9.5 12 6.5 15", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 12, x2: 18, y1: 15, y2: 15, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "rect", attrs: { x: 2, y: 4, width: 20, height: 16, rx: 2, fill: "none", stroke: "#475569", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "polyline", attrs: { points: "6.5 9 9.5 12 6.5 15", fill: "none", stroke: "#10b981", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 12, x2: 18, y1: 15, y2: 15, stroke: "#38bdf8", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        {
          tag: "defs",
          attrs: {},
          children: [
            {
              tag: "linearGradient",
              attrs: { id: "cg-terminal", x1: "0%", y1: "0%", x2: "100%", y2: "100%" },
              children: [
                { tag: "stop", attrs: { offset: "0%", stopColor: "#10b981" } },
                { tag: "stop", attrs: { offset: "100%", stopColor: "#38bdf8" } },
              ],
            },
          ],
        },
        { tag: "path", attrs: { d: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm1.79 4.29a1 1 0 0 1 1.42 0l3 3a1 1 0 0 1 0 1.42l-3 3a1 1 0 0 1-1.42-1.42L8.09 12l-2.3-2.29a1 1 0 0 1 0-1.42zM12 14a1 1 0 1 0 0 2h6a1 1 0 1 0 0-2h-6z", fill: "url(#cg-terminal)", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      rounded: [
        { tag: "polyline", attrs: { points: "4 17 10 11 4 5", fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 12, x2: 20, y1: 19, y2: 19, stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
];
