import type { IconDefinition } from "../types";
import { createTechIcons, type TechIconSpec } from "./tech-builder";

const VCS_SPECS: readonly TechIconSpec[] = [
  {
    name: "git",
    label: "Git",
    category: "vcs",
    tags: ["scm", "version-control", "commits", "branches"],
    aliases: ["git-scm"],
    brandColor: "#f05032",
    filledMode: "bold",
    outline: [
      {
        tag: "path",
        attrs: {
          d: "M13.446 2.6l7.955 7.954a2.045 2.045 0 0 1 0 2.892l-7.955 7.955a2.045 2.045 0 0 1 -2.892 0l-7.955 -7.955a2.045 2.045 0 0 1 0 -2.892l7.955 -7.955a2.045 2.045 0 0 1 2.892 0z",
        },
      },
      { tag: "circle", attrs: { cx: 12, cy: 8, r: 1.4 } },
      { tag: "circle", attrs: { cx: 12, cy: 16, r: 1.4 } },
      { tag: "circle", attrs: { cx: 16, cy: 12, r: 1.4 } },
      { tag: "path", attrs: { d: "M8.6 4.6 11 7M12 9.4v5.2M13 9l2 2" } },
    ],
    filled: [
      {
        tag: "path",
        attrs: {
          d: "M13.446 2.6l7.955 7.954a2.045 2.045 0 0 1 0 2.892l-7.955 7.955a2.045 2.045 0 0 1 -2.892 0l-7.955 -7.955a2.045 2.045 0 0 1 0 -2.892l7.955 -7.955a2.045 2.045 0 0 1 2.892 0z",
          fill: "currentColor",
          stroke: "none",
          opacity: 0.18,
        },
      },
      {
        tag: "path",
        attrs: {
          d: "M13.446 2.6l7.955 7.954a2.045 2.045 0 0 1 0 2.892l-7.955 7.955a2.045 2.045 0 0 1 -2.892 0l-7.955 -7.955a2.045 2.045 0 0 1 0 -2.892l7.955 -7.955a2.045 2.045 0 0 1 2.892 0z",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: 2.4,
          strokeLinecap: "round",
          strokeLinejoin: "round",
        },
      },
      {
        tag: "path",
        attrs: {
          d: "M8.6 4.6 11.2 7.2M12 9.5v5M12.8 8.8l2.4 2.4",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: 2.5,
          strokeLinecap: "round",
          strokeLinejoin: "round",
        },
      },
      { tag: "circle", attrs: { cx: 12, cy: 8, r: 2, fill: "currentColor" } },
      { tag: "circle", attrs: { cx: 12, cy: 16, r: 2, fill: "currentColor" } },
      { tag: "circle", attrs: { cx: 16, cy: 12, r: 2, fill: "currentColor" } },
    ],
  },
  {
    name: "forgejo",
    label: "Forgejo",
    category: "vcs",
    tags: ["forge", "self-hosted", "git"],
    aliases: ["forgejo-org"],
    brandColor: "#fb923c",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M7.5 18.5V7a3 3 0 0 1 3-3h5.5M7.5 12.5h6.5a3 3 0 0 0 3-3V4.5" } },
      { tag: "circle", attrs: { cx: 7.5, cy: 19, r: 1.8 } },
      { tag: "circle", attrs: { cx: 17, cy: 4.8, r: 1.5 } },
    ],
  },
  {
    name: "azure-repos",
    label: "Azure Repos",
    category: "vcs",
    tags: ["azure", "git", "tfvc", "microsoft"],
    aliases: ["ado-repos"],
    brandColor: "#0078d7",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M6.5 6.5v10.5M17.5 7.5v8.5" } },
      { tag: "circle", attrs: { cx: 6.5, cy: 19, r: 1.8 } },
      { tag: "circle", attrs: { cx: 6.5, cy: 4.8, r: 1.8 } },
      { tag: "circle", attrs: { cx: 17.5, cy: 5.5, r: 1.8 } },
      { tag: "path", attrs: { d: "M6.5 12h8a3 3 0 0 0 3-3" } },
    ],
  },
  {
    name: "sourcehut",
    label: "SourceHut",
    category: "vcs",
    tags: ["srht", "mailing-list", "git", "minimal"],
    aliases: ["sr-ht"],
    brandColor: "#64748b",
    filledMode: "bold",
    outline: [
      { tag: "circle", attrs: { cx: 12, cy: 12, r: 8.5 } },
      { tag: "circle", attrs: { cx: 12, cy: 12, r: 3.8 } },
    ],
  },
  {
    name: "gitpod",
    label: "Gitpod",
    category: "vcs",
    tags: ["cde", "cloud-ide", "workspaces"],
    aliases: ["gitpod-io"],
    brandColor: "#ffae33",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "m12 3 7.5 4.3v9.4L12 21l-7.5-4.3V7.3L12 3z" } },
      { tag: "path", attrs: { d: "M12 12h4.2v2.8L12 17.2l-4.2-2.4V9.2L12 6.8l4.2 2.4" } },
    ],
  },
  {
    name: "codesandbox",
    label: "CodeSandbox",
    category: "vcs",
    tags: ["sandbox", "cloud-ide", "react", "preview"],
    aliases: ["csb"],
    brandColor: "#64748b",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M20 7.5v9l-8 4.8-8-4.8v-9L12 2.7l8 4.8z" } },
      { tag: "path", attrs: { d: "M12 12v9.3M12 12l8-4.5M12 12 4 7.5M15 5.5l2.8 1.7" } },
    ],
  },
  {
    name: "stackblitz",
    label: "StackBlitz",
    category: "vcs",
    tags: ["webcontainers", "browser-ide", "vite"],
    aliases: ["webcontainers"],
    brandColor: "#1389fd",
    outline: [
      { tag: "path", attrs: { d: "M13.5 3.5 5.5 13.5h5.5L9.5 20.5l9-10H13l.5-7z" } },
    ],
  },
  {
    name: "replit",
    label: "Replit",
    category: "vcs",
    tags: ["cloud-ide", "ghostwriter", "deployments"],
    aliases: ["repl-it"],
    brandColor: "#f26207",
    filledMode: "solid",
    outline: [
      { tag: "rect", attrs: { x: 4.5, y: 3.5, width: 7.5, height: 5.5, rx: 1.5 } },
      { tag: "rect", attrs: { x: 12, y: 9.25, width: 7.5, height: 5.5, rx: 1.5 } },
      { tag: "rect", attrs: { x: 4.5, y: 15, width: 7.5, height: 5.5, rx: 1.5 } },
    ],
  },
  {
    name: "sourcegraph",
    label: "Sourcegraph",
    category: "vcs",
    tags: ["code-search", "cody", "intelligence"],
    aliases: ["cody"],
    brandColor: "#ff5543",
    secondaryColor: "#a112ff",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M12 3.5v17M4.5 7.5l15 9M19.5 7.5l-15 9" } },
    ],
  },
];

export const TECH_VCS_ICONS: IconDefinition[] = createTechIcons(VCS_SPECS);
