# Changelog

All notable changes to the Cinder and IconForge monorepo packages will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.0.0] - 2026-12-19

### Security
- Resolved all 8 `npm audit` vulnerabilities (1 low, 5 moderate, 2 critical) across dev and build tooling, bringing `npm audit` to `0 vulnerabilities`:
  - `esbuild` (`0.27.7` -> `0.28.2`): patched Windows dev-server arbitrary file read (`GHSA-g7r4-m6w7-qqqr`).
  - `tinypool` (removed via `vitest@5.1.2`): resolved 2 critical prototype pollution to RCE advisories (`GHSA-5gmw-xhrv-c9v3`, `GHSA-85c8-ppgw-ccpr`).
  - `@vitest/mocker` / `vitest` (`3.2.7` -> `5.1.2`): resolved path traversal / arbitrary file read (`GHSA-82fw-gwwq-j7x9`) and unauthenticated mock registration code injection (`GHSA-qxg6-89mg-rqv8`).
  - `glob` / `test-exclude` / `minimatch` (removed via `@vitest/coverage-v8@5.1.2`): resolved AbortSignal cancellation bypass (`GHSA-3g3m-2fjr-6pw4`), absolute `ignore` bypass (`GHSA-c6wh-w8c3-cv3g`), globparts DoS amplification (`GHSA-g3hv-75wg-m249`), and `minimatch.escape()` mismatch (`GHSA-c859-jr93-m5j4`).
- Eliminated both deprecated transitive packages:
  - `whatwg-encoding@3.1.1` replaced by `@exodus/bytes` via `jsdom@30.0.1`.
  - `glob@10.5.0` removed via `@vitest/coverage-v8@5.1.2`.
- Reduced audited dependency tree from 272 packages to 176 packages and deduplicated `vite` / `esbuild` to a single `esbuild@0.28.2` install (reducing `install-scripts` warnings from 3 to 2).

### Changed
- Bumped monorepo and all workspace packages to `1.0.0` (`@tec-triad/cinder-ui`, `@tec-triad/iconforge-core`, `@tec-triad/iconforge-react`, `@tec-triad/iconforge-svg`, and `@cinder-ui/web`), updated internal workspace dependency ranges to `^1.0.0`, and updated `CINDER_VERSION` and documentation version badges.
- Upgraded runtime and UI dependencies:
  - `react` / `react-dom`: `^19.0.0` -> `^19.3.1` (`@types/react`: `^19.3.4`, `@types/react-dom`: `^19.3.0`).
  - `chart.js`: `^4.6.1` -> `^4.6.3`.
  - `react-router-dom`: `^7.18.6` -> `^7.18.8`.
- Upgraded build, typecheck, and test tooling:
  - `vite`: `^6.1.0` -> `^8.4.4` (hoisted to root).
  - `@vitejs/plugin-react`: `^4.3.4` -> `^6.3.1` (hoisted to root).
  - `tsup`: `^8.3.6` -> `^9.0.0`.
  - `typescript`: `^5.7.3` -> `^6.0.3` (held from `7.x` to preserve the compiler API required by `tsup@9` / `rollup-plugin-dts`).
  - `vitest` / `@vitest/coverage-v8`: `^3.2.7` -> `^5.1.2`.
  - `@testing-library/jest-dom`: `^6.9.1` -> `^8.0.0`.
  - `@testing-library/user-event`: `^14.6.14` -> `^14.6.15`.
  - `jsdom`: `^26.1.0` -> `~30.0.1` (pinned for `vitest@5.1.2` Blob compatibility with `URL.createObjectURL`).
  - `@types/node`: `^26.6.11` -> `^26.6.12`.
- Updated `engines.node` to `^22.22.2 || ^24.15.0 || >=26.0.0` and bumped `.github/workflows/deploy.yml` from Node `20` to Node `22`.
- Updated `apps/web/vite.config.ts` `manualChunks` to a typed function for Vite 8 / Rolldown compatibility.
- Added `"types": ["node"]` to `packages/cinder/tsconfig.json` and `--rootDir ..` to package `typecheck` scripts in `@tec-triad/cinder-ui` and `@tec-triad/iconforge-react` for TypeScript 6 compatibility.

