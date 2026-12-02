import type { IconDefinition } from "../types";

export const DEV_SERVER_ICONS: IconDefinition[] = [
  {
    name: "server",
    label: "Server",
    category: "devops",
    tags: ["rack", "blade", "host", "backend", "datacenter", "cluster"],
    aliases: ["rack", "host"],
    variants: {
      outline: [
        { tag: "rect", attrs: { width: 20, height: 8, x: 2, y: 2, rx: 2, ry: 2, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { width: 20, height: 8, x: 2, y: 14, rx: 2, ry: 2, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 6, x2: 6.01, y1: 6, y2: 6, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 6, x2: 6.01, y1: 18, y2: 18, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M4 2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm2 3a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm10 0a1 1 0 1 0 0 2h2a1 1 0 1 0 0-2h-2z", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd" } },
        { tag: "path", attrs: { d: "M4 14h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2zm2 3a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm10 0a1 1 0 1 0 0 2h2a1 1 0 1 0 0-2h-2z", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      duotone: [
        { tag: "rect", attrs: { width: 20, height: 8, x: 2, y: 2, rx: 2, ry: 2, fill: "currentColor", opacity: 0.2 } },
        { tag: "rect", attrs: { width: 20, height: 8, x: 2, y: 14, rx: 2, ry: 2, fill: "currentColor", opacity: 0.2 } },
        { tag: "rect", attrs: { width: 20, height: 8, x: 2, y: 2, rx: 2, ry: 2, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { width: 20, height: 8, x: 2, y: 14, rx: 2, ry: 2, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 6, x2: 6.01, y1: 6, y2: 6, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 6, x2: 6.01, y1: 18, y2: 18, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "rect", attrs: { width: 20, height: 8, x: 2, y: 2, rx: 2, ry: 2, fill: "none", stroke: "#475569", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { width: 20, height: 8, x: 2, y: 14, rx: 2, ry: 2, fill: "none", stroke: "#475569", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 6, x2: 6.01, y1: 6, y2: 6, stroke: "#10b981", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 6, x2: 6.01, y1: 18, y2: 18, stroke: "#38bdf8", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        {
          tag: "defs",
          attrs: {},
          children: [
            {
              tag: "linearGradient",
              attrs: { id: "cg-server", x1: "0%", y1: "0%", x2: "100%", y2: "100%" },
              children: [
                { tag: "stop", attrs: { offset: "0%", stopColor: "#6366f1" } },
                { tag: "stop", attrs: { offset: "100%", stopColor: "#38bdf8" } },
              ],
            },
          ],
        },
        { tag: "path", attrs: { d: "M4 2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm2 3a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm10 0a1 1 0 1 0 0 2h2a1 1 0 1 0 0-2h-2z", fill: "url(#cg-server)", fillRule: "evenodd", clipRule: "evenodd" } },
        { tag: "path", attrs: { d: "M4 14h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2zm2 3a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm10 0a1 1 0 1 0 0 2h2a1 1 0 1 0 0-2h-2z", fill: "url(#cg-server)", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      rounded: [
        { tag: "rect", attrs: { width: 20, height: 8, x: 2, y: 2, rx: 3.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { width: 20, height: 8, x: 2, y: 14, rx: 3.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 6, x2: 6.01, y1: 6, y2: 6, stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 6, x2: 6.01, y1: 18, y2: 18, stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
];
