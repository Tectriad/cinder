import type { IconDefinition } from "../types";

export const PRODUCTIVITY_TIME_ICONS: IconDefinition[] = [
  {
    name: "calendar",
    label: "Calendar",
    category: "productivity",
    tags: ["date", "schedule", "event", "month", "day"],
    aliases: ["date", "schedule"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M8 2v4M16 2v4M3 10h18", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "rect", attrs: { x: 3, y: 4, width: 18, height: 18, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M8 1a1 1 0 0 1 1 1v1h6V2a1 1 0 1 1 2 0v1h2a3 3 0 0 1 3 3v3H2V6a3 3 0 0 1 3-3h2V2a1 1 0 0 1 1-1zM2 11h20v8a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-8z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4H3V6z", fill: "currentColor", opacity: 0.25 } },
        { tag: "path", attrs: { d: "M8 2v4M16 2v4M3 10h18", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "rect", attrs: { x: 3, y: 4, width: 18, height: 18, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
      multicolor: [
        { tag: "rect", attrs: { x: 3, y: 4, width: 18, height: 18, rx: 2, fill: "#ffffff", stroke: "#cbd5e1", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4H3V6z", fill: "#3b82f6" } },
        { tag: "path", attrs: { d: "M8 2v4M16 2v4", fill: "none", stroke: "#1d4ed8", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M8 1a1 1 0 0 1 1 1v1h6V2a1 1 0 1 1 2 0v1h2a3 3 0 0 1 3 3v3H2V6a3 3 0 0 1 3-3h2V2a1 1 0 0 1 1-1zM2 11h20v8a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-8z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M8 2.5V6M16 2.5V6M3 10h18", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "rect", attrs: { x: 3, y: 4, width: 18, height: 18, rx: 4, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
    },
  },
  {
    name: "calendar-check",
    label: "Calendar Event Check",
    category: "productivity",
    tags: ["confirmed", "appointment", "rsvp", "scheduled", "done"],
    aliases: ["appointment", "rsvp"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M8 2v4M16 2v4M3 10h18", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "rect", attrs: { x: 3, y: 4, width: 18, height: 18, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M9 16l2 2 4-4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M8 1a1 1 0 0 1 1 1v1h6V2a1 1 0 1 1 2 0v1h2a3 3 0 0 1 3 3v3H2V6a3 3 0 0 1 3-3h2V2a1 1 0 0 1 1-1zM2 11h20v8a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-8zm13.7 3.7a1 1 0 0 0-1.4-1.4L11 16.6l-1.3-1.3a1 1 0 0 0-1.4 1.4l2 2a1 1 0 0 0 1.4 0l4-4z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4H3V6z", fill: "currentColor", opacity: 0.25 } },
        { tag: "path", attrs: { d: "M8 2v4M16 2v4M3 10h18", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "rect", attrs: { x: 3, y: 4, width: 18, height: 18, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M9 16l2 2 4-4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "rect", attrs: { x: 3, y: 4, width: 18, height: 18, rx: 2, fill: "#ffffff", stroke: "#cbd5e1", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4H3V6z", fill: "#3b82f6" } },
        { tag: "path", attrs: { d: "M9 16l2 2 4-4", fill: "none", stroke: "#10b981", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M8 1a1 1 0 0 1 1 1v1h6V2a1 1 0 1 1 2 0v1h2a3 3 0 0 1 3 3v3H2V6a3 3 0 0 1 3-3h2V2a1 1 0 0 1 1-1zM2 11h20v8a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-8zm13.7 3.7a1 1 0 0 0-1.4-1.4L11 16.6l-1.3-1.3a1 1 0 0 0-1.4 1.4l2 2a1 1 0 0 0 1.4 0l4-4z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M8 2.5V6M16 2.5V6M3 10h18", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "rect", attrs: { x: 3, y: 4, width: 18, height: 18, rx: 4, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M9 16l2 2 4-4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "clock",
    label: "Clock Time",
    category: "productivity",
    tags: ["time", "watch", "hours", "duration", "history"],
    aliases: ["time", "watch"],
    variants: {
      outline: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 10, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "polyline", attrs: { points: "12 6 12 12 16 14", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 4a1 1 0 1 0-2 0v6a1 1 0 0 0 .55.89l4 2a1 1 0 1 0 .9-1.78L13 11.38V6z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 10, fill: "currentColor", opacity: 0.2 } },
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 10, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "polyline", attrs: { points: "12 6 12 12 16 14", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 10, fill: "#eff6ff", stroke: "#3b82f6", strokeWidth: 2 } },
        { tag: "polyline", attrs: { points: "12 6 12 12 16 14", fill: "none", stroke: "#1d4ed8", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 4a1 1 0 1 0-2 0v6a1 1 0 0 0 .55.89l4 2a1 1 0 1 0 .9-1.78L13 11.38V6z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 9.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "polyline", attrs: { points: "12 6.5 12 12 15.5 13.8", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "timer",
    label: "Stopwatch Timer",
    category: "productivity",
    tags: ["stopwatch", "countdown", "interval", "speed", "duration"],
    aliases: ["stopwatch", "countdown"],
    variants: {
      outline: [
        { tag: "line", attrs: { x1: 10, y1: 2, x2: 14, y2: 2, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 12, y1: 14, x2: 15, y2: 11, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 14, r: 8, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
      filled: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M10 1a1 1 0 1 0 0 2h4a1 1 0 1 0 0-2h-4zm2 4a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm3.7 6.7a1 1 0 0 0-1.4-1.4l-3 3a1 1 0 0 0 1.4 1.4l3-3z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "circle", attrs: { cx: 12, cy: 14, r: 8, fill: "currentColor", opacity: 0.2 } },
        { tag: "line", attrs: { x1: 10, y1: 2, x2: 14, y2: 2, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 12, y1: 14, x2: 15, y2: 11, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 14, r: 8, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
      multicolor: [
        { tag: "line", attrs: { x1: 10, y1: 2, x2: 14, y2: 2, stroke: "#64748b", strokeWidth: 2.2, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 14, r: 8, fill: "#eff6ff", stroke: "#3b82f6", strokeWidth: 2 } },
        { tag: "line", attrs: { x1: 12, y1: 14, x2: 15, y2: 11, stroke: "#ef4444", strokeWidth: 2.2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M10 1a1 1 0 1 0 0 2h4a1 1 0 1 0 0-2h-4zm2 4a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm3.7 6.7a1 1 0 0 0-1.4-1.4l-3 3a1 1 0 0 0 1.4 1.4l3-3z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "line", attrs: { x1: 10, y1: 2.5, x2: 14, y2: 2.5, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 12, y1: 14, x2: 14.8, y2: 11.2, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 14, r: 7.8, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
    },
  },
  {
    name: "alarm-clock",
    label: "Alarm Clock",
    category: "productivity",
    tags: ["reminder", "wake", "deadline", "alert", "ring"],
    aliases: ["reminder-clock", "deadline"],
    variants: {
      outline: [
        { tag: "circle", attrs: { cx: 12, cy: 13, r: 8, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M12 9v4l2 2M5 3L2 6M22 6l-3-3M6.38 18.7L4 21M17.64 18.67L20 21", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M5 3L2 6M22 6l-3-3M6.38 18.7L4 21M17.64 18.67L20 21", fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round" } },
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M12 4a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm1 5a1 1 0 1 0-2 0v4a1 1 0 0 0 .29.71l2 2a1 1 0 0 0 1.42-1.42L13 12.59V9z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "circle", attrs: { cx: 12, cy: 13, r: 8, fill: "currentColor", opacity: 0.2 } },
        { tag: "circle", attrs: { cx: 12, cy: 13, r: 8, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M12 9v4l2 2M5 3L2 6M22 6l-3-3M6.38 18.7L4 21M17.64 18.67L20 21", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M5 3L2 6M22 6l-3-3M6.38 18.7L4 21M17.64 18.67L20 21", fill: "none", stroke: "#f59e0b", strokeWidth: 2.2, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 13, r: 8, fill: "#eff6ff", stroke: "#3b82f6", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M12 9v4l2 2", fill: "none", stroke: "#1d4ed8", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M5 3L2 6M22 6l-3-3M6.38 18.7L4 21M17.64 18.67L20 21", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.2, strokeLinecap: "round" } },
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M12 4a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm1 5a1 1 0 1 0-2 0v4a1 1 0 0 0 .29.71l2 2a1 1 0 0 0 1.42-1.42L13 12.59V9z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "circle", attrs: { cx: 12, cy: 13, r: 7.8, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M12 9v4l2 2M5 3.5L2.5 6M21.5 6L19 3.5M6.5 19L4.5 21M17.5 19l2 2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
    },
  },
];