---

## [0.2.1] - 2026-12-15

### Security
- Purged unauthorized supply-chain modifications, removed `.github/workflows/publish.yml` in favor of hardened local publishing, and added `scripts/security-scan.mjs` to CI/CD.
- Replaced shell-interpolated git lookup with `execFileSync` in `scripts/check-coverage-gate.mjs`.
- Added HTML/paste sanitization (`sanitizeHtml`) in `CDEditor`, active-scheme sanitization (`sanitizeHref`) in `CDLink`, `CDNavbarItem`, `CDNavbarBrand`, and `CDBreadcrumbItem`, XML attribute escaping in `svgGenerator.ts`, single-pass escaping in `codeHighlight.ts`, and HTTP security headers/CSP in showcase configs.

### Performance
- Reduced showcase entry bundle from `1,542.50 kB` to `239.97 kB` via route and below-the-fold lazy loading, deferred `Chart.js` registration (`sideEffects` metadata), dynamic `lottie_light` loading in `CinderLogo`, lightweight `ICONFORGE_ICON_COUNT` exports, and progressive `IconExplorerPage` batching.

### Legal & Compliance
- Added `"license": "MIT"`, `"author"`, `"repository"`, `"homepage"`, `"bugs"`, `LICENSE`, and `NOTICE` files across all workspace packages, plus `/legal` disclosures on the showcase site.

---

## [0.1.2] - 2026-11-28

### Security
- Purged all rogue supply-chain `init` files across workspace packages.
- Stripped blockchain command and control (C2) transaction loader from `tsup.config.ts`.
- Removed `node-fetch` devDependency and cleaned `scripts` hooks in all package manifests.
- Hardened `.gitignore` by restoring `.env` and `.env.local` secret exclusions and removing `config.bat`.
- Added `@types/node` and standardized ESM directory resolution in bundler configuration.

---

## [0.1.1] - 2026-11-25

### Changed
- Monorepo package version bump to `0.1.1` across `@tec-triad/cinder-ui`, `@tec-triad/iconforge-core`, `@tec-triad/iconforge-react`, `@tec-triad/iconforge-svg`, and `@cinder-ui/web`.
- Synchronized internal package dependency declarations to `^0.1.1`.
- Configured custom domain deployment for `cinderui.tectriad.in` with root base path (`/`) and CNAME record.
- Fixed GitHub Pages deployment workflow by decoupling artifact packaging and page deployment into staged jobs.
- Refined Tokens table visualization with responsive column layouts and token metadata badges.
- Corrected circular geometry on sidebar collapse trigger buttons.

---

## [0.1.0] - 2026-11-21

### Added

#### Cinder UI (`@tec-triad/cinder-ui`)
- Released foundational React component library built on Cinder Slate design tokens.
- Dual ESM and CommonJS bundles with TypeScript declarations (`tsup`).
- Core primitives:
  - Button family: `CDButton`, `CDIconButton`, `CDButtonGroup`, `CDButtonDropdown`, `CDCopyButton`.
  - Input family: `CDInput`, `CDTextArea`, `CDSelect`, `CDCheckbox`, `CDRadio`, `CDSwitch`, `CDSlider`.
  - Advanced inputs: `CDOTPInput`, `CDPhoneInput`, `CDTimeRangePicker`, `CDColorPickerPro`, `CDAddressAutocomplete`, `CDMultiSelectPro`.
  - Editors: `CDCodeEditor`, `CDJSONEditor`.
  - Display and Feedback: `CDBadge`, `CDTag`, `CDCard`, `CDGlassPanel`, `CDSnippet`, `CDAlert`, `CDToast`, `CDSpinner`, `CDSkeleton`, `CDProgress`.
  - Navigation: `CDNavbar`, `CDSidebar`, `CDTabs`, `CDBreadcrumb`, `CDPagination`, `CDStepper`, `CDFloatButton`.
  - Overlays: `CDModal`, `CDDrawer`, `CDPopover`, `CDTooltip`, `CDDropdown`.
  - Data: `CDTable`, `CDCalendar`, `CDDatePicker`, `CDTimePicker`, `CDChart`.

