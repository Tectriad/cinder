export type ReleaseChangeKind = "feature" | "improvement" | "fix" | "breaking";

export interface ReleaseChangeItem {
  readonly kind: ReleaseChangeKind;
  readonly title: string;
  readonly summary: string;
  readonly href?: string;
  readonly linkLabel?: string;
  readonly packages?: readonly string[];
}

export interface ReleaseNoteEntry {
  readonly version: string;
  readonly date: string;
  readonly title: string;
  readonly summary: string;
  readonly isLatest?: boolean;
  readonly highlights: readonly string[];
  readonly changes: readonly ReleaseChangeItem[];
}

/**
 * Append new releases at the top of `RELEASE_NOTES` as each version ships.
 */
export const RELEASE_NOTES: readonly ReleaseNoteEntry[] = [
  {
    version: "0.2.0",
    date: "2026-12-02",
    title: "AI Prompt Composer & IconForge Explorer Revamp",
    summary:
      "Introduces the CDPromptInput AI chat composer, a streamlined full-width IconForge Explorer with slide-out filter drawer, and a curated geometric vector icon library.",
    isLatest: true,
    highlights: [
      "New CDPromptInput component with attachments, model picker, MCP connections, and token meter",
      "Full-width IconForge grid with sticky search and slide-out Filters & Appearance drawer",
      "449 geometric icons (2,694 SVGs) including 16 new Academic & Exam ERP icons",
    ],
    changes: [
      {
        kind: "feature",
        title: "CDPromptInput AI Chat Composer",
        summary:
          "Added an accessible, mobile-responsive AI chat prompt component supporting drag-and-drop and pasted file attachments, body-portaled model selection, MCP server connection toggles with error reconnect, live context token budget ring, and streaming stop control.",
        href: "/components/prompt-input",
        linkLabel: "View PromptInput Docs",
        packages: ["@tec-triad/cinder-ui", "@cinder-ui/web"],
      },
      {
        kind: "feature",
        title: "Academics & Exams ERP Icon Suite",
        summary:
          "Added 16 structured vector icons for school and university ERP workflows including Academics, Campus Building, Exam Paper, Exam Schedule, Gradebook, Certificate, Academic Award, Student ID, Attendance Check, Timetable, and Grading Rubric.",
        href: "/icons",
        linkLabel: "Explore Academic Icons",
        packages: ["@tec-triad/iconforge-core", "@tec-triad/iconforge-react", "@tec-triad/iconforge-svg"],
      },
      {
        kind: "improvement",
        title: "IconForge Explorer Drawer & Sticky Search",
        summary:
          "Replaced the fixed left category sidebar and multi-row toolbar with a sticky single-row search header paired with a slide-out CDDrawer housing style variants, size and stroke sliders, colors, domain collections, and searchable categories in a grid-only layout.",
        href: "/icons",
        linkLabel: "Open IconForge Explorer",
        packages: ["@cinder-ui/web"],
      },
      {
        kind: "improvement",
        title: "Clean Geometric SVG Icon Curation",
        summary:
          "Removed complex multi-bezier, mascot, and boxed-monogram tech icons so every remaining icon adheres to crisp 24x24 geometric construction across Outline, Filled, Duotone, Multicolor, Gradient, and Rounded variants.",
        href: "/icons",
        linkLabel: "Browse 433 Icons",
        packages: [
          "@tec-triad/iconforge-core",
          "@tec-triad/iconforge-react",
          "@tec-triad/iconforge-svg",
        ],
      },
    ],
  },
];
