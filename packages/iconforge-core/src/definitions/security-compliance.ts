import type { IconDefinition } from "../types";

export const SECURITY_COMPLIANCE_ICONS: IconDefinition[] = [
  {
    name: "data-retention",
    label: "Data Retention",
    category: "cybersecurity",
    tags: ["ttl", "archive", "lifecycle", "compliance", "storage", "policy"],
    aliases: ["retention-policy", "data-ttl"],
    variants: {
      outline: [
        { tag: "ellipse", attrs: { cx: 10, cy: 5, rx: 7, ry: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M3 5v12c0 1.4 3.1 2.5 7 2.5M3 11c0 1.4 3.1 2.5 7 2.5M17 5v5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 17, cy: 17, r: 4.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M17 15v2l1.5 1", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "ellipse", attrs: { cx: 10, cy: 5, rx: 7, ry: 2.5, fill: "currentColor" } },
        { tag: "path", attrs: { d: "M3 7.5v3.5c0 1.25 3.1 2.25 7 2.25h.3a6.5 6.5 0 0 1 6.7-5.75V7.5c-1.5 1-4.1 1.75-7 1.75s-5.5-.75-7-1.75zM3 13.5V17c0 1.25 3.1 2.25 7 2.25v-4.25c-3.9 0-7-.75-7-1.5z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "M17 12.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zm0 2a.75.75 0 0 1 .75.75v1.44l1.03.78a.75.75 0 1 1-.9 1.2l-1.33-1a.75.75 0 0 1-.3-.6v-1.82a.75.75 0 0 1 .75-.75z", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      duotone: [
        { tag: "circle", attrs: { cx: 17, cy: 17, r: 4.5, fill: "currentColor", opacity: 0.2 } },
        { tag: "ellipse", attrs: { cx: 10, cy: 5, rx: 7, ry: 2.5, fill: "currentColor", opacity: 0.2 } },
        { tag: "ellipse", attrs: { cx: 10, cy: 5, rx: 7, ry: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M3 5v12c0 1.4 3.1 2.5 7 2.5M3 11c0 1.4 3.1 2.5 7 2.5M17 5v5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 17, cy: 17, r: 4.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M17 15v2l1.5 1", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "ellipse", attrs: { cx: 10, cy: 5, rx: 7, ry: 2.5, fill: "#3b82f6", opacity: 0.2, stroke: "#3b82f6", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M3 5v12c0 1.4 3.1 2.5 7 2.5M3 11c0 1.4 3.1 2.5 7 2.5M17 5v5", fill: "none", stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 17, cy: 17, r: 4.5, fill: "none", stroke: "#f59e0b", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M17 15v2l1.5 1", fill: "none", stroke: "#f59e0b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "ellipse", attrs: { cx: 10, cy: 5, rx: 7, ry: 2.5, fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M3 7.5v3.5c0 1.25 3.1 2.25 7 2.25h.3a6.5 6.5 0 0 1 6.7-5.75V7.5c-1.5 1-4.1 1.75-7 1.75s-5.5-.75-7-1.75zM3 13.5V17c0 1.25 3.1 2.25 7 2.25v-4.25c-3.9 0-7-.75-7-1.5z", fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M17 12.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zm0 2a.75.75 0 0 1 .75.75v1.44l1.03.78a.75.75 0 1 1-.9 1.2l-1.33-1a.75.75 0 0 1-.3-.6v-1.82a.75.75 0 0 1 .75-.75z", fill: "url(#icon-grad)", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      rounded: [
        { tag: "ellipse", attrs: { cx: 10, cy: 5, rx: 7, ry: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "path", attrs: { d: "M3 5v12c0 1.4 3.1 2.5 7 2.5M3 11c0 1.4 3.1 2.5 7 2.5M17 5v5", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 17, cy: 17, r: 4.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "path", attrs: { d: "M17 15v2l1.5 1", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "consent-management",
    label: "Consent Management",
    category: "cybersecurity",
    tags: ["gdpr", "privacy", "consent", "cookies", "compliance", "permissions"],
    aliases: ["privacy-consent", "gdpr-consent"],
    variants: {
      outline: [
        { tag: "rect", attrs: { x: 8, y: 2, width: 8, height: 4, rx: 1, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m8.5 11.5 1.5 1.5 3-3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 8, y: 15.5, width: 8, height: 3.5, rx: 1.75, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 14, cy: 17.25, r: 0.75, fill: "currentColor" } },
      ],
      filled: [
        { tag: "rect", attrs: { x: 8, y: 2, width: 8, height: 3.5, rx: 1, fill: "currentColor" } },
        { tag: "path", attrs: { d: "M6 4h1v1a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V4h1a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm7.71 6.29a.85.85 0 0 0-1.21 0l-2.5 2.5-.8-.8a.85.85 0 1 0-1.2 1.2l1.4 1.4a.85.85 0 0 0 1.2 0l3.11-3.1a.85.85 0 0 0 0-1.2zM9.75 15.5a1.75 1.75 0 1 0 0 3.5h4.5a1.75 1.75 0 1 0 0-3.5h-4.5z", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M6 4h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z", fill: "currentColor", opacity: 0.2 } },
        { tag: "rect", attrs: { x: 8, y: 2, width: 8, height: 4, rx: 1, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2m.5 7.5 1.5 1.5 3-3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 8, y: 15.5, width: 8, height: 3.5, rx: 1.75, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
      multicolor: [
        { tag: "rect", attrs: { x: 8, y: 2, width: 8, height: 4, rx: 1, fill: "none", stroke: "#64748b", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m8.5 11.5 1.5 1.5 3-3", fill: "none", stroke: "#10b981", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 8, y: 15.5, width: 8, height: 3.5, rx: 1.75, fill: "#3b82f6", opacity: 0.2, stroke: "#3b82f6", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 14, cy: 17.25, r: 0.9, fill: "#3b82f6" } },
      ],
      gradient: [
        { tag: "rect", attrs: { x: 8, y: 2, width: 8, height: 3.5, rx: 1, fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M6 4h1v1a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V4h1a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm7.71 6.29a.85.85 0 0 0-1.21 0l-2.5 2.5-.8-.8a.85.85 0 1 0-1.2 1.2l1.4 1.4a.85.85 0 0 0 1.2 0l3.11-3.1a.85.85 0 0 0 0-1.2zM9.75 15.5a1.75 1.75 0 1 0 0 3.5h4.5a1.75 1.75 0 1 0 0-3.5h-4.5z", fill: "url(#icon-grad)", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      rounded: [
        { tag: "rect", attrs: { x: 8, y: 2, width: 8, height: 4, rx: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "path", attrs: { d: "M16 4h1.5A2.5 2.5 0 0 1 20 6.5v13a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 19.5v-13A2.5 2.5 0 0 1 6.5 4H8m.5 7.5 1.5 1.5 3-3", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 8, y: 15.5, width: 8, height: 3.5, rx: 1.75, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
      ],
    },
  },
  {
    name: "pii-detection",
    label: "PII Detection",
    category: "cybersecurity",
    tags: ["pii", "privacy", "redaction", "masking", "identity", "dlp"],
    aliases: ["pii-mask", "dlp-scan"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 9, r: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M8 17.5a4 4 0 0 1 8 0M6 12.5h12", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M6 12.5h12", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 8.5, r: 2.5, fill: "currentColor" } },
        { tag: "path", attrs: { d: "M8 17.5a4 4 0 0 1 8 0v.5a.5.5 0 0 1-.5.5h-7a.5.5 0 0 1-.5-.5z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "circle", attrs: { cx: 12, cy: 9, r: 2.5, fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M8 17.5a4 4 0 0 1 8 0Z", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 9, r: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M8 17.5a4 4 0 0 1 8 0M6 12.5h12", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 9, r: 2.5, fill: "none", stroke: "#3b82f6", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M8 17.5a4 4 0 0 1 8 0", fill: "none", stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M6 12.5h12", fill: "none", stroke: "#ef4444", strokeWidth: 2.25, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M6 12.5h12", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 8.5, r: 2.5, fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M8 17.5a4 4 0 0 1 8 0v.5a.5.5 0 0 1-.5.5h-7a.5.5 0 0 1-.5-.5z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M3 7V5.5A2.5 2.5 0 0 1 5.5 3H7M17 3h1.5A2.5 2.5 0 0 1 21 5.5V7M21 17v1.5a2.5 2.5 0 0 1-2.5 2.5H17M7 21H5.5A2.5 2.5 0 0 1 3 18.5V17", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 9, r: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "path", attrs: { d: "M8 17.5a4 4 0 0 1 8 0M6 12.5h12", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "dependency-audit",
    label: "Dependency Audit",
    category: "cybersecurity",
    tags: ["sbom", "supply-chain", "packages", "audit", "dependencies", "security"],
    aliases: ["sbom-audit", "package-audit"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l1.5-.85", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m7.5 4.27 9 5.15M3.29 7 12 12l8.71-5M12 22V12", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 17.5, cy: 16.5, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "m19.7 18.7 2.3 2.3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M12.5 2.13a1 1 0 0 0-1 0l-3.48 1.99 8.7 4.98 3.63-2.08L12.5 2.13zM6.1 5.27 3.65 6.67 12 11.45l3.08-1.76L6.1 5.27zM3 8.4v7.6a2 2 0 0 0 1 1.73l7 4V12.6L3 8.4zM21 8.4l-8 4.2v8.8l.95-.54a4.5 4.5 0 0 1 7.05-4.7V8.4z", fill: "currentColor" } },
        { tag: "circle", attrs: { cx: 17.5, cy: 16.5, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "path", attrs: { d: "m19.7 18.7 2.3 2.3", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l1.5-.85", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l1.5-.85m-7-16.61 9 5.15M3.29 7 12 12l8.71-5M12 22V12", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 17.5, cy: 16.5, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "m19.7 18.7 2.3 2.3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l1.5-.85m-7-16.61 9 5.15M3.29 7 12 12l8.71-5M12 22V12", fill: "none", stroke: "#f59e0b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 17.5, cy: 16.5, r: 3, fill: "#3b82f6", opacity: 0.2, stroke: "#3b82f6", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "m19.7 18.7 2.3 2.3", fill: "none", stroke: "#3b82f6", strokeWidth: 2.25, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M12.5 2.13a1 1 0 0 0-1 0l-3.48 1.99 8.7 4.98 3.63-2.08L12.5 2.13zM6.1 5.27 3.65 6.67 12 11.45l3.08-1.76L6.1 5.27zM3 8.4v7.6a2 2 0 0 0 1 1.73l7 4V12.6L3 8.4zM21 8.4l-8 4.2v8.8l.95-.54a4.5 4.5 0 0 1 7.05-4.7V8.4z", fill: "url(#icon-grad)" } },
        { tag: "circle", attrs: { cx: 17.5, cy: 16.5, r: 3, fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.25 } },
        { tag: "path", attrs: { d: "m19.7 18.7 2.3 2.3", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.25, strokeLinecap: "round" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l1.5-.85m-7-16.61 9 5.15M3.29 7 12 12l8.71-5M12 22V12", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 17.5, cy: 16.5, r: 3, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "path", attrs: { d: "m19.7 18.7 2.3 2.3", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round" } },
      ],
    },
  },
];
