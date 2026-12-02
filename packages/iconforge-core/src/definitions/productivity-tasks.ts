import type { IconDefinition } from "../types";

export const PRODUCTIVITY_TASKS_ICONS: IconDefinition[] = [
  {
    name: "check-square",
    label: "Check Square",
    category: "productivity",
    tags: ["checkbox", "todo", "complete", "verified", "task"],
    aliases: ["checkbox", "task-done"],
    variants: {
      outline: [
        { tag: "rect", attrs: { x: 3, y: 3, width: 18, height: 18, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M9 12l2 2 4-4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M5 2a3 3 0 0 0-3 3v14a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V5a3 3 0 0 0-3-3H5zm10.7 8.7l-4 4a1 1 0 0 1-1.4 0l-2-2a1 1 0 1 1 1.4-1.4l1.3 1.3 3.3-3.3a1 1 0 0 1 1.4 1.4z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 3, y: 3, width: 18, height: 18, rx: 2, fill: "currentColor", opacity: 0.22 } },
        { tag: "rect", attrs: { x: 3, y: 3, width: 18, height: 18, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M9 12l2 2 4-4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "rect", attrs: { x: 3, y: 3, width: 18, height: 18, rx: 3, fill: "#10b981" } },
        { tag: "path", attrs: { d: "M9 12l2 2 4-4", fill: "none", stroke: "#ffffff", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M5 2a3 3 0 0 0-3 3v14a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V5a3 3 0 0 0-3-3H5zm10.7 8.7l-4 4a1 1 0 0 1-1.4 0l-2-2a1 1 0 1 1 1.4-1.4l1.3 1.3 3.3-3.3a1 1 0 0 1 1.4 1.4z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "rect", attrs: { x: 3, y: 3, width: 18, height: 18, rx: 5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M9 12l2 2 4-4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "list-todo",
    label: "Todo Checklist",
    category: "productivity",
    tags: ["checklist", "tasks", "agenda", "backlog", "sprint"],
    aliases: ["checklist", "backlog"],
    variants: {
      outline: [
        { tag: "rect", attrs: { x: 3, y: 5, width: 6, height: 6, rx: 1, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M3 17l2 2 4-4M13 6h8M13 12h8M13 18h8", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "rect", attrs: { x: 2.5, y: 4.5, width: 7, height: 7, rx: 1.5, fill: "currentColor" } },
        { tag: "path", attrs: { d: "M3 17l2 2 4-4M13 6h8M13 12h8M13 18h8", fill: "none", stroke: "currentColor", strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 3, y: 5, width: 6, height: 6, rx: 1, fill: "currentColor", opacity: 0.25 } },
        { tag: "rect", attrs: { x: 3, y: 5, width: 6, height: 6, rx: 1, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M3 17l2 2 4-4M13 6h8M13 12h8M13 18h8", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "rect", attrs: { x: 3, y: 5, width: 6, height: 6, rx: 1.5, fill: "#3b82f6" } },
        { tag: "path", attrs: { d: "M3 17l2 2 4-4", fill: "none", stroke: "#10b981", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M13 6h8M13 12h8M13 18h8", fill: "none", stroke: "#64748b", strokeWidth: 2.2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "rect", attrs: { x: 2.5, y: 4.5, width: 7, height: 7, rx: 1.5, fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M3 17l2 2 4-4M13 6h8M13 12h8M13 18h8", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      rounded: [
        { tag: "rect", attrs: { x: 3, y: 5, width: 6, height: 6, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M3 17l2 2 4-4M13 6h7.5M13 12h7.5M13 18h7.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "tag",
    label: "Label Tag",
    category: "productivity",
    tags: ["badge", "label", "category", "price", "metadata"],
    aliases: ["label", "badge-tag"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l8.7 8.7a2.43 2.43 0 0 0 3.42 0l6.58-6.58a2.43 2.43 0 0 0 0-3.42l-8.7-8.7z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 7.5, cy: 7.5, r: 1, fill: "currentColor" } },
      ],
      filled: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l8.7 8.7a2.43 2.43 0 0 0 3.42 0l6.58-6.58a2.43 2.43 0 0 0 0-3.42l-8.7-8.7zM7.5 6a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l8.7 8.7a2.43 2.43 0 0 0 3.42 0l6.58-6.58a2.43 2.43 0 0 0 0-3.42l-8.7-8.7z", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l8.7 8.7a2.43 2.43 0 0 0 3.42 0l6.58-6.58a2.43 2.43 0 0 0 0-3.42l-8.7-8.7z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 7.5, cy: 7.5, r: 1, fill: "currentColor" } },
      ],
      multicolor: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l8.7 8.7a2.43 2.43 0 0 0 3.42 0l6.58-6.58a2.43 2.43 0 0 0 0-3.42l-8.7-8.7zM7.5 6a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z", fill: "#3b82f6" } },
      ],
      gradient: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l8.7 8.7a2.43 2.43 0 0 0 3.42 0l6.58-6.58a2.43 2.43 0 0 0 0-3.42l-8.7-8.7zM7.5 6a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M12.6 2.8A2 2 0 0 0 11.2 2H5a3 3 0 0 0-3 3v6.2a2 2 0 0 0 .6 1.4l8.6 8.6a2.4 2.4 0 0 0 3.4 0l6.2-6.2a2.4 2.4 0 0 0 0-3.4L12.6 2.8z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 7.5, cy: 7.5, r: 1, fill: "currentColor" } },
      ],
    },
  },
  {
    name: "pin",
    label: "Push Pin",
    category: "productivity",
    tags: ["tack", "sticky", "featured", "anchor", "keep"],
    aliases: ["pushpin", "anchor"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M12 17v5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1v3.76z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M8 2a2 2 0 0 0 0 4 1 1 0 0 1 1 1v3.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h5v5a1 1 0 1 0 2 0v-5h5a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1v3.76z", fill: "currentColor", opacity: 0.22 } },
        { tag: "path", attrs: { d: "M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1v3.76z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "line", attrs: { x1: 12, y1: 16, x2: 12, y2: 22, stroke: "#64748b", strokeWidth: 2.2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1v3.76z", fill: "#ef4444" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M8 2a2 2 0 0 0 0 4 1 1 0 0 1 1 1v3.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h5v5a1 1 0 1 0 2 0v-5h5a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M12 17v4.5M9 10.8a2 2 0 0 1-1.1 1.8l-1.8.9A2 2 0 0 0 5 15.2V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.8a2 2 0 0 0-1.1-1.8l-1.8-.9A2 2 0 0 1 15 10.8V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1v3.8z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "flag",
    label: "Flag Priority",
    category: "productivity",
    tags: ["report", "milestone", "priority", "marker", "goal"],
    aliases: ["milestone", "priority"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 4, y1: 22, x2: 4, y2: 15, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M4 2a1 1 0 0 0-1 1v19a1 1 0 1 0 2 0v-6.5c.8-.3 1.7-.5 3-.5 2.5 0 4.5 2 8 2 1.6 0 3-.5 3.6-.8a1 1 0 0 0 .4-.8V3a1 1 0 0 0-1.4-.9c-.6.3-1.6.9-2.6.9-2.5 0-4.5-2-8-2-1.9 0-3.3.6-4 .9V3a1 1 0 0 0-1-1z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z", fill: "currentColor", opacity: 0.25 } },
        { tag: "path", attrs: { d: "M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 4, y1: 22, x2: 4, y2: 15, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z", fill: "#f59e0b" } },
        { tag: "line", attrs: { x1: 4, y1: 3, x2: 4, y2: 22, stroke: "#475569", strokeWidth: 2.2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M4 2a1 1 0 0 0-1 1v19a1 1 0 1 0 2 0v-6.5c.8-.3 1.7-.5 3-.5 2.5 0 4.5 2 8 2 1.6 0 3-.5 3.6-.8a1 1 0 0 0 .4-.8V3a1 1 0 0 0-1.4-.9c-.6.3-1.6.9-2.6.9-2.5 0-4.5-2-8-2-1.9 0-3.3.6-4 .9V3a1 1 0 0 0-1-1z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M4 14.5s1-.8 4-.8 5 1.8 8 1.8 4-1 4-1V4s-1 1-4 1-5-2-8-2-4 1-4 1z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 4, y1: 21.5, x2: 4, y2: 14.5, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
    },
  },
];
