import type { IconDefinition } from "../types";
import { createTechIcons, type TechIconSpec } from "./tech-builder";

const IDE_SPECS: readonly TechIconSpec[] = [
  {
    name: "vscode",
    label: "VS Code",
    category: "ides",
    tags: ["microsoft", "editor", "ide", "typescript"],
    aliases: ["visual-studio-code"],
    brandColor: "#007acc",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M16 3.5 20.5 6.2v11.6L16 20.5 6.2 11.8 3.5 13.8V10.2l2.7 2L16 3.5z" } },
      { tag: "path", attrs: { d: "m10.5 16.5 4.5-4.5-4.5-4.5" } },
    ],
  },
  {
    name: "visual-studio",
    label: "Visual Studio",
    category: "ides",
    tags: ["microsoft", "dotnet", "ide", "cpp"],
    aliases: ["vs-ide"],
    brandColor: "#8661c5",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M16.5 3.5v17l4-2V5.5l-4-2z" } },
      { tag: "path", attrs: { d: "M4 8.5 16.5 17M4 15.5 16.5 7M4 8.5l2.8 3.5L4 15.5v-7z" } },
    ],
  },
  {
    name: "cursor",
    label: "Cursor",
    category: "ides",
    tags: ["ai-ide", "copilot", "editor"],
    aliases: ["cursor-ide"],
    brandColor: "#38bdf8",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "m12 3 7.5 4.5v9L12 21l-7.5-4.5v-9L12 3z" } },
      { tag: "path", attrs: { d: "m8.5 8.5 3.5 7.5 1.8-3 3.2-1.5-8.5-3z" } },
    ],
  },
  {
    name: "vim",
    label: "Vim",
    category: "ides",
    tags: ["terminal", "editor", "vi", "modal"],
    aliases: ["vim-editor"],
    brandColor: "#019733",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "m12 3 9 9-9 9-9-9 9-9z" } },
      { tag: "path", attrs: { d: "m8.5 8.5 3.5 7.5 4-7.5" } },
    ],
  },
  {
    name: "neovim",
    label: "Neovim",
    category: "ides",
    tags: ["nvim", "lua", "terminal", "editor"],
    aliases: ["nvim"],
    brandColor: "#57a143",
    secondaryColor: "#3b82f6",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M5 18.5V5.5l4 4v9l-4-4zM19 5.5v13l-4-4v-9l4 4z" } },
      { tag: "path", attrs: { d: "m9 9.5 6 5" } },
    ],
  },
  {
    name: "colab",
    label: "Colab",
    category: "ides",
    tags: ["google-colab", "notebooks", "gpu", "python"],
    aliases: ["google-colab"],
    brandColor: "#f9ab00",
    secondaryColor: "#ea580c",
    filledMode: "bold",
    outline: [
      { tag: "path", attrs: { d: "M10.5 7.5a4.5 4.5 0 1 0 0 9" } },
      { tag: "path", attrs: { d: "M13.5 7.5a4.5 4.5 0 1 1 0 9" } },
    ],
  },
];

export const TECH_IDE_ICONS: IconDefinition[] = createTechIcons(IDE_SPECS);
