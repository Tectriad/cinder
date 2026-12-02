import type { IconDefinition } from "../types";

export const FILES_ACTIONS_ICONS: IconDefinition[] = [
  {
    name: "file-plus",
    label: "New File",
    category: "files",
    tags: ["add-file", "create", "new-document", "blank"],
    aliases: ["new-file", "create-file"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 2v4a2 2 0 0 0 2 2h4M9 15h6M12 18v-6", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M6 1a3 3 0 0 0-3 3v16a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8h-5a3 3 0 0 1-3-3V1H6zm7 11a1 1 0 1 0-2 0v2H9a1 1 0 1 0 0 2h2v2a1 1 0 1 0 2 0v-2h2a1 1 0 1 0 0-2h-2v-2z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "M15 1.4V5a1 1 0 0 0 1 1h3.6L15 1.4z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7zM14 2v4a2 2 0 0 0 2 2h4M9 15h6M12 18v-6", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z", fill: "#eff6ff", stroke: "#3b82f6", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 2v4a2 2 0 0 0 2 2h4", fill: "#bfdbfe", stroke: "#3b82f6", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M9 15h6M12 18v-6", fill: "none", stroke: "#10b981", strokeWidth: 2.2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M6 1a3 3 0 0 0-3 3v16a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8h-5a3 3 0 0 1-3-3V1H6zm7 11a1 1 0 1 0-2 0v2H9a1 1 0 1 0 0 2h2v2a1 1 0 1 0 2 0v-2h2a1 1 0 1 0 0-2h-2v-2z", fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M15 1.4V5a1 1 0 0 0 1 1h3.6L15 1.4z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M15 2H7a3 3 0 0 0-3 3v14a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 2v4a2 2 0 0 0 2 2h4M9.5 15h5M12 17.5v-5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
    },
  },
  {
    name: "file-check",
    label: "Verified File",
    category: "files",
    tags: ["approved", "valid", "saved", "complete", "document"],
    aliases: ["approved-file", "valid-file"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 2v4a2 2 0 0 0 2 2h4M9 15l2 2 4-4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M6 1a3 3 0 0 0-3 3v16a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8h-5a3 3 0 0 1-3-3V1H6zm9.7 12.7l-4 4a1 1 0 0 1-1.4 0l-2-2a1 1 0 1 1 1.4-1.4l1.3 1.3 3.3-3.3a1 1 0 0 1 1.4 1.4z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "M15 1.4V5a1 1 0 0 0 1 1h3.6L15 1.4z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7zM14 2v4a2 2 0 0 0 2 2h4M9 15l2 2 4-4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z", fill: "#ecfdf5", stroke: "#3b82f6", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 2v4a2 2 0 0 0 2 2h4", fill: "#bfdbfe", stroke: "#3b82f6", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M9 15l2 2 4-4", fill: "none", stroke: "#10b981", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M6 1a3 3 0 0 0-3 3v16a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8h-5a3 3 0 0 1-3-3V1H6zm9.7 12.7l-4 4a1 1 0 0 1-1.4 0l-2-2a1 1 0 1 1 1.4-1.4l1.3 1.3 3.3-3.3a1 1 0 0 1 1.4 1.4z", fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M15 1.4V5a1 1 0 0 0 1 1h3.6L15 1.4z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M15 2H7a3 3 0 0 0-3 3v14a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 2v4a2 2 0 0 0 2 2h4M9 15l2 2 4-4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "folder-open",
    label: "Folder Open",
    category: "files",
    tags: ["directory", "browse", "expanded", "files"],
    aliases: ["open-folder"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M6 14l1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M4 2a3 3 0 0 0-3 3v13a3 3 0 0 0 3 3h14.45a3 3 0 0 0 2.91-2.25l1.54-6A2.5 2.5 0 0 0 20.5 9.5H20V8a3 3 0 0 0-3-3h-4.93a1 1 0 0 1-.84-.45l-.81-1.2A3 3 0 0 0 7.9 2H4zm2.6 8.5A1.5 1.5 0 0 1 8 9.5h11a1.5 1.5 0 0 1 1.45 1.88l-1.54 6A1 1 0 0 1 17.95 18H4.6l2-7.5z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M6 14l1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4L6 14z", fill: "currentColor", opacity: 0.25 } },
        { tag: "path", attrs: { d: "M6 14l1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M2 18V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2H9.24a2 2 0 0 0-1.74 1.1L2 18z", fill: "#d97706" } },
        { tag: "path", attrs: { d: "M6 14l1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-1.9-2.6L6 14z", fill: "#fbbf24" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M6 14l1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M6 14l1.4-2.8a2 2 0 0 1 1.8-1.2H20a2 2 0 0 1 1.94 2.5l-1.44 5.5a2.5 2.5 0 0 1-2.4 2H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h2.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H17a3 3 0 0 1 3 3v1", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "folder-plus",
    label: "New Folder",
    category: "files",
    tags: ["add-folder", "mkdir", "create-directory", "organize"],
    aliases: ["new-folder", "add-folder"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M12 10v6M9 13h6", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M4 2a3 3 0 0 0-3 3v13a3 3 0 0 0 3 3h16a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3h-7.9a1 1 0 0 1-.84-.45l-.81-1.2A3 3 0 0 0 7.93 2H4zm9 8a1 1 0 1 0-2 0v2H9a1 1 0 1 0 0 2h2v2a1 1 0 1 0 2 0v-2h2a1 1 0 1 0 0-2h-2v-2z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2zM12 10v6M9 13h6", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z", fill: "#fef3c7", stroke: "#f59e0b", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M12 10v6M9 13h6", fill: "none", stroke: "#10b981", strokeWidth: 2.2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M4 2a3 3 0 0 0-3 3v13a3 3 0 0 0 3 3h16a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3h-7.9a1 1 0 0 1-.84-.45l-.81-1.2A3 3 0 0 0 7.93 2H4zm9 8a1 1 0 1 0-2 0v2H9a1 1 0 1 0 0 2h2v2a1 1 0 1 0 2 0v-2h2a1 1 0 1 0 0-2h-2v-2z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M19 20a3 3 0 0 0 3-3V9a3 3 0 0 0-3-3h-6.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H5a3 3 0 0 0-3 3v11a3 3 0 0 0 3 3zM12 10v6M9 13h6", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "paperclip",
    label: "Attachment Paperclip",
    category: "files",
    tags: ["attach", "attachment", "clip", "link-file", "upload"],
    aliases: ["attach", "attachment"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M13.23 20.25L21 12.3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M16 6l-8.41 8.59a2 2 0 1 0 2.82 2.82l8.42-8.58a4 4 0 1 0-5.66-5.66l-8.42 8.59a6 6 0 1 0 8.49 8.48", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M13.23 20.25L21 12.3M16 6l-8.41 8.59a2 2 0 1 0 2.82 2.82l8.42-8.58a4 4 0 1 0-5.66-5.66l-8.42 8.59a6 6 0 1 0 8.49 8.48", fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      duotone: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 7, fill: "currentColor", opacity: 0.14 } },
        { tag: "path", attrs: { d: "M13.23 20.25L21 12.3M16 6l-8.41 8.59a2 2 0 1 0 2.82 2.82l8.42-8.58a4 4 0 1 0-5.66-5.66l-8.42 8.59a6 6 0 1 0 8.49 8.48", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M13.23 20.25L21 12.3M16 6l-8.41 8.59a2 2 0 1 0 2.82 2.82l8.42-8.58a4 4 0 1 0-5.66-5.66l-8.42 8.59a6 6 0 1 0 8.49 8.48", fill: "none", stroke: "#3b82f6", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M13.23 20.25L21 12.3M16 6l-8.41 8.59a2 2 0 1 0 2.82 2.82l8.42-8.58a4 4 0 1 0-5.66-5.66l-8.42 8.59a6 6 0 1 0 8.49 8.48", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M13.2 20.2L20.8 12.4M16 6l-8.2 8.4a2 2 0 1 0 2.8 2.8l8.2-8.4a4 4 0 1 0-5.6-5.6l-8.2 8.4a6 6 0 1 0 8.4 8.4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "clipboard",
    label: "Clipboard",
    category: "files",
    tags: ["paste", "copy", "board", "notes", "form"],
    aliases: ["paste-board"],
    variants: {
      outline: [
        { tag: "rect", attrs: { x: 8, y: 2, width: 8, height: 4, rx: 1, ry: 1, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "rect", attrs: { x: 8, y: 2, width: 8, height: 4, rx: 1.5, fill: "currentColor" } },
        { tag: "path", attrs: { d: "M17 4h1a3 3 0 0 1 3 3v13a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h1a2.5 2.5 0 0 0 2.5 3h5A2.5 2.5 0 0 0 17 4z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 4, y: 4, width: 16, height: 18, rx: 2, fill: "currentColor", opacity: 0.2 } },
        { tag: "rect", attrs: { x: 8, y: 2, width: 8, height: 4, rx: 1, fill: "currentColor" } },
        { tag: "path", attrs: { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2", fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2", fill: "#eff6ff", stroke: "#3b82f6", strokeWidth: 2 } },
        { tag: "rect", attrs: { x: 8, y: 2, width: 8, height: 4, rx: 1, fill: "#1d4ed8" } },
      ],
      gradient: [
        { tag: "rect", attrs: { x: 8, y: 2, width: 8, height: 4, rx: 1.5, fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M17 4h1a3 3 0 0 1 3 3v13a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h1", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2 } },
      ],
      rounded: [
        { tag: "rect", attrs: { x: 8, y: 2, width: 8, height: 4, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M16 4h1a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h1", fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
    },
  },
];
