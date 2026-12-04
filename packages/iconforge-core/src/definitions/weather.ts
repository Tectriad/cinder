import type { IconDefinition } from "../types";

export const WEATHER_ICONS: IconDefinition[] = [
  {
    name: "cloud",
    label: "Cloud",
    category: "weather",
    tags: ["overcast", "sky", "forecast", "storage", "weather"],
    aliases: ["overcast"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M17.5 20H9a8 8 0 1 1 7.26-11.34A5.5 5.5 0 1 1 17.5 20z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z", fill: "currentColor", opacity: 0.25 } },
        { tag: "path", attrs: { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z", fill: "#dbeafe", stroke: "#3b82f6", strokeWidth: 2, strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M17.5 20H9a8 8 0 1 1 7.26-11.34A5.5 5.5 0 1 1 17.5 20z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M17.5 19H9a6.8 6.8 0 1 1 6.5-8.8h2a4.4 4.4 0 1 1 0 8.8z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "cloud-rain",
    label: "Rain Cloud",
    category: "weather",
    tags: ["rain", "shower", "storm", "precipitation", "wet"],
    aliases: ["rain", "shower"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M4 14.9A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M16 14v6M8 14v6M12 16v6", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M17.5 17H9a7.5 7.5 0 1 1 6.8-10.6A5 5 0 0 1 17.5 17z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "M16 18.5v2.5M8 18.5v2.5M12 19v3", fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M4 14.9A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.24H4V14.9z", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M4 14.9A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.24M16 14v6M8 14v6M12 16v6", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M4 14.9A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.24", fill: "#e2e8f0", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M16 14v6M8 14v6M12 16v6", fill: "none", stroke: "#3b82f6", strokeWidth: 2.2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M4 14.9A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.24M16 14v6M8 14v6M12 16v6", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.2, strokeLinecap: "round" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M4 14.9A6.8 6.8 0 1 1 15.5 8h2a4.4 4.4 0 0 1 2.5 8M16 14.5v5.5M8 14.5v5.5M12 16.5V22", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
    },
  },
  {
    name: "cloud-lightning",
    label: "Thunderstorm",
    category: "weather",
    tags: ["storm", "thunder", "lightning", "severe", "bolt"],
    aliases: ["thunderstorm", "storm"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M6 16.33A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.97", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M13 12l-3 5h4l-3 5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M17.5 17h-1.8l1.2-2a1 1 0 0 0-.86-1.5H13.5l1.36-2.26a1 1 0 0 0-1.72-1.03L9.14 17H6a7.5 7.5 0 1 1 9.8-10.6A5 5 0 0 1 17.5 17z", fill: "currentColor" } },
        { tag: "path", attrs: { d: "M13 12l-3 5h4l-3 5", fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M6 16.33A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.97H6z", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M6 16.33A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.97M13 12l-3 5h4l-3 5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M6 16.33A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.97", fill: "#e2e8f0", stroke: "#64748b", strokeWidth: 2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M13 12l-3 5h4l-3 5", fill: "none", stroke: "#f59e0b", strokeWidth: 2.3, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M6 16.33A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.97M13 12l-3 5h4l-3 5", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M6 16.2A6.8 6.8 0 1 1 15.5 8h2a4.4 4.4 0 0 1 .5 8.8M13 12l-3 5h4l-3 5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "wind",
    label: "Wind Breeze",
    category: "weather",
    tags: ["air", "breeze", "airflow", "gust", "climate"],
    aliases: ["breeze", "airflow"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M12.8 19.6A2 2 0 1 0 14 16H2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M17.5 8a2.5 2.5 0 1 1 2 4H2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
        { tag: "path", attrs: { d: "M9.8 4.4A2 2 0 1 1 11 8H2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M12.8 19.6A2 2 0 1 0 14 16H2M17.5 8a2.5 2.5 0 1 1 2 4H2M9.8 4.4A2 2 0 1 1 11 8H2", fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round" } },
      ],
      duotone: [
        { tag: "circle", attrs: { cx: 12, cy: 12, r: 8, fill: "currentColor", opacity: 0.14 } },
        { tag: "path", attrs: { d: "M12.8 19.6A2 2 0 1 0 14 16H2M17.5 8a2.5 2.5 0 1 1 2 4H2M9.8 4.4A2 2 0 1 1 11 8H2", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M17.5 8a2.5 2.5 0 1 1 2 4H2", fill: "none", stroke: "#3b82f6", strokeWidth: 2.2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M9.8 4.4A2 2 0 1 1 11 8H2", fill: "none", stroke: "#60a5fa", strokeWidth: 2.2, strokeLinecap: "round" } },
        { tag: "path", attrs: { d: "M12.8 19.6A2 2 0 1 0 14 16H2", fill: "none", stroke: "#06b6d4", strokeWidth: 2.2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M12.8 19.6A2 2 0 1 0 14 16H2M17.5 8a2.5 2.5 0 1 1 2 4H2M9.8 4.4A2 2 0 1 1 11 8H2", fill: "none", stroke: "url(#icon-grad)", strokeWidth: 2.3, strokeLinecap: "round" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M12.8 19.6A2 2 0 1 0 14 16H2.5M17.5 8a2.5 2.5 0 1 1 2 4H2.5M9.8 4.4A2 2 0 1 1 11 8H2.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" } },
      ],
    },
  },
  {
    name: "droplet",
    label: "Water Droplet",
    category: "weather",
    tags: ["water", "humidity", "raindrop", "liquid", "moisture"],
    aliases: ["humidity", "water"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { d: "M12 22a7.5 7.5 0 0 0 7.5-7.5c0-2.2-1.1-4.2-3.2-5.9S12.6 4.4 12 1.8c-.6 2.6-2.2 5.1-4.3 6.8C5.6 10.3 4.5 12.3 4.5 14.5A7.5 7.5 0 0 0 12 22z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z", fill: "currentColor", opacity: 0.25 } },
        { tag: "path", attrs: { d: "M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z", fill: "#3b82f6" } },
        { tag: "path", attrs: { d: "M9 15a3 3 0 0 0 3 3", fill: "none", stroke: "#bfdbfe", strokeWidth: 2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { d: "M12 22a7.5 7.5 0 0 0 7.5-7.5c0-2.2-1.1-4.2-3.2-5.9S12.6 4.4 12 1.8c-.6 2.6-2.2 5.1-4.3 6.8C5.6 10.3 4.5 12.3 4.5 14.5A7.5 7.5 0 0 0 12 22z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M12 22a6.8 6.8 0 0 0 6.8-6.8c0-2-1-3.8-2.9-5.4S12.5 5.8 12 3.3c-.5 2.5-2 4.9-3.9 6.5-1.9 1.6-2.9 3.4-2.9 5.4A6.8 6.8 0 0 0 12 22z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
      ],
    },
  },
  {
    name: "thermometer",
    label: "Thermometer",
    category: "weather",
    tags: ["temperature", "heat", "cold", "climate", "degree"],
    aliases: ["temperature", "temp"],
    variants: {
      outline: [
        { tag: "path", attrs: { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } },
      ],
      filled: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M12 1a3 3 0 0 0-3 3v9.96a5 5 0 1 0 6 0V4a3 3 0 0 0-3-3zm0 19a2.5 2.5 0 0 1-1.25-4.67V7a1.25 1.25 0 1 1 2.5 0v8.33A2.5 2.5 0 0 1 12 20z", fill: "currentColor" } },
      ],
      duotone: [
        { tag: "path", attrs: { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z", fill: "currentColor", opacity: 0.2 } },
        { tag: "path", attrs: { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 17.5, r: 1.5, fill: "currentColor" } },
      ],
      multicolor: [
        { tag: "path", attrs: { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z", fill: "#fef2f2", stroke: "#64748b", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 17.5, r: 2, fill: "#ef4444" } },
        { tag: "line", attrs: { x1: 12, y1: 9, x2: 12, y2: 16, stroke: "#ef4444", strokeWidth: 2.2, strokeLinecap: "round" } },
      ],
      gradient: [
        { tag: "path", attrs: { fillRule: "evenodd", clipRule: "evenodd", d: "M12 1a3 3 0 0 0-3 3v9.96a5 5 0 1 0 6 0V4a3 3 0 0 0-3-3zm0 19a2.5 2.5 0 0 1-1.25-4.67V7a1.25 1.25 0 1 1 2.5 0v8.33A2.5 2.5 0 0 1 12 20z", fill: "url(#icon-grad)" } },
      ],
      rounded: [
        { tag: "path", attrs: { d: "M14 4.2v10.34a4 4 0 1 1-4 0V4.2a2 2 0 0 1 4 0z", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" } },
        { tag: "circle", attrs: { cx: 12, cy: 17.5, r: 1.3, fill: "currentColor" } },
      ],
    },
  },
];
