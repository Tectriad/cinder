import type { IconDefinition } from "../types";

export const SOCIAL_ICONS: IconDefinition[] = [
  {
    name: "at-sign",
    label: "At Mention",
    category: "social",
    tags: ["mention", "email", "handle", "username", "tag"],
    aliases: ["mention", "handle"],
    variants: {
      outline: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 4, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 4, fill: "none", stroke: "currentColor", strokeWidth: 2.5 } },
        { tag: "path", attrs: { d: "M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8", fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round" } },
      ],
      duotone: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 10, fill: "currentColor", opacity: 0.14 } },
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 4, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8", fill: "none", stroke: "#3b82f6", strokeWidth: 2.2, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 4, fill: "none", stroke: "#8b5cf6", strokeWidth: 2.2 } },
      ],
      gradient: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 4, fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.3 } },
        { tag: "path", attrs: { d: "M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.3, strokeLinecap: "round" } },
      ],
      rounded: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 3.8, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M15.8 8.5V13a2.8 2.8 0 0 0 5.6 0v-1a9.5 9.5 0 1 0-3.8 7.6", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
    },
  },
  {
    name: "hash",
    label: "Hashtag",
    category: "social",
    tags: ["hashtag", "tag", "channel", "topic", "number"],
    aliases: ["hashtag", "channel"],
    variants: {
      outline: [
        { tag: "line", attrs: { x1: 4, y1: 9, x2: 20, y2: 9, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 4, y1: 15, x2: 20, y2: 15, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 10, y1: 3, x2: 8, y2: 21, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 16, y1: 3, x2: 14, y2: 21, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "line", attrs: { x1: 4, y1: 9, x2: 20, y2: 9, stroke: "currentColor", strokeWidth: 2.6, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 4, y1: 15, x2: 20, y2: 15, stroke: "currentColor", strokeWidth: 2.6, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 10, y1: 3, x2: 8, y2: 21, stroke: "currentColor", strokeWidth: 2.6, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 16, y1: 3, x2: 14, y2: 21, stroke: "currentColor", strokeWidth: 2.6, strokeLinecap: "round" } },
      ],
      duotone: [
        { tag: "polygon", attrs: { points: "9.4 9 15.4 9 14.6 15 8.6 15 9.4 9", fill: "currentColor", opacity: 0.2 } },
        { tag: "line", attrs: { x1: 4, y1: 9, x2: 20, y2: 9, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 4, y1: 15, x2: 20, y2: 15, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 10, y1: 3, x2: 8, y2: 21, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 16, y1: 3, x2: 14, y2: 21, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      multicolor: [
        { tag: "line", attrs: { x1: 4, y1: 9, x2: 20, y2: 9, stroke: "#3b82f6", strokeWidth: 2.2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 4, y1: 15, x2: 20, y2: 15, stroke: "#3b82f6", strokeWidth: 2.2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 10, y1: 3, x2: 8, y2: 21, stroke: "#8b5cf6", strokeWidth: 2.2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 16, y1: 3, x2: 14, y2: 21, stroke: "#8b5cf6", strokeWidth: 2.2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "line", attrs: { x1: 4, y1: 9, x2: 20, y2: 9, stroke: "url(#icon-grad)", strokeWidth: 2.4, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 4, y1: 15, x2: 20, y2: 15, stroke: "url(#icon-grad)", strokeWidth: 2.4, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 10, y1: 3, x2: 8, y2: 21, stroke: "url(#icon-grad)", strokeWidth: 2.4, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 16, y1: 3, x2: 14, y2: 21, stroke: "url(#icon-grad)", strokeWidth: 2.4, strokeLinecap: "round" } },
      ],
      rounded: [
        { tag: "line", attrs: { x1: 4.5, y1: 9, x2: 19.5, y2: 9, stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 4.5, y1: 15, x2: 19.5, y2: 15, stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 10, y1: 3.5, x2: 8, y2: 20.5, stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 16, y1: 3.5, x2: 14, y2: 20.5, stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round" } },
      ],
    },
  },
  {
    name: "bookmark",
    label: "Bookmark",
    category: "social",
    tags: ["save", "favorite", "read-later", "ribbon"],
    aliases: ["save", "ribbon"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M7 2a3 3 0 0 0-3 3v16a1 1 0 0 0 1.5.87L12 18.15l6.5 3.72A1 1 0 0 0 20 21V5a3 3 0 0 0-3-3H7z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z", fill: "currentColor", opacity: 0.25 } },
        { tag: "path", attrs: { d: "M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z", fill: "#f59e0b", stroke: "#d97706", strokeWidth: 2, strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M7 2a3 3 0 0 0-3 3v16a1 1 0 0 0 1.5.87L12 18.15l6.5 3.72A1 1 0 0 0 20 21V5a3 3 0 0 0-3-3H7z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M19 20.5l-6.3-3.6a1.4 1.4 0 0 0-1.4 0L5 20.5V6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v14.5z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "thumbs-up",
    label: "Thumbs Up",
    category: "social",
    tags: ["like", "approve", "upvote", "recommend", "positive"],
    aliases: ["like", "upvote"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M7 10v12", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M15 5.88L14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M1 12a3 3 0 0 1 3-3h2v13H4a3 3 0 0 1-3-3v-7zm7 10V9.3l3.14-6.29a3 3 0 0 1 4.78 2.84L15.16 9h4.67a3 3 0 0 1 2.88 3.84l-2.33 8A3 3 0 0 1 17.5 22H8z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M15 5.88L14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H7V10h-.24a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88z", fill: "currentColor", opacity: 0.22 } },
        { tag: "path", attrs: { d: "M7 10v12M15 5.88L14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "rect", attrs: { x: 2, y: 10, width: 5, height: 12, rx: 1.5, fill: "#1d4ed8" } },
        { tag: "path", attrs: { d: "M8 10h-.24a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88L14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H8V10z", fill: "#3b82f6" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M1 12a3 3 0 0 1 3-3h2v13H4a3 3 0 0 1-3-3v-7zm7 10V9.3l3.14-6.29a3 3 0 0 1 4.78 2.84L15.16 9h4.67a3 3 0 0 1 2.88 3.84l-2.33 8A3 3 0 0 1 17.5 22H8z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M7 10.5v11M15 6L14 10h5.5a2.2 2.2 0 0 1 2.1 2.8l-2.2 7.5a2.2 2.2 0 0 1-2.1 1.7H4.5A2.5 2.5 0 0 1 2 19.5v-7A2.5 2.5 0 0 1 4.5 10h2.2a2 2 0 0 0 1.8-1.1L12 2.2a3 3 0 0 1 3 3.8z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "thumbs-down",
    label: "Thumbs Down",
    category: "social",
    tags: ["dislike", "downvote", "reject", "negative", "feedback"],
    aliases: ["dislike", "downvote"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M17 14V2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M9 18.12L10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M23 12a3 3 0 0 1-3 3h-2V2h2a3 3 0 0 1 3 3v7zM16 2v12.7l-3.14 6.29a3 3 0 0 1-4.78-2.84L8.84 15H4.17a3 3 0 0 1-2.88-3.84l2.33-8A3 3 0 0 1 6.5 2H16z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M9 18.12L10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H17v12h.24a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88z", fill: "currentColor", opacity: 0.22 } },
        { tag: "path", attrs: { d: "M17 14V2M9 18.12L10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "rect", attrs: { x: 17, y: 2, width: 5, height: 12, rx: 1.5, fill: "#b91c1c" } },
        { tag: "path", attrs: { d: "M16 14h.24a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88L10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H16v12z", fill: "#ef4444" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M23 12a3 3 0 0 1-3 3h-2V2h2a3 3 0 0 1 3 3v7zM16 2v12.7l-3.14 6.29a3 3 0 0 1-4.78-2.84L8.84 15H4.17a3 3 0 0 1-2.88-3.84l2.33-8A3 3 0 0 1 6.5 2H16z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M17 13.5v-11M9 18l1-4H4.5a2.2 2.2 0 0 1-2.1-2.8l2.2-7.5A2.2 2.2 0 0 1 6.7 2h12.8A2.5 2.5 0 0 1 22 4.5v7a2.5 2.5 0 0 1-2.5 2.5h-2.2a2 2 0 0 0-1.8 1.1L12 21.8a3 3 0 0 1-3-3.8z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "share-2",
    label: "Share Network",
    category: "social",
    tags: ["network", "nodes", "forward", "social", "distribute"],
    aliases: ["network-share", "distribute"],
    variants: {
      outline: [
        { tag: "circle", attrs: { cx: 18, cy: 5, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 6, cy: 12, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 18, cy: 19, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "line", attrs: { x1: 8.59, y1: 13.51, x2: 15.42, y2: 17.49, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 15.41, y1: 6.51, x2: 8.59, y2: 10.49, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "circle", attrs: { cx: 18, cy: 5, r: 3.5, fill: "currentColor" } },
        { tag: "circle", attrs: { cx: 6, cy: 12, r: 3.5, fill: "currentColor" } },
        { tag: "circle", attrs: { cx: 18, cy: 19, r: 3.5, fill: "currentColor" } },
        { tag: "line", attrs: { x1: 8.59, y1: 13.51, x2: 15.42, y2: 17.49, stroke: "currentColor", strokeWidth: 2.2 } },
        { tag: "line", attrs: { x1: 15.41, y1: 6.51, x2: 8.59, y2: 10.49, stroke: "currentColor", strokeWidth: 2.2 } },
      ],
      duotone: [
        { tag: "circle", attrs: { cx: 18, cy: 5, r: 3, fill: "currentColor", opacity: 0.25 } },
        { tag: "circle", attrs: { cx: 6, cy: 12, r: 3, fill: "currentColor", opacity: 0.25 } },
        { tag: "circle", attrs: { cx: 18, cy: 19, r: 3, fill: "currentColor", opacity: 0.25 } },
        { tag: "circle", attrs: { cx: 18, cy: 5, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 6, cy: 12, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 18, cy: 19, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "line", attrs: { x1: 8.59, y1: 13.51, x2: 15.42, y2: 17.49, stroke: "currentColor", strokeWidth: 2 } },
        { tag: "line", attrs: { x1: 15.41, y1: 6.51, x2: 8.59, y2: 10.49, stroke: "currentColor", strokeWidth: 2 } },
      ],
      multicolor: [
        { tag: "line", attrs: { x1: 8.59, y1: 13.51, x2: 15.42, y2: 17.49, stroke: "#94a3b8", strokeWidth: 2 } },
        { tag: "line", attrs: { x1: 15.41, y1: 6.51, x2: 8.59, y2: 10.49, stroke: "#94a3b8", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 18, cy: 5, r: 3, fill: "#3b82f6" } },
        { tag: "circle", attrs: { cx: 6, cy: 12, r: 3, fill: "#8b5cf6" } },
        { tag: "circle", attrs: { cx: 18, cy: 19, r: 3, fill: "#10b981" } },
      ],
      gradient: [
        { tag: "circle", attrs: { cx: 18, cy: 5, r: 3.3, fill: "url(#icon-grad)" } },
        { tag: "circle", attrs: { cx: 6, cy: 12, r: 3.3, fill: "url(#icon-grad)" } },
        { tag: "circle", attrs: { cx: 18, cy: 19, r: 3.3, fill: "url(#icon-grad)" } },
        { tag: "line", attrs: { x1: 8.59, y1: 13.51, x2: 15.42, y2: 17.49, stroke: "url(#icon-grad)", strokeWidth: 2.2 } },
        { tag: "line", attrs: { x1: 15.41, y1: 6.51, x2: 8.59, y2: 10.49, stroke: "url(#icon-grad)", strokeWidth: 2.2 } },
      ],
      rounded: [
        { tag: "circle", attrs: { cx: 18, cy: 5.5, r: 2.8, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 6, cy: 12, r: 2.8, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 18, cy: 18.5, r: 2.8, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "line", attrs: { x1: 8.5, y1: 13.4, x2: 15.5, y2: 17.1, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 15.5, y1: 6.9, x2: 8.5, y2: 10.6, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
    },
  },
];
