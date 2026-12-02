import type { IconDefinition } from "../types";

export const AI_ENGINEERING_ICONS: IconDefinition[] = [
  {
    name: "prompt-template",
    label: "Prompt Template",
    category: "ai",
    tags: ["prompt", "template", "variables", "llm", "ai", "system-prompt"],
    aliases: ["prompt-var", "llm-template"],
    variants: {
      outline: [
        { tag: "rect", attrs: { x: 3, y: 4, width: 18, height: 16, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M9 8.5H8a1 1 0 0 0-1 1V11a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1.5a1 1 0 0 0 1 1h1M15 8.5h1a1 1 0 0 1 1 1V11a1 1 0 0 0 1 1 1 1 0 0 0-1 1v1.5a1 1 0 0 1-1 1h-1", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M12 10v4M10 12h4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z", fill: "currentColor", opacity: 0.25 } },
        { tag: "rect", attrs: { x: 3, y: 4, width: 18, height: 16, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M9 8.5H8a1 1 0 0 0-1 1V11a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1.5a1 1 0 0 0 1 1h1M15 8.5h1a1 1 0 0 1 1 1V11a1 1 0 0 0 1 1 1 1 0 0 0-1 1v1.5a1 1 0 0 1-1 1h-1M12 10v4M10 12h4", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 3, y: 4, width: 18, height: 16, rx: 2, fill: "currentColor", opacity: 0.18 } },
        { tag: "rect", attrs: { x: 3, y: 4, width: 18, height: 16, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M9 8.5H8a1 1 0 0 0-1 1V11a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1.5a1 1 0 0 0 1 1h1M15 8.5h1a1 1 0 0 1 1 1V11a1 1 0 0 0 1 1 1 1 0 0 0-1 1v1.5a1 1 0 0 1-1 1h-1M12 10v4M10 12h4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "rect", attrs: { x: 3, y: 4, width: 18, height: 16, rx: 2, fill: "none", stroke: "#64748b", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M9 8.5H8a1 1 0 0 0-1 1V11a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1.5a1 1 0 0 0 1 1h1M15 8.5h1a1 1 0 0 1 1 1V11a1 1 0 0 0 1 1 1 1 0 0 0-1 1v1.5a1 1 0 0 1-1 1h-1", fill: "none", stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M12 10v4M10 12h4", fill: "none", stroke: "#a855f7", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "rect", attrs: { x: 3, y: 4, width: 18, height: 16, rx: 2, fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.25 } },
        { tag: "path", attrs: { d: "M9 8.5H8a1 1 0 0 0-1 1V11a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1.5a1 1 0 0 0 1 1h1M15 8.5h1a1 1 0 0 1 1 1V11a1 1 0 0 0 1 1 1 1 0 0 0-1 1v1.5a1 1 0 0 1-1 1h-1M12 10v4M10 12h4", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      rounded: [
        { tag: "rect", attrs: { x: 3, y: 4, width: 18, height: 16, rx: 3.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "path", attrs: { d: "M9 8.5H8a1 1 0 0 0-1 1V11a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1.5a1 1 0 0 0 1 1h1M15 8.5h1a1 1 0 0 1 1 1V11a1 1 0 0 0 1 1 1 1 0 0 0-1 1v1.5a1 1 0 0 1-1 1h-1M12 10v4M10 12h4", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "token-usage",
    label: "Token Usage",
    category: "ai",
    tags: ["tokens", "metering", "llm", "context", "quota", "ai"],
    aliases: ["llm-tokens", "token-meter"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M12 3a9 9 0 1 1-6.36 2.64", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 6, cy: 5.5, r: 1.5, fill: "currentColor" } },
        { tag: "path", attrs: { d: "m12 7.5 4 2.3v4.4L12 16.5 8 14.2V9.8z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M12 3a9 9 0 1 1-6.36 2.64", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 6, cy: 5.5, r: 1.75, fill: "currentColor" } },
        { tag: "path", attrs: { d: "m12 7.5 4 2.3v4.4L12 16.5 8 14.2V9.8z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "m12 7.5 4 2.3v4.4L12 16.5 8 14.2V9.8z", fill: "currentColor", opacity: 0.25 } },
        { tag: "path", attrs: { d: "M12 3a9 9 0 1 1-6.36 2.64m6.36 1.86 4 2.3v4.4L12 16.5 8 14.2V9.8z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 6, cy: 5.5, r: 1.5, fill: "currentColor" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M12 3a9 9 0 1 1-6.36 2.64", fill: "none", stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 6, cy: 5.5, r: 1.75, fill: "#10b981" } },
        { tag: "path", attrs: { d: "m12 7.5 4 2.3v4.4L12 16.5 8 14.2V9.8z", fill: "#8b5cf6", opacity: 0.25, stroke: "#8b5cf6", strokeWidth: 2, strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M12 3a9 9 0 1 1-6.36 2.64", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.25, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 6, cy: 5.5, r: 1.75, fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "m12 7.5 4 2.3v4.4L12 16.5 8 14.2V9.8z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M12 3a9 9 0 1 1-6.36 2.64m6.36 1.86 4 2.3v4.4L12 16.5 8 14.2V9.8z", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 6, cy: 5.5, r: 1.5, fill: "currentColor" } },
      ],
    },
  },
  {
    name: "model-evaluation",
    label: "Model Evaluation",
    category: "ai",
    tags: ["evals", "benchmark", "scoring", "accuracy", "llm", "ai"],
    aliases: ["llm-evals", "benchmark-score"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M11 20H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v6", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M7 15v-3M11 15V8", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 17, cy: 17, r: 4, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "m15.5 17 1 1 2-2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M5 3h10a2 2 0 0 1 2 2v5.1a6 6 0 0 0-5.9 9.9H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm2 8a1 1 0 0 0-1 1v3a1 1 0 1 0 2 0v-3a1 1 0 0 0-1-1zm4-4a1 1 0 0 0-1 1v7a1 1 0 1 0 2 0V8a1 1 0 0 0-1-1z", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd" } },
        { tag: "path", attrs: { d: "M17 13a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm2.21 2.79a.75.75 0 0 1 0 1.06l-2.25 2.25a.75.75 0 0 1-1.06 0l-1-1a.75.75 0 1 1 1.06-1.06l.47.47 1.72-1.72a.75.75 0 0 1 1.06 0z", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 3, y: 3, width: 14, height: 17, rx: 2, fill: "currentColor", opacity: 0.2 } },
        { tag: "circle", attrs: { cx: 17, cy: 17, r: 4, fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M11 20H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v6M7 15v-3M11 15V8", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 17, cy: 17, r: 4, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "m15.5 17 1 1 2-2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M11 20H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v6", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M7 15v-3", fill: "none", stroke: "#3b82f6", strokeWidth: 2.25, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M11 15V8", fill: "none", stroke: "#8b5cf6", strokeWidth: 2.25, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 17, cy: 17, r: 4, fill: "#10b981", opacity: 0.2, stroke: "#10b981", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "m15.5 17 1 1 2-2", fill: "none", stroke: "#10b981", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M5 3h10a2 2 0 0 1 2 2v5.1a6 6 0 0 0-5.9 9.9H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm2 8a1 1 0 0 0-1 1v3a1 1 0 1 0 2 0v-3a1 1 0 0 0-1-1zm4-4a1 1 0 0 0-1 1v7a1 1 0 1 0 2 0V8a1 1 0 0 0-1-1z", fill: "url(#icon-grad)", fillRule: "evenodd", clipRule: "evenodd" } },
        { tag: "path", attrs: { d: "M17 13a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm2.21 2.79a.75.75 0 0 1 0 1.06l-2.25 2.25a.75.75 0 0 1-1.06 0l-1-1a.75.75 0 1 1 1.06-1.06l.47.47 1.72-1.72a.75.75 0 0 1 1.06 0z", fill: "url(#icon-grad)", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M11 20H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v5M7 15v-3M11 15V8", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 17, cy: 17, r: 4, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "path", attrs: { d: "m15.5 17 1 1 2-2", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "agent-orchestration",
    label: "Agent Orchestration",
    category: "ai",
    tags: ["agents", "multi-agent", "coordinator", "swarm", "workflow", "ai"],
    aliases: ["multi-agent", "agent-mesh"],
    variants: {
      outline: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 12, cy: 4, r: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 5, cy: 18, r: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 19, cy: 18, r: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M12 6v3M9.7 13.9 6.6 16.7M14.3 13.9l3.1 2.8", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M12 6v3M9.7 13.9 6.6 16.7M14.3 13.9l3.1 2.8", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 3.5, fill: "currentColor" } },
        { tag: "circle", attrs: { cx: 12, cy: 4, r: 2.25, fill: "currentColor" } },
        { tag: "circle", attrs: { cx: 5, cy: 18, r: 2.25, fill: "currentColor" } },
        { tag: "circle", attrs: { cx: 19, cy: 18, r: 2.25, fill: "currentColor" } },
      ],
      duotone: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 3, fill: "currentColor", opacity: 0.25 } },
        { tag: "circle", attrs: { cx: 12, cy: 4, r: 2, fill: "currentColor", opacity: 0.2 } },
        { tag: "circle", attrs: { cx: 5, cy: 18, r: 2, fill: "currentColor", opacity: 0.2 } },
        { tag: "circle", attrs: { cx: 19, cy: 18, r: 2, fill: "currentColor", opacity: 0.2 } },
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 12, cy: 4, r: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 5, cy: 18, r: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 19, cy: 18, r: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M12 6v3M9.7 13.9 6.6 16.7M14.3 13.9l3.1 2.8", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M12 6v3M9.7 13.9 6.6 16.7M14.3 13.9l3.1 2.8", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 3, fill: "#8b5cf6", opacity: 0.2, stroke: "#8b5cf6", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 12, cy: 4, r: 2, fill: "#3b82f6", opacity: 0.2, stroke: "#3b82f6", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 5, cy: 18, r: 2, fill: "#10b981", opacity: 0.2, stroke: "#10b981", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 19, cy: 18, r: 2, fill: "#06b6d4", opacity: 0.2, stroke: "#06b6d4", strokeWidth: 2 } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M12 6v3M9.7 13.9 6.6 16.7M14.3 13.9l3.1 2.8", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.25, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 3.5, fill: "url(#icon-grad)" } },
        { tag: "circle", attrs: { cx: 12, cy: 4, r: 2.25, fill: "url(#icon-grad)" } },
        { tag: "circle", attrs: { cx: 5, cy: 18, r: 2.25, fill: "url(#icon-grad)" } },
        { tag: "circle", attrs: { cx: 19, cy: 18, r: 2.25, fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "circle", attrs: { cx: 12, cy: 4, r: 2, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "circle", attrs: { cx: 5, cy: 18, r: 2, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "circle", attrs: { cx: 19, cy: 18, r: 2, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "path", attrs: { d: "M12 6v3M9.7 13.9 6.6 16.7M14.3 13.9l3.1 2.8", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round" } },
      ],
    },
  },
  {
    name: "context-window",
    label: "Context Window",
    category: "ai",
    tags: ["context", "window", "memory", "tokens", "llm", "sliding-window"],
    aliases: ["llm-context", "memory-window"],
    variants: {
      outline: [
        { tag: "rect", attrs: { x: 2, y: 4, width: 20, height: 16, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M2 9h20M8 12.5H6.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5H8M16 12.5h1.5a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-.5.5H16M10 14.5h4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M4 4h16a2 2 0 0 1 2 2v3H2V6a2 2 0 0 1 2-2z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "M2 10.5h20V18a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7.5zm6.5 2H6.5a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h2a1 1 0 1 0 0-2H7.5v-1h1a1 1 0 1 0 0-2zm7 2h1v1h-1a1 1 0 1 0 0 2h2a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2a1 1 0 1 0 0 2zM10 14a1 1 0 1 0 0 2h4a1 1 0 1 0 0-2h-4z", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 2, y: 4, width: 20, height: 16, rx: 2, fill: "currentColor", opacity: 0.2 } },
        { tag: "rect", attrs: { x: 2, y: 4, width: 20, height: 16, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M2 9h20M8 12.5H6.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5H8M16 12.5h1.5a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-.5.5H16M10 14.5h4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "rect", attrs: { x: 2, y: 4, width: 20, height: 16, rx: 2, fill: "none", stroke: "#64748b", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M2 9h20", fill: "none", stroke: "#64748b", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M8 12.5H6.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5H8M16 12.5h1.5a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-.5.5H16", fill: "none", stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M10 14.5h4", fill: "none", stroke: "#8b5cf6", strokeWidth: 2.25, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M4 4h16a2 2 0 0 1 2 2v3H2V6a2 2 0 0 1 2-2z", fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M2 10.5h20V18a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7.5zm6.5 2H6.5a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h2a1 1 0 1 0 0-2H7.5v-1h1a1 1 0 1 0 0-2zm7 2h1v1h-1a1 1 0 1 0 0 2h2a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2a1 1 0 1 0 0 2zM10 14a1 1 0 1 0 0 2h4a1 1 0 1 0 0-2h-4z", fill: "url(#icon-grad)", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      rounded: [
        { tag: "rect", attrs: { x: 2, y: 4, width: 20, height: 16, rx: 3.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "path", attrs: { d: "M2 9h20M8 12.5H6.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5H8M16 12.5h1.5a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-.5.5H16M10 14.5h4", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
];
