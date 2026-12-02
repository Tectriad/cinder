import type { IconDefinition } from "../types";

export const COLLABORATION_ICONS: IconDefinition[] = [
  {
    name: "shared-inbox",
    label: "Shared Inbox",
    category: "communication",
    tags: ["helpdesk", "support-queue", "triage", "team-inbox", "collaboration"],
    aliases: ["team-inbox", "support-inbox"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M22 12h-6l-2 3h-4l-2-3H2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 9.5, cy: 8.5, r: 1, fill: "currentColor" } },
        { tag: "circle", attrs: { cx: 14.5, cy: 8.5, r: 1, fill: "currentColor" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M7.24 4h9.52a2 2 0 0 1 1.79 1.11L21.5 11H16l-2 3h-4l-2-3H2.5l2.95-5.89A2 2 0 0 1 7.24 4z", fill: "currentColor", opacity: 0.3 } },
        { tag: "path", attrs: { d: "M2 12h6l2 3h4l2-3h6v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z", fill: "currentColor" } },
        { tag: "circle", attrs: { cx: 9.5, cy: 8.5, r: 1.35, fill: "currentColor" } },
        { tag: "circle", attrs: { cx: 14.5, cy: 8.5, r: 1.35, fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M22 12h-6l-2 3h-4l-2-3H2M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 9.5, cy: 8.5, r: 1.1, fill: "currentColor" } },
        { tag: "circle", attrs: { cx: 14.5, cy: 8.5, r: 1.1, fill: "currentColor" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M22 12h-6l-2 3h-4l-2-3H2M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z", fill: "none", stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 9.5, cy: 8.5, r: 1.25, fill: "#10b981" } },
        { tag: "circle", attrs: { cx: 14.5, cy: 8.5, r: 1.25, fill: "#8b5cf6" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M2 12h6l2 3h4l2-3h6v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z", fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M5.45 5.11 2 12M22 12l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 9.5, cy: 8.5, r: 1.35, fill: "url(#icon-grad)" } },
        { tag: "circle", attrs: { cx: 14.5, cy: 8.5, r: 1.35, fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M22 12h-6l-2 3h-4l-2-3H2M5.45 5.11 2 12v5a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3v-5l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 9.5, cy: 8.5, r: 1.1, fill: "currentColor" } },
        { tag: "circle", attrs: { cx: 14.5, cy: 8.5, r: 1.1, fill: "currentColor" } },
      ],
    },
  },
  {
    name: "conversation-assignment",
    label: "Conversation Assignment",
    category: "communication",
    tags: ["assign", "routing", "agent", "ticket", "chat", "collaboration"],
    aliases: ["assign-chat", "ticket-assign"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M12 4H5a2 2 0 0 0-2 2v11l3-3h5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 17, cy: 8, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M12 20v-1.5A3.5 3.5 0 0 1 15.5 15h3a3.5 3.5 0 0 1 3.5 3.5V20", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M5 4h7a1 1 0 0 1 1 1v4a2 2 0 0 1-2 2H6l-3 3V6a2 2 0 0 1 2-2z", fill: "currentColor" } },
        { tag: "circle", attrs: { cx: 17, cy: 8, r: 3.25, fill: "currentColor" } },
        { tag: "path", attrs: { d: "M12 18.5A3.5 3.5 0 0 1 15.5 15h3a3.5 3.5 0 0 1 3.5 3.5V20H12v-1.5z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M5 4h7v10H6l-3 3V6a2 2 0 0 1 2-2z", fill: "currentColor", opacity: 0.2 } },
        { tag: "circle", attrs: { cx: 17, cy: 8, r: 3, fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M12 4H5a2 2 0 0 0-2 2v11l3-3h5M12 20v-1.5A3.5 3.5 0 0 1 15.5 15h3a3.5 3.5 0 0 1 3.5 3.5V20", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 17, cy: 8, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M12 4H5a2 2 0 0 0-2 2v11l3-3h5", fill: "none", stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 17, cy: 8, r: 3, fill: "none", stroke: "#10b981", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M12 20v-1.5A3.5 3.5 0 0 1 15.5 15h3a3.5 3.5 0 0 1 3.5 3.5V20", fill: "none", stroke: "#10b981", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M5 4h7a1 1 0 0 1 1 1v4a2 2 0 0 1-2 2H6l-3 3V6a2 2 0 0 1 2-2z", fill: "url(#icon-grad)" } },
        { tag: "circle", attrs: { cx: 17, cy: 8, r: 3.25, fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M12 18.5A3.5 3.5 0 0 1 15.5 15h3a3.5 3.5 0 0 1 3.5 3.5V20H12v-1.5z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M12 4H6a3 3 0 0 0-3 3v10l3-3h5M12 20v-1.5A3.5 3.5 0 0 1 15.5 15h3a3.5 3.5 0 0 1 3.5 3.5V20", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 17, cy: 8, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
      ],
    },
  },
  {
    name: "meeting-transcription",
    label: "Meeting Transcription",
    category: "communication",
    tags: ["transcript", "captions", "speech-to-text", "notes", "ai", "meeting"],
    aliases: ["speech-transcript", "live-captions"],
    variants: {
      outline: [
        { tag: "rect", attrs: { x: 3.5, y: 3, width: 5, height: 8, rx: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M2 9.5a4 4 0 0 0 8 0M6 13.5V18M4 18h4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 12, y: 4, width: 9, height: 16, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M15 9h3M15 12.5h3M15 16h2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "rect", attrs: { x: 3.5, y: 3, width: 5, height: 8, rx: 2.5, fill: "currentColor" } },
        { tag: "path", attrs: { d: "M2 9.5a4 4 0 0 0 8 0M6 13.5V18M4 18h4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 4h5a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm1 4a1 1 0 1 0 0 2h3a1 1 0 1 0 0-2h-3zm0 3.5a1 1 0 1 0 0 2h3a1 1 0 1 0 0-2h-3zm0 3.5a1 1 0 1 0 0 2h2a1 1 0 1 0 0-2h-2z", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 3.5, y: 3, width: 5, height: 8, rx: 2.5, fill: "currentColor", opacity: 0.2 } },
        { tag: "rect", attrs: { x: 12, y: 4, width: 9, height: 16, rx: 2, fill: "currentColor", opacity: 0.2 } },
        { tag: "rect", attrs: { x: 3.5, y: 3, width: 5, height: 8, rx: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M2 9.5a4 4 0 0 0 8 0M6 13.5V18M4 18h4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 12, y: 4, width: 9, height: 16, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M15 9h3M15 12.5h3M15 16h2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      multicolor: [
        { tag: "rect", attrs: { x: 3.5, y: 3, width: 5, height: 8, rx: 2.5, fill: "#3b82f6", opacity: 0.2, stroke: "#3b82f6", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M2 9.5a4 4 0 0 0 8 0M6 13.5V18M4 18h4", fill: "none", stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 12, y: 4, width: 9, height: 16, rx: 2, fill: "none", stroke: "#64748b", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M15 9h3M15 12.5h3M15 16h2", fill: "none", stroke: "#10b981", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "rect", attrs: { x: 3.5, y: 3, width: 5, height: 8, rx: 2.5, fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M2 9.5a4 4 0 0 0 8 0M6 13.5V18M4 18h4", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 4h5a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm1 4a1 1 0 1 0 0 2h3a1 1 0 1 0 0-2h-3zm0 3.5a1 1 0 1 0 0 2h3a1 1 0 1 0 0-2h-3zm0 3.5a1 1 0 1 0 0 2h2a1 1 0 1 0 0-2h-2z", fill: "url(#icon-grad)", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      rounded: [
        { tag: "rect", attrs: { x: 3.5, y: 3, width: 5, height: 8, rx: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "path", attrs: { d: "M2 9.5a4 4 0 0 0 8 0M6 13.5V18M4 18h4", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 12, y: 4, width: 9, height: 16, rx: 3, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "path", attrs: { d: "M15 9h3M15 12.5h3M15 16h2", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round" } },
      ],
    },
  },
  {
    name: "collaborative-cursor",
    label: "Collaborative Cursor",
    category: "communication",
    tags: ["multiplayer", "presence", "live-cursor", "figma", "realtime", "collaboration"],
    aliases: ["multiplayer-cursor", "live-pointer"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M4.04 4.69a.5.5 0 0 1 .65-.65l11 4.5a.5.5 0 0 1-.06.95l-4.1 1.06a1.5 1.5 0 0 0-1.08 1.08l-1.06 4.1a.5.5 0 0 1-.95.06z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m14 14 2.8 6.5 1.2-2.7 2.7-1.2z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M4.04 4.69a.5.5 0 0 1 .65-.65l11 4.5a.5.5 0 0 1-.06.95l-4.1 1.06a1.5 1.5 0 0 0-1.08 1.08l-1.06 4.1a.5.5 0 0 1-.95.06z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "m14 14 2.8 6.5 1.2-2.7 2.7-1.2z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M4.04 4.69a.5.5 0 0 1 .65-.65l11 4.5a.5.5 0 0 1-.06.95l-4.1 1.06a1.5 1.5 0 0 0-1.08 1.08l-1.06 4.1a.5.5 0 0 1-.95.06z", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M4.04 4.69a.5.5 0 0 1 .65-.65l11 4.5a.5.5 0 0 1-.06.95l-4.1 1.06a1.5 1.5 0 0 0-1.08 1.08l-1.06 4.1a.5.5 0 0 1-.95.06z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m14 14 2.8 6.5 1.2-2.7 2.7-1.2z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M4.04 4.69a.5.5 0 0 1 .65-.65l11 4.5a.5.5 0 0 1-.06.95l-4.1 1.06a1.5 1.5 0 0 0-1.08 1.08l-1.06 4.1a.5.5 0 0 1-.95.06z", fill: "#3b82f6", opacity: 0.25, stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m14 14 2.8 6.5 1.2-2.7 2.7-1.2z", fill: "#ec4899", opacity: 0.25, stroke: "#ec4899", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M4.04 4.69a.5.5 0 0 1 .65-.65l11 4.5a.5.5 0 0 1-.06.95l-4.1 1.06a1.5 1.5 0 0 0-1.08 1.08l-1.06 4.1a.5.5 0 0 1-.95.06z", fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "m14 14 2.8 6.5 1.2-2.7 2.7-1.2z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M4.04 4.69a.5.5 0 0 1 .65-.65l11 4.5a.5.5 0 0 1-.06.95l-4.1 1.06a1.5 1.5 0 0 0-1.08 1.08l-1.06 4.1a.5.5 0 0 1-.95.06z", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m14 14 2.8 6.5 1.2-2.7 2.7-1.2z", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "version-conflict",
    label: "Version Conflict",
    category: "communication",
    tags: ["merge-conflict", "diff", "collision", "sync", "git", "collaboration"],
    aliases: ["merge-conflict", "sync-conflict"],
    variants: {
      outline: [
        { tag: "circle", attrs: { cx: 6, cy: 5.5, r: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 6, cy: 18.5, r: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 18, cy: 5.5, r: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M6 8v8M6 16a5 5 0 0 1 5-5h3M18 14v3M18 20.5h.01", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M6 8v8M6 16a5 5 0 0 1 5-5h3M18 14v3M18 20.5h.01", fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 6, cy: 5.5, r: 3, fill: "currentColor" } },
        { tag: "circle", attrs: { cx: 6, cy: 18.5, r: 3, fill: "currentColor" } },
        { tag: "circle", attrs: { cx: 18, cy: 5.5, r: 3, fill: "currentColor" } },
      ],
      duotone: [
        { tag: "circle", attrs: { cx: 6, cy: 5.5, r: 2.5, fill: "currentColor", opacity: 0.2 } },
        { tag: "circle", attrs: { cx: 6, cy: 18.5, r: 2.5, fill: "currentColor", opacity: 0.2 } },
        { tag: "circle", attrs: { cx: 18, cy: 5.5, r: 2.5, fill: "currentColor", opacity: 0.2 } },
        { tag: "circle", attrs: { cx: 6, cy: 5.5, r: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 6, cy: 18.5, r: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 18, cy: 5.5, r: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M6 8v8M6 16a5 5 0 0 1 5-5h3M18 14v3M18 20.5h.01", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "circle", attrs: { cx: 6, cy: 5.5, r: 2.5, fill: "none", stroke: "#3b82f6", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 6, cy: 18.5, r: 2.5, fill: "none", stroke: "#3b82f6", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 18, cy: 5.5, r: 2.5, fill: "none", stroke: "#f59e0b", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M6 8v8M6 16a5 5 0 0 1 5-5h3", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M18 14v3M18 20.5h.01", fill: "none", stroke: "#ef4444", strokeWidth: 2.5, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M6 8v8M6 16a5 5 0 0 1 5-5h3M18 14v3M18 20.5h.01", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 6, cy: 5.5, r: 3, fill: "url(#icon-grad)" } },
        { tag: "circle", attrs: { cx: 6, cy: 18.5, r: 3, fill: "url(#icon-grad)" } },
        { tag: "circle", attrs: { cx: 18, cy: 5.5, r: 3, fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "circle", attrs: { cx: 6, cy: 5.5, r: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "circle", attrs: { cx: 6, cy: 18.5, r: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "circle", attrs: { cx: 18, cy: 5.5, r: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "path", attrs: { d: "M6 8v8M6 16a5 5 0 0 1 5-5h3M18 14v3M18 20.5h.01", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "screen-annotation",
    label: "Screen Annotation",
    category: "communication",
    tags: ["markup", "annotate", "whiteboard", "draw", "review", "collaboration"],
    aliases: ["annotate-screen", "draw-screen"],
    variants: {
      outline: [
        { tag: "rect", attrs: { x: 2, y: 3, width: 20, height: 14, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M8 21h8M12 17v4M14 6.5 16.5 9l-5 5H9v-2.5zM6 14h1", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M8 21h8M12 17v4", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm10 3.5L9 11.5V14h2.5l5-5L14 6.5z", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 2, y: 3, width: 20, height: 14, rx: 2, fill: "currentColor", opacity: 0.2 } },
        { tag: "rect", attrs: { x: 2, y: 3, width: 20, height: 14, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M8 21h8M12 17v4M14 6.5 16.5 9l-5 5H9v-2.5zM6 14h1", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "rect", attrs: { x: 2, y: 3, width: 20, height: 14, rx: 2, fill: "none", stroke: "#64748b", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M8 21h8M12 17v4", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M14 6.5 16.5 9l-5 5H9v-2.5zM6 14h1", fill: "#f59e0b", opacity: 0.25, stroke: "#f59e0b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M8 21h8M12 17v4", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.25, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm10 3.5L9 11.5V14h2.5l5-5L14 6.5z", fill: "url(#icon-grad)", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      rounded: [
        { tag: "rect", attrs: { x: 2, y: 3, width: 20, height: 14, rx: 3.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "path", attrs: { d: "M8 21h8M12 17v4M14 6.5 16.5 9l-5 5H9v-2.5zM6 14h1", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
];
