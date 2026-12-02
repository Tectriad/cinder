import type { IconDefinition } from "../types";

export const SAAS_WORKFLOW_ICONS: IconDefinition[] = [
  {
    name: "approval-chain",
    label: "Approval Chain",
    category: "business",
    tags: ["approval", "workflow", "multi-level", "signoff", "chain", "saas"],
    aliases: ["multi-approval", "signoff-chain"],
    variants: {
      outline: [
        { tag: "rect", attrs: { x: 3, y: 3, width: 7, height: 7, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M6.5 10v4.5A2.5 2.5 0 0 0 9 17h3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 12, y: 12, width: 9, height: 9, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m14.5 16.5 1.5 1.5 3-3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "rect", attrs: { x: 3, y: 3, width: 7, height: 7, rx: 2, fill: "currentColor" } },
        { tag: "path", attrs: { d: "M6.5 10v4.5A2.5 2.5 0 0 0 9 17h3", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 12h5a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2zm5.21 3.29a.75.75 0 0 1 0 1.06l-2.75 2.75a.75.75 0 0 1-1.06 0l-1.25-1.25a.75.75 0 1 1 1.06-1.06l.72.72 2.22-2.22a.75.75 0 0 1 1.06 0z", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 3, y: 3, width: 7, height: 7, rx: 2, fill: "currentColor", opacity: 0.2 } },
        { tag: "rect", attrs: { x: 12, y: 12, width: 9, height: 9, rx: 2, fill: "currentColor", opacity: 0.2 } },
        { tag: "rect", attrs: { x: 3, y: 3, width: 7, height: 7, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M6.5 10v4.5A2.5 2.5 0 0 0 9 17h3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 12, y: 12, width: 9, height: 9, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m14.5 16.5 1.5 1.5 3-3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "rect", attrs: { x: 3, y: 3, width: 7, height: 7, rx: 2, fill: "#3b82f6", opacity: 0.2, stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M6.5 10v4.5A2.5 2.5 0 0 0 9 17h3", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 12, y: 12, width: 9, height: 9, rx: 2, fill: "#10b981", opacity: 0.2, stroke: "#10b981", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m14.5 16.5 1.5 1.5 3-3", fill: "none", stroke: "#10b981", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "rect", attrs: { x: 3, y: 3, width: 7, height: 7, rx: 2, fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M6.5 10v4.5A2.5 2.5 0 0 0 9 17h3", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 12h5a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2zm5.21 3.29a.75.75 0 0 1 0 1.06l-2.75 2.75a.75.75 0 0 1-1.06 0l-1.25-1.25a.75.75 0 1 1 1.06-1.06l.72.72 2.22-2.22a.75.75 0 0 1 1.06 0z", fill: "url(#icon-grad)", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      rounded: [
        { tag: "rect", attrs: { x: 3, y: 3, width: 7, height: 7, rx: 3, fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M6.5 10v4a3 3 0 0 0 3 3H12", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 12, y: 12, width: 9, height: 9, rx: 3, fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m14.5 16.5 1.5 1.5 3-3", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "sla-timer",
    label: "SLA Timer",
    category: "business",
    tags: ["sla", "deadline", "support", "timer", "service-level", "saas"],
    aliases: ["sla-clock", "deadline-timer"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M10 2h4M12 2v3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14.5 5.4A8 8 0 1 0 19.8 15", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M12 9v4l2.5 1.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m16 6 2 2 4-4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M10 2h4M12 2v3M16 6l2 2 4-4", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M12 5.5a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15zm0 3a1 1 0 0 1 1 1v3.09l1.7 1.7a1 1 0 1 1-1.4 1.42l-2-2A1 1 0 0 1 11 13V9.5a1 1 0 0 1 1-1z", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      duotone: [
        { tag: "circle", attrs: { cx: 12, cy: 13, r: 8, fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M10 2h4M12 2v3M14.5 5.4A8 8 0 1 0 19.8 15M12 9v4l2.5 1.5M16 6l2 2 4-4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M10 2h4M12 2v3M14.5 5.4A8 8 0 1 0 19.8 15", fill: "none", stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M12 9v4l2.5 1.5", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m16 6 2 2 4-4", fill: "none", stroke: "#10b981", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M10 2h4M12 2v3M16 6l2 2 4-4", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M12 5.5a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15zm0 3a1 1 0 0 1 1 1v3.09l1.7 1.7a1 1 0 1 1-1.4 1.42l-2-2A1 1 0 0 1 11 13V9.5a1 1 0 0 1 1-1z", fill: "url(#icon-grad)", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M10 2h4M12 2v3M14.5 5.4A8 8 0 1 0 19.8 15M12 9v4l2.5 1.5M16 6l2 2 4-4", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "audit-trail",
    label: "Audit Trail",
    category: "business",
    tags: ["audit", "compliance", "log", "history", "ledger", "events"],
    aliases: ["audit-log", "event-trail"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 2v6h6", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M8 12h.01M11 12h5M8 15.5h.01M11 15.5h5M8 19h.01M11 19h3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zM8 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm3 0a1 1 0 1 0 0 2h5a1 1 0 1 0 0-2h-5zm-3 3.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm3 0a1 1 0 1 0 0 2h5a1 1 0 1 0 0-2h-5zm-3 3.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm3 0a1 1 0 1 0 0 2h3a1 1 0 1 0 0-2h-3z", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 12h.01M11 12h5M8 15.5h.01M11 15.5h5M8 19h.01M11 19h3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 2v6h6", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M8 12h.01M8 15.5h.01M8 19h.01", fill: "none", stroke: "#10b981", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M11 12h5M11 15.5h5M11 19h3", fill: "none", stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zM8 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm3 0a1 1 0 1 0 0 2h5a1 1 0 1 0 0-2h-5zm-3 3.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm3 0a1 1 0 1 0 0 2h5a1 1 0 1 0 0-2h-5zm-3 3.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm3 0a1 1 0 1 0 0 2h3a1 1 0 1 0 0-2h-3z", fill: "url(#icon-grad)", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M14 2H7a3 3 0 0 0-3 3v14a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V8zM14 2v5a1 1 0 0 0 1 1h5M8 12h.01M11 12h5M8 15.5h.01M11 15.5h5M8 19h.01M11 19h3", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "tenant-switch",
    label: "Tenant Switch",
    category: "business",
    tags: ["multi-tenant", "workspace", "organization", "switch", "saas"],
    aliases: ["workspace-switch", "org-switch"],
    variants: {
      outline: [
        { tag: "rect", attrs: { x: 3, y: 3, width: 8, height: 8, rx: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 13, y: 13, width: 8, height: 8, rx: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 6h5m-2-2 2 2-2 2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M10 18H5m2-2-2 2 2 2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "rect", attrs: { x: 3, y: 3, width: 8, height: 8, rx: 1.75, fill: "currentColor" } },
        { tag: "rect", attrs: { x: 13, y: 13, width: 8, height: 8, rx: 1.75, fill: "currentColor" } },
        { tag: "path", attrs: { d: "M14 6h5m-2-2 2 2-2 2M10 18H5m2-2-2 2 2 2", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 3, y: 3, width: 8, height: 8, rx: 1.5, fill: "currentColor", opacity: 0.2 } },
        { tag: "rect", attrs: { x: 13, y: 13, width: 8, height: 8, rx: 1.5, fill: "currentColor", opacity: 0.2 } },
        { tag: "rect", attrs: { x: 3, y: 3, width: 8, height: 8, rx: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 13, y: 13, width: 8, height: 8, rx: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 6h5m-2-2 2 2-2 2M10 18H5m2-2-2 2 2 2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "rect", attrs: { x: 3, y: 3, width: 8, height: 8, rx: 1.5, fill: "#3b82f6", opacity: 0.2, stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 13, y: 13, width: 8, height: 8, rx: 1.5, fill: "#8b5cf6", opacity: 0.2, stroke: "#8b5cf6", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 6h5m-2-2 2 2-2 2M10 18H5m2-2-2 2 2 2", fill: "none", stroke: "#10b981", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "rect", attrs: { x: 3, y: 3, width: 8, height: 8, rx: 1.75, fill: "url(#icon-grad)" } },
        { tag: "rect", attrs: { x: 13, y: 13, width: 8, height: 8, rx: 1.75, fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M14 6h5m-2-2 2 2-2 2M10 18H5m2-2-2 2 2 2", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      rounded: [
        { tag: "rect", attrs: { x: 3, y: 3, width: 8, height: 8, rx: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 13, y: 13, width: 8, height: 8, rx: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M14 6h5m-2-2 2 2-2 2M10 18H5m2-2-2 2 2 2", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "feature-flag",
    label: "Feature Flag",
    category: "business",
    tags: ["toggle", "rollout", "experiment", "flag", "release", "saas"],
    aliases: ["rollout-flag", "toggle-flag"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M4 21V4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M4 4h14l-2 4.5 2 4.5H4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 11, y: 15, width: 10, height: 6, rx: 3, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 18, cy: 18, r: 1, fill: "currentColor" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M4 21V4", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M4 4h14l-2 4.5 2 4.5H4V4z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "M14 15h4a3 3 0 0 1 0 6h-4a3 3 0 0 1 0-6zm4 1.75a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5z", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M4 4h14l-2 4.5 2 4.5H4z", fill: "currentColor", opacity: 0.2 } },
        { tag: "rect", attrs: { x: 11, y: 15, width: 10, height: 6, rx: 3, fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M4 21V4M4 4h14l-2 4.5 2 4.5H4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 11, y: 15, width: 10, height: 6, rx: 3, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 18, cy: 18, r: 1, fill: "currentColor" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M4 21V4", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M4 4h14l-2 4.5 2 4.5H4", fill: "#f59e0b", opacity: 0.2, stroke: "#f59e0b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 11, y: 15, width: 10, height: 6, rx: 3, fill: "#10b981", opacity: 0.2, stroke: "#10b981", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 18, cy: 18, r: 1.25, fill: "#10b981" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M4 21V4", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M4 4h14l-2 4.5 2 4.5H4V4z", fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M14 15h4a3 3 0 0 1 0 6h-4a3 3 0 0 1 0-6zm4 1.75a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5z", fill: "url(#icon-grad)", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M4 21V4M4 4h13.5l-1.8 4.5 1.8 4.5H4", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 11, y: 15, width: 10, height: 6, rx: 3, fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 18, cy: 18, r: 1, fill: "currentColor" } },
      ],
    },
  },
];
