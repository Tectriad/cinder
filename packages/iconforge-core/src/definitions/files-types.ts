import type { IconDefinition } from "../types";

export const FILES_TYPES_ICONS: IconDefinition[] = [
  {
    name: "file-text",
    label: "Text Document",
    category: "files",
    tags: ["document", "page", "article", "notes", "txt"],
    aliases: ["document", "note"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M6 1a3 3 0 0 0-3 3v16a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8h-5a3 3 0 0 1-3-3V1H6zm2 7a1 1 0 0 0 0 2h2a1 1 0 1 0 0-2H8zm0 4a1 1 0 1 0 0 2h8a1 1 0 1 0 0-2H8zm0 4a1 1 0 1 0 0 2h8a1 1 0 1 0 0-2H8z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "M15 1.4V5a1 1 0 0 0 1 1h3.6L15 1.4z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7zM14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z", fill: "#eff6ff", stroke: "#3b82f6", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 2v4a2 2 0 0 0 2 2h4", fill: "#bfdbfe", stroke: "#3b82f6", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M10 9H8M16 13H8M16 17H8", fill: "none", stroke: "#1d4ed8", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M6 1a3 3 0 0 0-3 3v16a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8h-5a3 3 0 0 1-3-3V1H6zm2 7a1 1 0 0 0 0 2h2a1 1 0 1 0 0-2H8zm0 4a1 1 0 1 0 0 2h8a1 1 0 1 0 0-2H8zm0 4a1 1 0 1 0 0 2h8a1 1 0 1 0 0-2H8z", fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M15 1.4V5a1 1 0 0 0 1 1h3.6L15 1.4z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M15 2H7a3 3 0 0 0-3 3v14a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
    },
  },
  {
    name: "file-image",
    label: "Image File",
    category: "files",
    tags: ["png", "jpg", "svg", "picture-file", "asset"],
    aliases: ["image-file", "png-file"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 2v4a2 2 0 0 0 2 2h4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 10, cy: 12, r: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M20 17l-1.3-1.3a2.41 2.41 0 0 0-3.4 0L9 22", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M6 1a3 3 0 0 0-3 3v16a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8h-5a3 3 0 0 1-3-3V1H6zm4 9a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm5.3 4.3a2.4 2.4 0 0 1 3.4 0L19 14.6V20a1 1 0 0 1-1 1H9.5l5.8-6.7z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "M15 1.4V5a1 1 0 0 0 1 1h3.6L15 1.4z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7zM14 2v4a2 2 0 0 0 2 2h4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 10, cy: 12, r: 2, fill: "currentColor" } },
        { tag: "path", attrs: { d: "M20 17l-1.3-1.3a2.41 2.41 0 0 0-3.4 0L9 22", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z", fill: "#ecfdf5", stroke: "#10b981", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 2v4a2 2 0 0 0 2 2h4", fill: "#a7f3d0", stroke: "#10b981", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 10, cy: 12, r: 2, fill: "#f59e0b" } },
        { tag: "path", attrs: { d: "M20 17l-1.3-1.3a2.41 2.41 0 0 0-3.4 0L9 22", fill: "none", stroke: "#059669", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M6 1a3 3 0 0 0-3 3v16a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8h-5a3 3 0 0 1-3-3V1H6zm4 9a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm5.3 4.3a2.4 2.4 0 0 1 3.4 0L19 14.6V20a1 1 0 0 1-1 1H9.5l5.8-6.7z", fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M15 1.4V5a1 1 0 0 0 1 1h3.6L15 1.4z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M15 2H7a3 3 0 0 0-3 3v14a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 2v4a2 2 0 0 0 2 2h4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 10, cy: 12, r: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M20 17l-1.3-1.3a2.41 2.41 0 0 0-3.4 0L9.5 21.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
    },
  },
  {
    name: "file-video",
    label: "Video File",
    category: "files",
    tags: ["mp4", "mov", "clip", "movie-file", "media"],
    aliases: ["video-file", "mp4-file"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 2v4a2 2 0 0 0 2 2h4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M10 11l5 3-5 3v-6z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M6 1a3 3 0 0 0-3 3v16a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8h-5a3 3 0 0 1-3-3V1H6zm4 10l5.5 3.5a.6.6 0 0 1 0 1L10 19a.6.6 0 0 1-.9-.5v-7a.6.6 0 0 1 .9-.5z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "M15 1.4V5a1 1 0 0 0 1 1h3.6L15 1.4z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7zM14 2v4a2 2 0 0 0 2 2h4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M10 11l5 3-5 3v-6z", fill: "currentColor" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z", fill: "#f5f3ff", stroke: "#8b5cf6", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 2v4a2 2 0 0 0 2 2h4", fill: "#ddd6fe", stroke: "#8b5cf6", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M10 11l5 3-5 3v-6z", fill: "#8b5cf6" } },
      ],
      gradient: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M6 1a3 3 0 0 0-3 3v16a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8h-5a3 3 0 0 1-3-3V1H6zm4 10l5.5 3.5a.6.6 0 0 1 0 1L10 19a.6.6 0 0 1-.9-.5v-7a.6.6 0 0 1 .9-.5z", fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M15 1.4V5a1 1 0 0 0 1 1h3.6L15 1.4z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M15 2H7a3 3 0 0 0-3 3v14a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 2v4a2 2 0 0 0 2 2h4M10.5 11.5l4.5 2.5-4.5 2.5v-5z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "file-audio",
    label: "Audio File",
    category: "files",
    tags: ["mp3", "wav", "sound-file", "music-file", "track"],
    aliases: ["audio-file", "mp3-file"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M17.5 22h.5a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 2v4a2 2 0 0 0 2 2h4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M2 19a2 2 0 1 1 4 0v1a2 2 0 1 1-4 0v-4a6 6 0 0 1 12 0v4a2 2 0 1 1-4 0v-1a2 2 0 1 1 4 0", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M6 1a3 3 0 0 0-3 3v3a1 1 0 1 0 2 0V4a1 1 0 0 1 1-1h7v2a3 3 0 0 0 3 3h3v12a1 1 0 0 1-1 1h-.5a1 1 0 1 0 0 2h.5a3 3 0 0 0 3-3V7a1 1 0 0 0-.3-.7l-5-5A1 1 0 0 0 15 1H6z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "M8 9a7 7 0 0 0-7 7v4a3 3 0 0 0 6 0v-1a3 3 0 0 0-3-3v0a5 5 0 0 1 8 0v0a3 3 0 0 0-3 3v1a3 3 0 0 0 6 0v-4a7 7 0 0 0-7-7z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z", fill: "currentColor", opacity: 0.16 } },
        { tag: "path", attrs: { d: "M17.5 22h.5a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3M14 2v4a2 2 0 0 0 2 2h4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M2 19a2 2 0 1 1 4 0v1a2 2 0 1 1-4 0v-4a6 6 0 0 1 12 0v4a2 2 0 1 1-4 0v-1a2 2 0 1 1 4 0", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M17.5 22h.5a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3", fill: "#fffbeb", stroke: "#f59e0b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 2v4a2 2 0 0 0 2 2h4", fill: "#fde68a", stroke: "#f59e0b", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M2 19a2 2 0 1 1 4 0v1a2 2 0 1 1-4 0v-4a6 6 0 0 1 12 0v4a2 2 0 1 1-4 0v-1a2 2 0 1 1 4 0", fill: "none", stroke: "#3b82f6", strokeWidth: 2.1, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M17.5 22h.5a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3M14 2v4a2 2 0 0 0 2 2h4", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M2 19a2 2 0 1 1 4 0v1a2 2 0 1 1-4 0v-4a6 6 0 0 1 12 0v4a2 2 0 1 1-4 0v-1a2 2 0 1 1 4 0", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M17.5 22H18a2 2 0 0 0 2-2V7l-5-5H7a3 3 0 0 0-3 3v2M14 2v4a2 2 0 0 0 2 2h4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M2 19a2 2 0 1 1 4 0v1a2 2 0 1 1-4 0v-4a6 6 0 0 1 12 0v4a2 2 0 1 1-4 0v-1a2 2 0 1 1 4 0", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
    },
  },
  {
    name: "file-code",
    label: "Code File",
    category: "files",
    tags: ["source", "script", "ts", "json", "programming"],
    aliases: ["source-file", "script-file"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 2v4a2 2 0 0 0 2 2h4M10 12.5L8 15l2 2.5M14 12.5l2 2.5-2 2.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M6 1a3 3 0 0 0-3 3v16a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8h-5a3 3 0 0 1-3-3V1H6zm4.78 12.12a1 1 0 0 0-1.56-1.24l-2 2.5a1 1 0 0 0 0 1.24l2 2.5a1 1 0 0 0 1.56-1.24L9.28 15l1.5-1.88zm4-1.24a1 1 0 0 0-1.56 1.24L14.72 15l-1.5 1.88a1 1 0 0 0 1.56 1.24l2-2.5a1 1 0 0 0 0-1.24l-2-2.5z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "M15 1.4V5a1 1 0 0 0 1 1h3.6L15 1.4z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7zM14 2v4a2 2 0 0 0 2 2h4M10 12.5L8 15l2 2.5M14 12.5l2 2.5-2 2.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z", fill: "#eff6ff", stroke: "#3b82f6", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 2v4a2 2 0 0 0 2 2h4", fill: "#bfdbfe", stroke: "#3b82f6", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M10 12.5L8 15l2 2.5M14 12.5l2 2.5-2 2.5", fill: "none", stroke: "#1d4ed8", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M6 1a3 3 0 0 0-3 3v16a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8h-5a3 3 0 0 1-3-3V1H6zm4.78 12.12a1 1 0 0 0-1.56-1.24l-2 2.5a1 1 0 0 0 0 1.24l2 2.5a1 1 0 0 0 1.56-1.24L9.28 15l1.5-1.88zm4-1.24a1 1 0 0 0-1.56 1.24L14.72 15l-1.5 1.88a1 1 0 0 0 1.56 1.24l2-2.5a1 1 0 0 0 0-1.24l-2-2.5z", fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M15 1.4V5a1 1 0 0 0 1 1h3.6L15 1.4z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M15 2H7a3 3 0 0 0-3 3v14a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 2v4a2 2 0 0 0 2 2h4M10 13l-1.8 2 1.8 2M14 13l1.8 2-1.8 2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "file-archive",
    label: "Archive Zip File",
    category: "files",
    tags: ["zip", "tar", "compress", "bundle", "archive"],
    aliases: ["zip-file", "compressed"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M15.5 22H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v16a2 2 0 0 0 .27 1.01", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 2v4a2 2 0 0 0 2 2h4M10 12v-1M10 18v-2M10 7V6", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 10, cy: 20, r: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
      filled: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M6 1a3 3 0 0 0-3 3v16a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8h-5a3 3 0 0 1-3-3V1H6zm3 5a1 1 0 1 1 2 0v1a1 1 0 1 1-2 0V6zm0 5a1 1 0 1 1 2 0v1a1 1 0 1 1-2 0v-1zm0 5a1 1 0 1 1 2 0v1a2 2 0 1 1-2 0v-1z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "M15 1.4V5a1 1 0 0 0 1 1h3.6L15 1.4z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M15.5 22H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v16M14 2v4a2 2 0 0 0 2 2h4M10 12v-1M10 18v-2M10 7V6", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 10, cy: 20, r: 2, fill: "currentColor" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M15.5 22H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v16", fill: "#fef3c7", stroke: "#d97706", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 2v4a2 2 0 0 0 2 2h4", fill: "#fde68a", stroke: "#d97706", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M10 12v-1M10 18v-2M10 7V6", fill: "none", stroke: "#92400e", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 10, cy: 20, r: 2, fill: "#b45309" } },
      ],
      gradient: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M6 1a3 3 0 0 0-3 3v16a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8h-5a3 3 0 0 1-3-3V1H6zm3 5a1 1 0 1 1 2 0v1a1 1 0 1 1-2 0V6zm0 5a1 1 0 1 1 2 0v1a1 1 0 1 1-2 0v-1zm0 5a1 1 0 1 1 2 0v1a2 2 0 1 1-2 0v-1z", fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M15 1.4V5a1 1 0 0 0 1 1h3.6L15 1.4z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M15.5 22H17a3 3 0 0 0 3-3V7l-5-5H7a3 3 0 0 0-3 3v14M14 2v4a2 2 0 0 0 2 2h4M10 12v-1M10 18v-2M10 7V6", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 10, cy: 20, r: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
    },
  },
];
