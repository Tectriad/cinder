import type { IconDefinition } from "../types";
import { createTechIcons, type TechIconSpec } from "./tech-builder";

const TESTING_SPECS: readonly TechIconSpec[] = [
  {
    name: "vitest",
    label: "Vitest",
    category: "testing",
    tags: ["vite", "unit-test", "fast", "typescript"],
    aliases: ["vitest-dev"],
    brandColor: "#729b1b",
    secondaryColor: "#eab308",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M4.5 5.5 12 19.5l7.5-14" } },
      { tag: "path", attrs: { d: "m13.5 5.5-2.3 4.8h2.8l-1.5 4.2" } },
    ],
  },
  {
    name: "chai",
    label: "Chai",
    category: "testing",
    tags: ["assertions", "bdd", "expect", "testing"],
    aliases: ["chaijs"],
    brandColor: "#a30701",
    filledMode: "bold",
    outline: [
      { tag: "circle", attrs: { cx: 12, cy: 12, r: 8.5 } },
      { tag: "path", attrs: { d: "M15 9a4 4 0 1 0 0 6" } },
    ],
  },
  {
    name: "jasmine",
    label: "Jasmine",
    category: "testing",
    tags: ["bdd", "specs", "testing"],
    aliases: ["jasmine-js"],
    brandColor: "#8a4182",
    filledMode: "bold",
    outline: [
      { tag: "circle", attrs: { cx: 12, cy: 12, r: 8.5 } },
      { tag: "path", attrs: { d: "M12 6.5V10M12 14v3.5M6.5 12H10M14 12h3.5" } },
    ],
  },
  {
    name: "k6",
    label: "k6",
    category: "testing",
    tags: ["grafana-k6", "load-testing", "performance"],
    aliases: ["grafana-k6"],
    brandColor: "#7d64ff",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M6.5 4.5v15M13.5 4.5l-5.8 7 5.8 8" } },
      { tag: "circle", attrs: { cx: 16.8, cy: 16, r: 2.3 } },
    ],
  },
  {
    name: "eslint",
    label: "ESLint",
    category: "testing",
    tags: ["linting", "javascript", "typescript", "ast"],
    aliases: ["es-lint"],
    brandColor: "#4b32c3",
    secondaryColor: "#8080f2",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M12 3 19.5 7.5v9L12 21l-7.5-4.5v-9L12 3z" } },
      { tag: "path", attrs: { d: "M12 7.5 16 9.8v4.4L12 16.5 8 14.2V9.8L12 7.5z" } },
    ],
  },
  {
    name: "prettier",
    label: "Prettier",
    category: "testing",
    tags: ["formatter", "code-style", "javascript"],
    aliases: ["prettier-format"],
    brandColor: "#f7b93e",
    secondaryColor: "#56b3b4",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M5 5h10M5 9h14M5 13h8M5 17h12M15 13h4" } },
    ],
  },
];

export const TECH_TESTING_ICONS: IconDefinition[] = createTechIcons(TESTING_SPECS);
