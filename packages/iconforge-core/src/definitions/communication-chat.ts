import type { IconDefinition } from "../types";

export const COMMUNICATION_CHAT_ICONS: IconDefinition[] = [
  {
    name: "message-square",
    label: "Message Square",
    category: "communication",
    tags: ["chat", "comment", "feedback", "bubble", "sms"],
    aliases: ["chat", "comment"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M4 2a3 3 0 0 0-3 3v16a1 1 0 0 0 1.7.7L7.4 18H19a3 3 0 0 0 3-3V5a3 3 0 0 0-3-3H4z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", fill: "currentColor", opacity: 0.22 } },
        { tag: "path", attrs: { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", fill: "#eff6ff", stroke: "#3b82f6", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 8, y1: 9, x2: 16, y2: 9, stroke: "#1d4ed8", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "line", attrs: { x1: 8, y1: 13, x2: 13, y2: 13, stroke: "#60a5fa", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M4 2a3 3 0 0 0-3 3v16a1 1 0 0 0 1.7.7L7.4 18H19a3 3 0 0 0 3-3V5a3 3 0 0 0-3-3H4z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M21 14a3 3 0 0 1-3 3H7.5L3 21V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "message-circle",
    label: "Message Circle",
    category: "communication",
    tags: ["chat", "reply", "conversation", "bubble", "talk"],
    aliases: ["conversation", "talk"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M12 2a10 10 0 0 0-8.6 15.1L2 21.3a.8.8 0 0 0 1 1l4.2-1.4A10 10 0 1 0 12 2z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22z", fill: "currentColor", opacity: 0.22 } },
        { tag: "path", attrs: { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M12 2a10 10 0 0 0-8.6 15.1L2 21.3a.8.8 0 0 0 1 1l4.2-1.4A10 10 0 1 0 12 2z", fill: "#3b82f6" } },
        { tag: "circle", attrs: { cx: 8.5, cy: 12, r: 1, fill: "#ffffff" } },
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 1, fill: "#ffffff" } },
        { tag: "circle", attrs: { cx: 15.5, cy: 12, r: 1, fill: "#ffffff" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M12 2a10 10 0 0 0-8.6 15.1L2 21.3a.8.8 0 0 0 1 1l4.2-1.4A10 10 0 1 0 12 2z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M8.2 19.6a8.8 8.8 0 1 0-4-3.8L2.5 21.5z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "send",
    label: "Send Paper Plane",
    category: "communication",
    tags: ["submit", "deliver", "message", "plane", "dispatch"],
    aliases: ["paper-plane", "dispatch"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M14.54 21.69a.5.5 0 0 0 .93-.03l6.5-19a.5.5 0 0 0-.63-.63l-19 6.5a.5.5 0 0 0-.03.93l7.93 3.18a2 2 0 0 1 1.11 1.11l3.19 7.94z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M21.85 2.15L10.91 13.09", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M21.9 2.1a1 1 0 0 0-1-.2L2.4 8.3a1 1 0 0 0-.1 1.85l7.2 3.1L20 3.7l-9.55 10.55 3.1 7.2a1 1 0 0 0 1.85-.1L21.9 3a1 1 0 0 0 0-.9z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M14.54 21.69a.5.5 0 0 0 .93-.03l6.5-19a.5.5 0 0 0-.63-.63l-19 6.5a.5.5 0 0 0-.03.93l7.93 3.18a2 2 0 0 1 1.11 1.11l3.19 7.94z", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M14.54 21.69a.5.5 0 0 0 .93-.03l6.5-19a.5.5 0 0 0-.63-.63l-19 6.5a.5.5 0 0 0-.03.93l7.93 3.18a2 2 0 0 1 1.11 1.11l3.19 7.94z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M21.85 2.15L10.91 13.09", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      multicolor: [
        { tag: "polygon", attrs: { points: "22 2 15 22 11 13 2 9 22 2", fill: "#3b82f6" } },
        { tag: "polygon", attrs: { points: "22 2 15 22 11 13 22 2", fill: "#1d4ed8" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M21.9 2.1a1 1 0 0 0-1-.2L2.4 8.3a1 1 0 0 0-.1 1.85l7.2 3.1L20 3.7l-9.55 10.55 3.1 7.2a1 1 0 0 0 1.85-.1L21.9 3a1 1 0 0 0 0-.9z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M14.4 20.9a.7.7 0 0 0 1.3-.04l5.9-17.5a.7.7 0 0 0-.88-.88L3.22 8.38a.7.7 0 0 0-.04 1.3l7.5 3a2 2 0 0 1 1.12 1.12l2.6 7.1zM21.3 2.7L11.2 12.8", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "inbox",
    label: "Inbox Tray",
    category: "communication",
    tags: ["mail", "messages", "tray", "received", "incoming"],
    aliases: ["tray", "incoming"],
    variants: {
      outline: [
        { tag: "polyline", attrs: { points: "22 12 16 12 14 15 10 15 8 12 2 12", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M7.24 3a3 3 0 0 0-2.68 1.66l-3.45 6.89A2 2 0 0 0 1 12v6a3 3 0 0 0 3 3h16a3 3 0 0 0 3-3v-6a2 2 0 0 0-.11-.45l-3.45-6.89A3 3 0 0 0 16.76 3H7.24zm-3.62 8l2.72-5.44A1 1 0 0 1 7.24 5h9.52a1 1 0 0 1 .9.56L20.38 11H16a1 1 0 0 0-.83.45L13.46 14h-2.92l-1.71-2.55A1 1 0 0 0 8 11H3.62z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M2 12h6l2 3h4l2-3h6v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z", fill: "currentColor", opacity: 0.25 } },
        { tag: "polyline", attrs: { points: "22 12 16 12 14 15 10 15 8 12 2 12", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z", fill: "#eff6ff", stroke: "#3b82f6", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M2 12h6l2 3h4l2-3h6v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z", fill: "#3b82f6" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M7.24 3a3 3 0 0 0-2.68 1.66l-3.45 6.89A2 2 0 0 0 1 12v6a3 3 0 0 0 3 3h16a3 3 0 0 0 3-3v-6a2 2 0 0 0-.11-.45l-3.45-6.89A3 3 0 0 0 16.76 3H7.24zm-3.62 8l2.72-5.44A1 1 0 0 1 7.24 5h9.52a1 1 0 0 1 .9.56L20.38 11H16a1 1 0 0 0-.83.45L13.46 14h-2.92l-1.71-2.55A1 1 0 0 0 8 11H3.62z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "polyline", attrs: { points: "22 12.5 16 12.5 14 15.5 10 15.5 8 12.5 2 12.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M5 5.5L2 12v5a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3v-5l-3-6.5A2.5 2.5 0 0 0 16.7 4H7.3A2.5 2.5 0 0 0 5 5.5z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
      ],
    },
  },
];
