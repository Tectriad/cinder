import type { IconDefinition } from "../types";

export const GENERAL_FEEDBACK_ICONS: IconDefinition[] = [
  {
    name: "alert-triangle",
    label: "Alert Triangle",
    category: "general",
    tags: ["warning", "danger", "caution", "exclamation", "issue"],
    aliases: ["warning", "caution"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M12 9v4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M12 17h.01", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M21.73 18l-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3zM12 8.5a1 1 0 0 1 1 1v4a1 1 0 1 1-2 0v-4a1 1 0 0 1 1-1zm0 7.4a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2z", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M12 9v4M12 17h.01", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3", fill: "#f59e0b", opacity: 0.15, stroke: "#f59e0b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M12 9v4M12 17h.01", fill: "none", stroke: "#d97706", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        {
          tag: "defs",
          attrs: {},
          children: [
            {
              tag: "linearGradient",
              attrs: { id: "cg-alert-triangle", x1: "0%", y1: "0%", x2: "100%", y2: "100%" },
              children: [
                { tag: "stop", attrs: { offset: "0%", stopColor: "#fbbf24" } },
                { tag: "stop", attrs: { offset: "100%", stopColor: "#f97316" } },
              ],
            },
          ],
        },
        { tag: "path", attrs: { d: "M21.73 18l-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3zM12 8.5a1 1 0 0 1 1 1v4a1 1 0 1 1-2 0v-4a1 1 0 0 1 1-1zm0 7.4a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2z", fill: "url(#cg-alert-triangle)", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M12 9v4M12 17h.01", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "info",
    label: "Info",
    category: "general",
    tags: ["details", "help", "information", "about", "hint"],
    aliases: ["information", "help"],
    variants: {
      outline: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 10, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M12 16v-4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M12 8h.01", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 4.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zm0 4.1a1 1 0 0 1 1 1v4a1 1 0 1 1-2 0v-4a1 1 0 0 1 1-1z", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      duotone: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 10, fill: "currentColor", opacity: 0.2 } },
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 10, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M12 16v-4M12 8h.01", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 10, fill: "#3b82f6", opacity: 0.15, stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M12 16v-4M12 8h.01", fill: "none", stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        {
          tag: "defs",
          attrs: {},
          children: [
            {
              tag: "linearGradient",
              attrs: { id: "cg-info", x1: "0%", y1: "0%", x2: "100%", y2: "100%" },
              children: [
                { tag: "stop", attrs: { offset: "0%", stopColor: "#3b82f6" } },
                { tag: "stop", attrs: { offset: "100%", stopColor: "#6366f1" } },
              ],
            },
          ],
        },
        { tag: "path", attrs: { d: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 4.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zm0 4.1a1 1 0 0 1 1 1v4a1 1 0 1 1-2 0v-4a1 1 0 0 1 1-1z", fill: "url(#cg-info)", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      rounded: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 10, fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M12 16v-4M12 8h.01", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
];
