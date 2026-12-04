import type { IconDefinition } from "../types";

export const DEV_GIT_ICONS: IconDefinition[] = [
  {
    name: "git-branch",
    label: "Git Branch",
    category: "development",
    tags: ["version-control", "fork", "merge", "git", "tree"],
    aliases: ["branch", "fork"],
    variants: {
      outline: [
        { tag: "line", attrs: { x1: 6, x2: 6, y1: 3, y2: 15, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 18, cy: 6, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 6, cy: 18, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M18 9a9 9 0 0 1-9 9", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "line", attrs: { x1: 6, x2: 6, y1: 3, y2: 15, stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M18 9a9 9 0 0 1-9 9", fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 18, cy: 6, r: 3.5, fill: "currentColor" } },
        { tag: "circle", attrs: { cx: 6, cy: 18, r: 3.5, fill: "currentColor" } },
      ],
      duotone: [
        { tag: "circle", attrs: { cx: 18, cy: 6, r: 3, fill: "currentColor", opacity: 0.2 } },
        { tag: "circle", attrs: { cx: 6, cy: 18, r: 3, fill: "currentColor", opacity: 0.2 } },
        { tag: "line", attrs: { x1: 6, x2: 6, y1: 3, y2: 15, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 18, cy: 6, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 6, cy: 18, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M18 9a9 9 0 0 1-9 9", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "line", attrs: { x1: 6, x2: 6, y1: 3, y2: 15, stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M18 9a9 9 0 0 1-9 9", fill: "none", stroke: "#8b5cf6", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 18, cy: 6, r: 3, fill: "none", stroke: "#8b5cf6", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 6, cy: 18, r: 3, fill: "none", stroke: "#10b981", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "line", attrs: { x1: 6, x2: 6, y1: 3, y2: 15, stroke: "url(#icon-grad)", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M18 9a9 9 0 0 1-9 9", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 18, cy: 6, r: 3.5, fill: "url(#icon-grad)" } },
        { tag: "circle", attrs: { cx: 6, cy: 18, r: 3.5, fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "line", attrs: { x1: 6, x2: 6, y1: 3, y2: 15, stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 18, cy: 6, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 6, cy: 18, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M18 9a9 9 0 0 1-9 9", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "git-commit",
    label: "Git Commit",
    category: "development",
    tags: ["version-control", "hash", "snapshot", "git", "timeline"],
    aliases: ["commit", "snapshot"],
    variants: {
      outline: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 3, x2: 9, y1: 12, y2: 12, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 15, x2: 21, y1: 12, y2: 12, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "line", attrs: { x1: 3, x2: 9, y1: 12, y2: 12, stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 15, x2: 21, y1: 12, y2: 12, stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 4, fill: "currentColor" } },
      ],
      duotone: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 3, fill: "currentColor", opacity: 0.2 } },
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 3, x2: 9, y1: 12, y2: 12, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 15, x2: 21, y1: 12, y2: 12, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "line", attrs: { x1: 3, x2: 9, y1: 12, y2: 12, stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 15, x2: 21, y1: 12, y2: 12, stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 3, fill: "none", stroke: "#f97316", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "line", attrs: { x1: 3, x2: 9, y1: 12, y2: 12, stroke: "url(#icon-grad)", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 15, x2: 21, y1: 12, y2: 12, stroke: "url(#icon-grad)", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 4, fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 3, x2: 9, y1: 12, y2: 12, stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 15, x2: 21, y1: 12, y2: 12, stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
];
