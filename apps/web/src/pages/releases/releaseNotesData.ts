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
    version: "1.0.0",
    date: "2026-12-19",
    title: "1.0.0 Release: Security Fixes & Full Dependency Modernization",
    summary:
      "Resolves all 8 npm audit vulnerabilities (including 2 critical tinypool advisories), removes deprecated transitive dependencies, shrinks the install tree from 272 to 176 packages, and upgrades React, Vite 8, TypeScript 6, tsup 9, Vitest 5, and jsdom 30.",
    isLatest: true,
    highlights: [
      "Zero npm audit vulnerabilities (fixed esbuild, tinypool, vitest, @vitest/mocker, glob, test-exclude, and minimatch)",
      "Removed deprecated whatwg-encoding@3.1.1 and glob@10.5.0 transitive packages",
      "Upgraded Vite 8, @vitejs/plugin-react 6, tsup 9, TypeScript 6, Vitest 5, jsdom 30, React 19.3, Chart.js 4.6.3, and React Router 7.18.8",
      "Deduplicated Vite/esbuild to a single install and updated CI and engines.node to Node 22+",
    ],
    changes: [
      {
        kind: "fix",
        title: "Security Advisories & Deprecations Cleared",
        summary:
          "Patched esbuild (GHSA-g7r4-m6w7-qqqr) and removed vulnerable tinypool, @vitest/mocker, glob, test-exclude, and minimatch versions by upgrading Vitest and @vitest/coverage-v8 to 5.1.2. Replaced whatwg-encoding with @exodus/bytes via jsdom 30.0.1.",
        packages: ["@tec-triad/cinder-ui", "@cinder-ui/web"],
      },
      {
        kind: "improvement",
        title: "Major Toolchain & Runtime Upgrades",
        summary:
          "Upgraded to React 19.3.1, Vite 8.4.4, @vitejs/plugin-react 6.3.1, tsup 9.0.0, TypeScript 6.0.3, Vitest 5.1.2, @testing-library/jest-dom 8.0.0, Chart.js 4.6.3, and React Router 7.18.8, cutting audited packages from 272 to 176.",
        packages: ["@tec-triad/cinder-ui", "@tec-triad/iconforge-core", "@tec-triad/iconforge-react", "@cinder-ui/web"],
      },
      {
        kind: "breaking",
        title: "Minimum Node.js Version Raised",
        summary:
          "Updated engines.node to ^22.22.2 || ^24.15.0 || >=26.0.0 and migrated GitHub Actions deploy workflow to Node 22.",
      },
    ],
  },
  {
    version: "0.2.1",
    date: "2026-12-15",
    title: "Security Hardening, Performance Optimization & Legal Compliance",
    summary:
      "Hardens HTML/URL sanitization, SVG escaping, and CI/CD security checks; reduces the showcase initial bundle by over 80% via lazy loading and tree-shaking; and adds complete MIT package licensing and legal disclosures.",
    highlights: [
      "HTML, paste, and protocol sanitization across CDEditor, CDLink, CDNavbar, and CDBreadcrumb",
      "XML attribute escaping in iconforge-core svgGenerator and single-pass escaping in CDCodeEditor",
      "Main showcase JS bundle cut from 1.54 MB to 240 KB via route, section, Lottie, and Chart.js splitting",
      "Full MIT LICENSE, NOTICE, and package metadata included in all published npm tarballs",
    ],
    changes: [
      {
        kind: "fix",
        title: "XSS & Attribute Sanitization",
        summary:
          "Added sanitizeHtml and sanitizeHref utilities and escaped SVG attributes in svgGenerator.",
        packages: ["@tec-triad/cinder-ui", "@tec-triad/iconforge-core"],
      },
      {
        kind: "improvement",
        title: "Bundle Splitting & Runtime Speed",
        summary:
          "Lazy-loaded HomePage sections, DocsLayout, and Lottie emblem; added sideEffects flags and ICONFORGE_ICON_COUNT for tree-shaking; batched IconForge Explorer cards cleanly.",
        href: "/icons",
        linkLabel: "Open IconForge Explorer",
        packages: ["@tec-triad/cinder-ui", "@tec-triad/iconforge-core"],
      },
      {
        kind: "improvement",
        title: "Licensing & Legal Notice",
        summary:
          "Added NOTICE attributions, per-package LICENSE files, and the /legal disclosure page.",
        href: "/legal",
        linkLabel: "View Legal Notice",
        packages: ["@tec-triad/cinder-ui", "@tec-triad/iconforge-core", "@tec-triad/iconforge-react", "@tec-triad/iconforge-svg"],
      },
    ],
  },
  {
    version: "0.2.0",
    date: "2026-12-04",
    title: "AI Prompt Composer, Timeline, Mobile Polish & IconForge Revamp",
    summary:
      "Introduces CDPromptInput, CDTimeline, responsive mobile wrapping for FormBuilder and FilePicker, mobile navigation drawers across Docs and IconForge Explorer, and a curated 449-icon vector library.",
    highlights: [
      "New CDPromptInput component with attachments, model picker, MCP connections, and token meter",
      "New CDTimeline component supporting vertical, alternate, and horizontal event rails",
      "Mobile-first responsive adaptation for Docs header/sidebar, IconForge Explorer, FilePicker, and FormBuilder wrap",
      "Full-width IconForge grid with sticky search, slide-out filter drawer, and 449 geometric icons (2,694 SVGs)",
    ],
    changes: [
      {
        kind: "feature",
        title: "CDTimeline Chronological Event Rail",
        summary:
          "Added an accessible timeline primitive supporting declarative items array or <CDTimeline.Item> children, left/alternate/right alignments, horizontal milestone strips, solid/outline/soft semantic markers, custom icons, surface cards, and trailing pending indicators.",
        href: "/components/timeline",
        linkLabel: "View Timeline Docs",
        packages: ["@tec-triad/cinder-ui", "@cinder-ui/web"],
      },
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
        title: "CDFormBuilder Wrap Flag & Mobile Responsive Overhaul",
        summary:
          "Added opt-in wrap={true} support to CDFormBuilder so multi-column and horizontal forms stack cleanly on mobile viewports, adapted CDFilePicker dropzones, picture cards, and preview modal for touch devices, added mobile navigation drawers to Docs and IconForge Explorer headers, and dogfooded @tec-triad/iconforge-react icons across all pages.",
        href: "/components/form-builder",
        linkLabel: "View FormBuilder Docs",
        packages: ["@tec-triad/cinder-ui", "@cinder-ui/web"],
      },
      {
        kind: "fix",
        title: "CDTextArea Circular Clear Button Geometry",
        summary:
          "Fixed an issue where coarse-pointer minimum button sizing rules stretched the CDTextArea clear button vertically into an oval shape.",
        href: "/components/textarea",
        linkLabel: "View TextArea Docs",
        packages: ["@tec-triad/cinder-ui", "@cinder-ui/web"],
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
        linkLabel: "Browse 449 Icons",
        packages: [
          "@tec-triad/iconforge-core",
          "@tec-triad/iconforge-react",
          "@tec-triad/iconforge-svg",
        ],
      },
    ],
  },
];