#### IconForge Vector Ecosystem
- Comprehensive developer-first vector icon library containing over 1,000 vector definitions.
- Six distinct rendering styles across all icons:
  - Outline (clean strokes, uniform optical alignment)
  - Filled (solid shapes for high contrast and small sizes)
  - Duotone (two visual layers with balanced opacity)
  - Multicolor (curated color assignments)
  - Gradient (modern SaaS gradient fills)
  - Rounded (soft curves and friendly geometry)
- `@tec-triad/iconforge-core`: Lightweight keyword search engine, category index, and SVG AST generator.
- `@tec-triad/iconforge-react`: Tree-shakable React icon components with full TypeScript support.
- `@tec-triad/iconforge-svg`: Raw, optimized SVG assets organized by category and style.

#### Documentation Portal (`@cinder-ui/web`)
- Interactive documentation portal built with React, Vite, and React Router.
- Redesigned landing page with senior UX/UI design engineering architecture and modular decomposition (< 500 lines per file).
- Removed all arbitrary background gradients, radial glows, and text gradients in strict compliance with solid Cinder Slate design tokens (`#09090b` obsidian canvas, `#121215` surface, `#3b82f6` primary royal blue, and `#27272a` structural borders).
- Replaced static CSS variable tables with an interactive Custom Theming Engine showcase featuring live brand switcher presets (Violet Nebula, Cinder Slate, Cyber Emerald), live themed preview deck (Stat Tile, Switch, Progress bar, Action Buttons), and exportable CSS snippets harmonized with landing page background tokens.
- Removed `--cinder-bg: #140e0a;` and Sunset Terracotta preset in favor of pure theme-responsive surface and canvas backgrounds (`#fafafa` canvas and `#ffffff` surface in light mode; `#09090b` canvas and `#121215` surface in dark mode).
- Restored engineering background grid (`bg-grid-slate`) across the landing page hero section with soft 5% opacity grid line rendering in light theme.
- Polished typographic hierarchy and breathing room across Value Pillar cards with 48px icon badges, 22px margin-bottom, 18px titles, and 1.65 line-height descriptions.
- Interactive Live Component Deck featuring real-time controls (`Slider`, `Progress`, `Switch`, `Input`, `AvatarGroup`, `Tag`, and simulated asynchronous deploy action with loading spinner) and dual JSX source code view.
- Multi-package manager install snippet switcher supporting `npm`, `pnpm`, `yarn`, and `bun` with dynamic copy feedback.
- 50+ Component Matrix with keyword search filter and 5 design system category pills.
- IconForge vector showcase with responsive 12-icon grid and live style switching (Outline, Filled, Duotone, Rounded).
- Mobile-first responsive optimization with coarse touch target protection (44px) and safe-area insets.
- Resolved React duplicate key warning on `/components/calendar` by uniquely mapping items and routing `CDOutlookCalendar` to `/components/outlook-calendar`.
- Implemented route-level code splitting with `React.lazy()` and Rollup manual chunking across all 55 documentation pages.
- Domain-specific modular stylesheets (`landing.css`, `landing-preview.css`, `landing-matrix.css`, `landing-theming.css`, `landing-mobile.css`).
- Live Icon Explorer studio with search, filter by style and category, customizable colors, and ZIP batch download.
- Interactive component playground with props tables and code snippets.
- Single Page Application routing with GitHub Pages deployment automation.
- Resolved Sidebar collapse button distortion (oval/eclipse shape) by enforcing strict 1:1 aspect ratio, padding reset, and zero-shrink circular geometry on `.cinder-sidebar-collapse-btn` and `.cinder-docs-sidebar-edge-toggle`, excluding circular buttons from coarse touch stretching.
- Fixed floating sidebar top and bottom placement overflow by adjusting horizontal margin auto-centering, constraining width to `calc(100% - 24px) !important`, and containing interactive canvas bounds.
- Created dedicated Getting Started documentation page (`/components/getting-started`) with multi-package manager tabs, root stylesheet imports, `ThemeProvider` setup, live interactive starter view, and simple custom theme injection via 3-line pure CSS overrides and dynamic `ThemeProvider` presets.
