import type { IconDefinition } from "../types";

export const LOGISTICS_SUPPLY_ICONS: IconDefinition[] = [
  {
    name: "inventory-adjustment",
    label: "Inventory Adjustment",
    category: "logistics",
    tags: ["stock", "count", "reconcile", "plus-minus", "inventory", "warehouse"],
    aliases: ["stock-adjustment", "inventory-count"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l1.5-.85", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m7.5 4.27 9 5.15M3.29 7 12 12l8.71-5M12 22V12", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M18 13v4M16 15h4M16 20h4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M12.5 2.13a1 1 0 0 0-1 0l-3.48 1.99 8.7 4.98 3.63-2.08L12.5 2.13zM6.1 5.27 3.65 6.67 12 11.45l3.08-1.76L6.1 5.27zM3 8.4v7.6a2 2 0 0 0 1 1.73l7 4V12.6L3 8.4zM21 8.4l-8 4.2v8.8l1.2-.68V12.8L21 9.15V8.4z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "M18 13v4M16 15h4M16 20h4", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l1.5-.85", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l1.5-.85m-7-16.61 9 5.15M3.29 7 12 12l8.71-5M12 22V12M18 13v4M16 15h4M16 20h4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l1.5-.85m-7-16.61 9 5.15M3.29 7 12 12l8.71-5M12 22V12", fill: "none", stroke: "#f59e0b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M18 13v4M16 15h4", fill: "none", stroke: "#10b981", strokeWidth: 2.25, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M16 20h4", fill: "none", stroke: "#ef4444", strokeWidth: 2.25, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M12.5 2.13a1 1 0 0 0-1 0l-3.48 1.99 8.7 4.98 3.63-2.08L12.5 2.13zM6.1 5.27 3.65 6.67 12 11.45l3.08-1.76L6.1 5.27zM3 8.4v7.6a2 2 0 0 0 1 1.73l7 4V12.6L3 8.4zM21 8.4l-8 4.2v8.8l1.2-.68V12.8L21 9.15V8.4z", fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M18 13v4M16 15h4M16 20h4", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.25, strokeLinecap: "round" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l1.5-.85m-7-16.61 9 5.15M3.29 7 12 12l8.71-5M12 22V12M18 13v4M16 15h4M16 20h4", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "warehouse-rack",
    label: "Warehouse Rack",
    category: "logistics",
    tags: ["warehouse", "shelves", "pallets", "storage", "distribution", "logistics"],
    aliases: ["warehouse-shelves", "pallet-rack"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M6 18h12M6 14h12", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "rect", attrs: { width: 12, height: 12, x: 6, y: 10, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M11.26 3.3a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35V20a2 2 0 0 1-2 2h-2v-2H6v2H4a2 2 0 0 1-2-2V8.35a2 2 0 0 1 1.26-1.85l8-3.2zM6 10v2.5h12V10H6zm0 4v2.5h12V14H6zm0 4v2h12v-2H6z", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35ZM6 18h12M6 14h12", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { width: 12, height: 12, x: 6, y: 10, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M6 18h12M6 14h12", fill: "none", stroke: "#f59e0b", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "rect", attrs: { width: 12, height: 12, x: 6, y: 10, fill: "none", stroke: "#3b82f6", strokeWidth: 2, strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M11.26 3.3a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35V20a2 2 0 0 1-2 2h-2v-2H6v2H4a2 2 0 0 1-2-2V8.35a2 2 0 0 1 1.26-1.85l8-3.2zM6 10v2.5h12V10H6zm0 4v2.5h12V14H6zm0 4v2h12v-2H6z", fill: "url(#icon-grad)", fillRule: "evenodd", clipRule: "evenodd" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M22 8.35V19a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35ZM6 18h12M6 14h12", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { width: 12, height: 12, x: 6, y: 10, rx: 1, fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "order-fulfillment",
    label: "Order Fulfillment",
    category: "logistics",
    tags: ["fulfillment", "packed", "verified", "dispatch", "shipping", "logistics"],
    aliases: ["package-fulfilled", "order-packed"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "m16 16 2 2 4-4", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m7.5 4.27 9 5.15M3.29 7 12 12l8.71-5M12 22V12", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M12.5 2.13a1 1 0 0 0-1 0l-3.48 1.99 8.7 4.98 3.63-2.08L12.5 2.13zM6.1 5.27 3.65 6.67 12 11.45l3.08-1.76L6.1 5.27zM3 8.4v7.6a2 2 0 0 0 1 1.73l7 4V12.6L3 8.4zM21 8.4l-8 4.2v8.8l2-1.14V12.8l6-3.45V8.4z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "m16 16 2 2 4-4", fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "m16 16 2 2 4-4M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14m-7.5-16.32 9 5.15M3.29 7 12 12l8.71-5M12 22V12", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14m-7.5-16.32 9 5.15M3.29 7 12 12l8.71-5M12 22V12", fill: "none", stroke: "#f59e0b", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "m16 16 2 2 4-4", fill: "none", stroke: "#10b981", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M12.5 2.13a1 1 0 0 0-1 0l-3.48 1.99 8.7 4.98 3.63-2.08L12.5 2.13zM6.1 5.27 3.65 6.67 12 11.45l3.08-1.76L6.1 5.27zM3 8.4v7.6a2 2 0 0 0 1 1.73l7 4V12.6L3 8.4zM21 8.4l-8 4.2v8.8l2-1.14V12.8l6-3.45V8.4z", fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "m16 16 2 2 4-4", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "m16 16 2 2 4-4M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14m-7.5-16.32 9 5.15M3.29 7 12 12l8.71-5M12 22V12", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "reverse-logistics",
    label: "Reverse Logistics",
    category: "logistics",
    tags: ["rma", "returns", "refund", "reverse-supply", "parcel", "logistics"],
    aliases: ["rma-return", "parcel-return"],
    variants: {
      outline: [
        { tag: "rect", attrs: { x: 3, y: 11, width: 10, height: 10, rx: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M8 11v4M13 17h3.5a4.5 4.5 0 0 0 0-9H8m3-3L8 8l3 3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M4.5 11H7v3a1 1 0 1 0 2 0v-3h2.5a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 3 19.5v-7A1.5 1.5 0 0 1 4.5 11z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "M13 17h3.5a4.5 4.5 0 0 0 0-9H8m3-3L8 8l3 3", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 3, y: 11, width: 10, height: 10, rx: 1.5, fill: "currentColor", opacity: 0.2 } },
        { tag: "rect", attrs: { x: 3, y: 11, width: 10, height: 10, rx: 1.5, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M8 11v4M13 17h3.5a4.5 4.5 0 0 0 0-9H8m3-3L8 8l3 3", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "rect", attrs: { x: 3, y: 11, width: 10, height: 10, rx: 1.5, fill: "#f59e0b", opacity: 0.2, stroke: "#f59e0b", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M8 11v4", fill: "none", stroke: "#f59e0b", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M13 17h3.5a4.5 4.5 0 0 0 0-9H8m3-3L8 8l3 3", fill: "none", stroke: "#3b82f6", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M4.5 11H7v3a1 1 0 1 0 2 0v-3h2.5a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 3 19.5v-7A1.5 1.5 0 0 1 4.5 11z", fill: "url(#icon-grad)" } },
        { tag: "path", attrs: { d: "M13 17h3.5a4.5 4.5 0 0 0 0-9H8m3-3L8 8l3 3", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      rounded: [
        { tag: "rect", attrs: { x: 3, y: 11, width: 10, height: 10, rx: 2.5, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "path", attrs: { d: "M8 11v4M13 17h3.5a4.5 4.5 0 0 0 0-9H8m3-3L8 8l3 3", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "delivery-exception",
    label: "Delivery Exception",
    category: "logistics",
    tags: ["delay", "failed-delivery", "shipping-alert", "freight", "truck", "logistics"],
    aliases: ["shipping-exception", "delayed-delivery"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2M15 18H9", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 17, cy: 18, r: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 7, cy: 18, r: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M8 8v3M8 14h.01", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M4 4h8a2 2 0 0 1 2 2v12h-4a3.5 3.5 0 0 0-6 0H3a1 1 0 0 1-1-1V6a2 2 0 0 1 2-2zm4 3a1 1 0 0 0-1 1v3a1 1 0 1 0 2 0V8a1 1 0 0 0-1-1zm0 6.2a1 1 0 1 0 0 2 1 1 0 0 0 0-2z", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd" } },
        { tag: "path", attrs: { d: "M14 8h3.52a1 1 0 0 1 .78.376l3.48 4.35a1 1 0 0 1 .22.624V17a1 1 0 0 1-1 1h-1a3.5 3.5 0 0 0-6 0V8z", fill: "currentColor" } },
        { tag: "circle", attrs: { cx: 7, cy: 18, r: 2, fill: "currentColor" } },
        { tag: "circle", attrs: { cx: 17, cy: 18, r: 2, fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M4 4h8a2 2 0 0 1 2 2v12H2V6a2 2 0 0 1 2-2z", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2M15 18H9M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 17, cy: 18, r: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 7, cy: 18, r: 2, fill: "none", stroke: "currentColor", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M8 8v3M8 14h.01", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2M15 18H9M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14", fill: "none", stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 17, cy: 18, r: 2, fill: "none", stroke: "#64748b", strokeWidth: 2 } },
        { tag: "circle", attrs: { cx: 7, cy: 18, r: 2, fill: "none", stroke: "#64748b", strokeWidth: 2 } },
        { tag: "path", attrs: { d: "M8 8v3M8 14h.01", fill: "none", stroke: "#ef4444", strokeWidth: 2.25, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M4 4h8a2 2 0 0 1 2 2v12h-4a3.5 3.5 0 0 0-6 0H3a1 1 0 0 1-1-1V6a2 2 0 0 1 2-2zm4 3a1 1 0 0 0-1 1v3a1 1 0 1 0 2 0V8a1 1 0 0 0-1-1zm0 6.2a1 1 0 1 0 0 2 1 1 0 0 0 0-2z", fill: "url(#icon-grad)", fillRule: "evenodd", clipRule: "evenodd" } },
        { tag: "path", attrs: { d: "M14 8h3.52a1 1 0 0 1 .78.376l3.48 4.35a1 1 0 0 1 .22.624V17a1 1 0 0 1-1 1h-1a3.5 3.5 0 0 0-6 0V8z", fill: "url(#icon-grad)" } },
        { tag: "circle", attrs: { cx: 7, cy: 18, r: 2, fill: "url(#icon-grad)" } },
        { tag: "circle", attrs: { cx: 17, cy: 18, r: 2, fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2M15 18H9M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 17, cy: 18, r: 2, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "circle", attrs: { cx: 7, cy: 18, r: 2, fill: "none", stroke: "currentColor", strokeWidth: 2.25 } },
        { tag: "path", attrs: { d: "M8 8v3M8 14h.01", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round" } },
      ],
    },
  },
  {
    name: "barcode-scanner",
    label: "Barcode Scanner",
    category: "logistics",
    tags: ["barcode", "sku", "scanner", "pos", "inventory", "logistics"],
    aliases: ["scan-barcode", "sku-scan"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M8 7v10M12 7v10M16 7v10", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 6.75, y: 7, width: 2.5, height: 10, rx: 1, fill: "currentColor" } },
        { tag: "rect", attrs: { x: 10.75, y: 7, width: 2.5, height: 10, rx: 1, fill: "currentColor" } },
        { tag: "rect", attrs: { x: 14.75, y: 7, width: 2.5, height: 10, rx: 1, fill: "currentColor" } },
      ],
      duotone: [
        { tag: "rect", attrs: { x: 5.5, y: 6, width: 13, height: 12, rx: 1.5, fill: "currentColor", opacity: 0.16 } },
        { tag: "path", attrs: { d: "M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M8 7v10M12 7v10M16 7v10", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2", fill: "none", stroke: "#3b82f6", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M8 7v10M12 7v10M16 7v10", fill: "none", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M5 12h14", fill: "none", stroke: "#ef4444", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "rect", attrs: { x: 6.75, y: 7, width: 2.5, height: 10, rx: 1, fill: "url(#icon-grad)" } },
        { tag: "rect", attrs: { x: 10.75, y: 7, width: 2.5, height: 10, rx: 1, fill: "url(#icon-grad)" } },
        { tag: "rect", attrs: { x: 14.75, y: 7, width: 2.5, height: 10, rx: 1, fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M3 7V5.5A2.5 2.5 0 0 1 5.5 3H7M17 3h1.5A2.5 2.5 0 0 1 21 5.5V7M21 17v1.5a2.5 2.5 0 0 1-2.5 2.5H17M7 21H5.5A2.5 2.5 0 0 1 3 18.5V17M8 7v10M12 7v10M16 7v10", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
];
