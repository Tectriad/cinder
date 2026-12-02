import type { IconDefinition } from "../types";

export const ECOMMERCE_ICONS: IconDefinition[] = [
  {
    name: "shopping-cart",
    label: "Shopping Cart",
    category: "ecommerce",
    tags: ["cart", "checkout", "buy", "store", "basket"],
    aliases: ["cart", "checkout"],
    variants: {
      outline: [
        { tag: "circle", attrs: { cx: 8, cy: 21, r: 1, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 19, cy: 21, r: 1, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M2 1.5a1 1 0 0 0 0 2h1.26l2.48 11.55A2.5 2.5 0 0 0 8.18 17h9.86a2.5 2.5 0 0 0 2.44-1.96l1.55-6.98a1 1 0 0 0-.98-1.22H5.65l-.73-3.4A1.5 1.5 0 0 0 3.45 1.5H2z", fill: "currentColor" } },
        { tag: "circle", attrs: { cx: 8, cy: 20.5, r: 1.5, fill: "currentColor" } },
        { tag: "circle", attrs: { cx: 19, cy: 20.5, r: 1.5, fill: "currentColor" } },
      ],
      duotone: [
        { tag: "polygon", attrs: { points: "5.12 7 22.09 7 20.44 15.5 7.4 15.5 5.12 7", fill: "currentColor", opacity: 0.2 } },
        { tag: "circle", attrs: { cx: 8, cy: 21, r: 1, fill: "currentColor" } },
        { tag: "circle", attrs: { cx: 19, cy: 21, r: 1, fill: "currentColor" } },
        { tag: "path", attrs: { d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "polygon", attrs: { points: "5.12 7 22.09 7 20.44 15.5 7.4 15.5 5.12 7", fill: "#dbeafe" } },
        { tag: "path", attrs: { d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12", fill: "none", stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 8, cy: 21, r: 1.5, fill: "#1d4ed8" } },
        { tag: "circle", attrs: { cx: 19, cy: 21, r: 1.5, fill: "#1d4ed8" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M2 1.5a1 1 0 0 0 0 2h1.26l2.48 11.55A2.5 2.5 0 0 0 8.18 17h9.86a2.5 2.5 0 0 0 2.44-1.96l1.55-6.98a1 1 0 0 0-.98-1.22H5.65l-.73-3.4A1.5 1.5 0 0 0 3.45 1.5H2z", fill: "url(#icon-grad)" } },
        { tag: "circle", attrs: { cx: 8, cy: 20.5, r: 1.5, fill: "url(#icon-grad)" } },
        { tag: "circle", attrs: { cx: 19, cy: 20.5, r: 1.5, fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "circle", attrs: { cx: 8, cy: 21, r: 1, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 19, cy: 21, r: 1, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M2.5 2.5H4.2l2.5 11.8a2.2 2.2 0 0 0 2.2 1.7h9.2a2.2 2.2 0 0 0 2.1-1.7L21.8 7.5H5.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "shopping-bag",
    label: "Shopping Bag",
    category: "ecommerce",
    tags: ["bag", "purchase", "order", "store", "retail"],
    aliases: ["bag", "retail"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M3 6h18M16 10a4 4 0 0 1-8 0", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M6 1a1 1 0 0 0-.8.4l-3 4A1 1 0 0 0 2 6v14a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V6a1 1 0 0 0-.2-.6l-3-4A1 1 0 0 0 18 1H6zm.5 2h11l1.5 2H5l1.5-2zM9 9a1 1 0 1 0-2 0 5 5 0 0 0 10 0 1 1 0 1 0-2 0 3 3 0 1 1-6 0z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M3 6h18v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6z", fill: "currentColor", opacity: 0.22 } },
        { tag: "path", attrs: { d: "M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z", fill: "#3b82f6", stroke: "#1d4ed8", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M3 6h18", fill: "none", stroke: "#1d4ed8", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M16 10a4 4 0 0 1-8 0", fill: "none", stroke: "#ffffff", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M6 1a1 1 0 0 0-.8.4l-3 4A1 1 0 0 0 2 6v14a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V6a1 1 0 0 0-.2-.6l-3-4A1 1 0 0 0 18 1H6zm.5 2h11l1.5 2H5l1.5-2zM9 9a1 1 0 1 0-2 0 5 5 0 0 0 10 0 1 1 0 1 0-2 0 3 3 0 1 1-6 0z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M6 2.5L3 6.5V19a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V6.5l-3-4H6zM3 6.5h18M15.5 10.5a3.5 3.5 0 0 1-7 0", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "package",
    label: "Package Box",
    category: "ecommerce",
    tags: ["parcel", "delivery", "box", "shipping", "product"],
    aliases: ["parcel", "delivery"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M12 22V12M7.5 4.27l9 5.15", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "polyline", attrs: { points: "3.29 7 12 12 20.71 7", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M11.1 2.27a2 2 0 0 1 1.8 0l2.8 1.59-8.1 4.62-3.78-2.16L11.1 2.27zM17.3 4.8l2.7 1.54L12 10.9l-2.8-1.6L17.3 4.8z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "M3 8.15v7.85a2 2 0 0 0 1 1.73l7 4V12.5L3 8.15zM21 8.15l-8 4.35v9.23l7-4A2 2 0 0 0 21 16V8.15z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "polygon", attrs: { points: "12 2 20.71 7 12 12 3.29 7 12 2", fill: "currentColor", opacity: 0.25 } },
        { tag: "path", attrs: { d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73zM12 22V12M7.5 4.27l9 5.15", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "polyline", attrs: { points: "3.29 7 12 12 20.71 7", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "polygon", attrs: { points: "12 2 20.71 7 12 12 3.29 7 12 2", fill: "#fde68a" } },
        { tag: "polygon", attrs: { points: "3 7 12 12 12 22 3 17 3 7", fill: "#f59e0b" } },
        { tag: "polygon", attrs: { points: "21 7 12 12 12 22 21 17 21 7", fill: "#d97706" } },
        { tag: "path", attrs: { d: "M7.5 4.27l9 5.15", fill: "none", stroke: "#92400e", strokeWidth: 2 } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M11.1 2.27a2 2 0 0 1 1.8 0l2.8 1.59-8.1 4.62-3.78-2.16L11.1 2.27zM17.3 4.8l2.7 1.54L12 10.9l-2.8-1.6L17.3 4.8zM3 8.15v7.85a2 2 0 0 0 1 1.73l7 4V12.5L3 8.15zM21 8.15l-8 4.35v9.23l7-4A2 2 0 0 0 21 16V8.15z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73zM12 22V12M7.5 4.27l9 5.15", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "polyline", attrs: { points: "3.29 7 12 12 20.71 7", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "receipt",
    label: "Receipt Invoice",
    category: "ecommerce",
    tags: ["invoice", "bill", "payment", "order", "tax"],
    aliases: ["invoice", "bill"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8M12 17.5v-11", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1zM13 6.5a1 1 0 1 0-2 0v.6a3 3 0 0 0-1 5.9h4a1 1 0 1 1 0 2H8a1 1 0 1 0 0 2h3v.5a1 1 0 1 0 2 0v-.6a3 3 0 0 0 1-5.9h-4a1 1 0 1 1 0-2h6a1 1 0 1 0 0-2h-3v-.5z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1z", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1zM16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8M12 17.5v-11", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1z", fill: "#eff6ff", stroke: "#3b82f6", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8M12 17.5v-11", fill: "none", stroke: "#10b981", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1zM13 6.5a1 1 0 1 0-2 0v.6a3 3 0 0 0-1 5.9h4a1 1 0 1 1 0 2H8a1 1 0 1 0 0 2h3v.5a1 1 0 1 0 2 0v-.6a3 3 0 0 0 1-5.9h-4a1 1 0 1 1 0-2h6a1 1 0 1 0 0-2h-3v-.5z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M4 3v18l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V3l-2 1-2-1-2 1-2-1-2 1-2-1-2 1z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M15.5 8.5h-5.5a1.8 1.8 0 1 0 0 3.5h4a1.8 1.8 0 1 1 0 3.5H8.5M12 17v-10", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
    },
  },
  {
    name: "percent",
    label: "Percent Discount",
    category: "ecommerce",
    tags: ["discount", "sale", "offer", "promo", "rate"],
    aliases: ["discount", "sale"],
    variants: {
      outline: [
        { tag: "line", attrs: { x1: 19, y1: 5, x2: 5, y2: 19, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 6.5, cy: 6.5, r: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 17.5, cy: 17.5, r: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
      filled: [
        { tag: "line", attrs: { x1: 19, y1: 5, x2: 5, y2: 19, stroke: "currentColor", strokeWidth: 2.6, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 6.5, cy: 6.5, r: 3, fill: "currentColor" } },
        { tag: "circle", attrs: { cx: 17.5, cy: 17.5, r: 3, fill: "currentColor" } },
      ],
      duotone: [
        { tag: "circle", attrs: { cx: 6.5, cy: 6.5, r: 2.5, fill: "currentColor", opacity: 0.25 } },
        { tag: "circle", attrs: { cx: 17.5, cy: 17.5, r: 2.5, fill: "currentColor", opacity: 0.25 } },
        { tag: "line", attrs: { x1: 19, y1: 5, x2: 5, y2: 19, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 6.5, cy: 6.5, r: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 17.5, cy: 17.5, r: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
      multicolor: [
        { tag: "line", attrs: { x1: 19, y1: 5, x2: 5, y2: 19, stroke: "#3b82f6", strokeWidth: 2.4, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 6.5, cy: 6.5, r: 2.8, fill: "#10b981" } },
        { tag: "circle", attrs: { cx: 17.5, cy: 17.5, r: 2.8, fill: "#10b981" } },
      ],
      gradient: [
        { tag: "line", attrs: { x1: 19, y1: 5, x2: 5, y2: 19, stroke: "url(#icon-grad)", strokeWidth: 2.4, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 6.5, cy: 6.5, r: 2.8, fill: "url(#icon-grad)" } },
        { tag: "circle", attrs: { cx: 17.5, cy: 17.5, r: 2.8, fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "line", attrs: { x1: 18.5, y1: 5.5, x2: 5.5, y2: 18.5, stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round" } },
        { tag: "circle", attrs: { cx: 6.5, cy: 6.5, r: 2.4, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 17.5, cy: 17.5, r: 2.4, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
      ],
    },
  },
];
