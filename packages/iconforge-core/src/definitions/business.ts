import type { IconDefinition } from "../types";

export const BUSINESS_ICONS: IconDefinition[] = [
  {
    name: "credit-card",
    label: "Credit Card",
    category: "banking",
    tags: ["payment", "visa", "mastercard", "stripe", "checkout", "finance"],
    aliases: ["card", "payment"],
    variants: {
      outline: [
        { tag: "rect", attrs: { width: 20, height: 14, x: 2, y: 5, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 2, x2: 22, y1: 10, y2: 10, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M4 5h16a2 2 0 0 1 2 2v2H2V7a2 2 0 0 1 2-2z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "M2 11h20v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6zm4 3a1 1 0 0 0 0 2h3a1 1 0 0 0 0-2H6z", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      duotone: [
        { tag: "rect", attrs: { width: 20, height: 14, x: 2, y: 5, rx: 2, fill: "currentColor", opacity: 0.2 } },
        { tag: "rect", attrs: { width: 20, height: 14, x: 2, y: 5, rx: 2, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 2, x2: 22, y1: 10, y2: 10, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "rect", attrs: { width: 20, height: 14, x: 2, y: 5, rx: 2, fill: "none", stroke: "#6366f1", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 2, x2: 22, y1: 10, y2: 10, stroke: "#6366f1", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 6, x2: 10, y1: 15, y2: 15, stroke: "#f59e0b", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      gradient: [
        {
          tag: "defs",
          attrs: {},
          children: [
            {
              tag: "linearGradient",
              attrs: { id: "cg-credit-card", x1: "0%", y1: "0%", x2: "100%", y2: "100%" },
              children: [
                { tag: "stop", attrs: { offset: "0%", stopColor: "#818cf8" } },
                { tag: "stop", attrs: { offset: "100%", stopColor: "#38bdf8" } },
              ],
            },
          ],
        },
        { tag: "path", attrs: { d: "M4 5h16a2 2 0 0 1 2 2v2H2V7a2 2 0 0 1 2-2z", fill: "url(#cg-credit-card)" } },
        { tag: "path", attrs: { d: "M2 11h20v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6zm4 3a1 1 0 0 0 0 2h3a1 1 0 0 0 0-2H6z", fill: "url(#cg-credit-card)", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      rounded: [
        { tag: "rect", attrs: { width: 20, height: 14, x: 2, y: 5, rx: 3.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "line", attrs: { x1: 2.5, x2: 21.5, y1: 10, y2: 10, stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "wallet",
    label: "Wallet",
    category: "banking",
    tags: ["money", "crypto", "cash", "funds", "balance", "finance"],
    aliases: ["cash", "funds"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M5 3h13a1 1 0 0 1 1 1v2H5a1.5 1.5 0 0 1 0-3z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "M3 6.5A1.5 1.5 0 0 1 4.5 8H20a1 1 0 0 1 1 1v3h-3.5a2 2 0 0 0 0 4H21v3a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V6.5z", fill: "currentColor" } },
        { tag: "circle", attrs: { cx: 18, cy: 14, r: 1, fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4h-3a2 2 0 0 1 0-4h3V8a1 1 0 0 0-1-1H5a2 2 0 0 1-2-2z", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1", fill: "none", stroke: "#0ea5e9", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", fill: "none", stroke: "#0ea5e9", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 18, cy: 14, r: 1, fill: "#10b981" } },
      ],
      gradient: [
        {
          tag: "defs",
          attrs: {},
          children: [
            {
              tag: "linearGradient",
              attrs: { id: "cg-wallet", x1: "0%", y1: "0%", x2: "100%", y2: "100%" },
              children: [
                { tag: "stop", attrs: { offset: "0%", stopColor: "#38bdf8" } },
                { tag: "stop", attrs: { offset: "100%", stopColor: "#10b981" } },
              ],
            },
          ],
        },
        { tag: "path", attrs: { d: "M5 3h13a1 1 0 0 1 1 1v2H5a1.5 1.5 0 0 1 0-3z", fill: "url(#cg-wallet)" } },
        { tag: "path", attrs: { d: "M3 6.5A1.5 1.5 0 0 1 4.5 8H20a1 1 0 0 1 1 1v3h-3.5a2 2 0 0 0 0 4H21v3a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V6.5z", fill: "url(#cg-wallet)" } },
        { tag: "circle", attrs: { cx: 18, cy: 14, r: 1, fill: "url(#cg-wallet)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M19 7V4.5A1.5 1.5 0 0 0 17.5 3H5.5a2 2 0 0 0 0 4H19a2 2 0 0 1 2 2v3h-3a2 2 0 0 0 0 4h3v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "bar-chart",
    label: "Bar Chart",
    category: "analytics",
    tags: ["analytics", "metrics", "graph", "statistics", "growth", "data"],
    aliases: ["chart", "metrics"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M3 3v16a2 2 0 0 0 2 2h16", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M18 17V9", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M13 17V5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M8 17v-3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M3 3v16a2 2 0 0 0 2 2h16", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 6.5, y: 13, width: 3, height: 5, rx: 1, fill: "currentColor" } },
        { tag: "rect", attrs: { x: 11.5, y: 5, width: 3, height: 13, rx: 1, fill: "currentColor" } },
        { tag: "rect", attrs: { x: 16.5, y: 9, width: 3, height: 9, rx: 1, fill: "currentColor" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 6.5, y: 13, width: 3, height: 5, rx: 1, fill: "currentColor", opacity: 0.2 } },
        { tag: "rect", attrs: { x: 11.5, y: 5, width: 3, height: 13, rx: 1, fill: "currentColor", opacity: 0.2 } },
        { tag: "rect", attrs: { x: 16.5, y: 9, width: 3, height: 9, rx: 1, fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M3 3v16a2 2 0 0 0 2 2h16", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M18 17V9M13 17V5M8 17v-3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M3 3v16a2 2 0 0 0 2 2h16", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M8 17v-3", fill: "none", stroke: "#38bdf8", strokeWidth: 2.5, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M13 17V5", fill: "none", stroke: "#6366f1", strokeWidth: 2.5, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M18 17V9", fill: "none", stroke: "#10b981", strokeWidth: 2.5, strokeLinecap: "round" } },
      ],
      gradient: [
        {
          tag: "defs",
          attrs: {},
          children: [
            {
              tag: "linearGradient",
              attrs: { id: "cg-bar-chart", x1: "0%", y1: "100%", x2: "100%", y2: "0%" },
              children: [
                { tag: "stop", attrs: { offset: "0%", stopColor: "#6366f1" } },
                { tag: "stop", attrs: { offset: "100%", stopColor: "#38bdf8" } },
              ],
            },
          ],
        },
        { tag: "path", attrs: { d: "M3 3v16a2 2 0 0 0 2 2h16", fill: "none", stroke: "url(#cg-bar-chart)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 6.5, y: 13, width: 3, height: 5, rx: 1, fill: "url(#cg-bar-chart)" } },
        { tag: "rect", attrs: { x: 11.5, y: 5, width: 3, height: 13, rx: 1, fill: "url(#cg-bar-chart)" } },
        { tag: "rect", attrs: { x: 16.5, y: 9, width: 3, height: 9, rx: 1, fill: "url(#cg-bar-chart)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M3 3v15a3 3 0 0 0 3 3h15", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M8 17v-3M13 17V5M18 17V9", fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "shield-check",
    label: "Shield Check",
    category: "cybersecurity",
    tags: ["security", "protection", "safe", "verified", "antivirus", "ssl"],
    aliases: ["security", "verified"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m9 12 2 2 4-4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1zm-4.29-3.71a1 1 0 0 1 0 1.42l-4 4a1 1 0 0 1-1.42 0l-2-2a1 1 0 1 1 1.42-1.42L11 12.59l3.29-3.3a1 1 0 0 1 1.42 0z", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m9 12 2 2 4-4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z", fill: "none", stroke: "#0284c7", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m9 12 2 2 4-4", fill: "none", stroke: "#10b981", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        {
          tag: "defs",
          attrs: {},
          children: [
            {
              tag: "linearGradient",
              attrs: { id: "cg-shield-check", x1: "0%", y1: "0%", x2: "100%", y2: "100%" },
              children: [
                { tag: "stop", attrs: { offset: "0%", stopColor: "#10b981" } },
                { tag: "stop", attrs: { offset: "100%", stopColor: "#0ea5e9" } },
              ],
            },
          ],
        },
        { tag: "path", attrs: { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1zm-4.29-3.71a1 1 0 0 1 0 1.42l-4 4a1 1 0 0 1-1.42 0l-2-2a1 1 0 1 1 1.42-1.42L11 12.59l3.29-3.3a1 1 0 0 1 1.42 0z", fill: "url(#cg-shield-check)", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6.5a1.5 1.5 0 0 1 1.5-1.5c2 0 4.3-1.1 5.9-2.5a1 1 0 0 1 1.2 0C14.2 3.9 16.5 5 18.5 5A1.5 1.5 0 0 1 20 6.5z", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m9 12 2 2 4-4", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "lock",
    label: "Lock",
    category: "cybersecurity",
    tags: ["padlock", "secure", "auth", "private", "encryption", "password"],
    aliases: ["padlock", "secure"],
    variants: {
      outline: [
        { tag: "rect", attrs: { width: 18, height: 11, x: 3, y: 11, rx: 2, ry: 2, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M7 11V7a5 5 0 0 1 10 0v4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M7 11V7a5 5 0 0 1 10 0v4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zm7 4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      duotone: [
        { tag: "rect", attrs: { width: 18, height: 11, x: 3, y: 11, rx: 2, ry: 2, fill: "currentColor", opacity: 0.2 } },
        { tag: "rect", attrs: { width: 18, height: 11, x: 3, y: 11, rx: 2, ry: 2, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M7 11V7a5 5 0 0 1 10 0v4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M7 11V7a5 5 0 0 1 10 0v4", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { width: 18, height: 11, x: 3, y: 11, rx: 2, ry: 2, fill: "none", stroke: "#f59e0b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 16.5, r: 1.25, fill: "#f59e0b" } },
      ],
      gradient: [
        {
          tag: "defs",
          attrs: {},
          children: [
            {
              tag: "linearGradient",
              attrs: { id: "cg-lock", x1: "0%", y1: "0%", x2: "100%", y2: "100%" },
              children: [
                { tag: "stop", attrs: { offset: "0%", stopColor: "#f59e0b" } },
                { tag: "stop", attrs: { offset: "100%", stopColor: "#ef4444" } },
              ],
            },
          ],
        },
        { tag: "path", attrs: { d: "M7 11V7a5 5 0 0 1 10 0v4", fill: "none", stroke: "url(#cg-lock)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zm7 4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z", fill: "url(#cg-lock)", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      rounded: [
        { tag: "rect", attrs: { width: 18, height: 11, x: 3, y: 11, rx: 3.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M7 11V7a5 5 0 0 1 10 0v4", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "folder",
    label: "Folder",
    category: "files",
    tags: ["directory", "files", "documents", "storage", "archive"],
    aliases: ["directory", "dir"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z", fill: "#f59e0b", opacity: 0.2, stroke: "#f59e0b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        {
          tag: "defs",
          attrs: {},
          children: [
            {
              tag: "linearGradient",
              attrs: { id: "cg-folder", x1: "0%", y1: "0%", x2: "100%", y2: "100%" },
              children: [
                { tag: "stop", attrs: { offset: "0%", stopColor: "#fbbf24" } },
                { tag: "stop", attrs: { offset: "100%", stopColor: "#f59e0b" } },
              ],
            },
          ],
        },
        { tag: "path", attrs: { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z", fill: "url(#cg-folder)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M19 20a3 3 0 0 0 3-3V9a3 3 0 0 0-3-3h-6.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H5a3 3 0 0 0-3 3v11a3 3 0 0 0 3 3Z", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
];
