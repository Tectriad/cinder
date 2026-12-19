# Cinder UI & IconForge Monorepo

> High-performance React component library and vector icon ecosystem built for velocity, strict accessibility, and token-driven design in Cinder Slate.

## Overview

Cinder is an open-source design engineering monorepo containing two core pillars:

1. **`@tec-triad/cinder-ui`**: A foundational React component library built on headless primitives, strict polymorphic TypeScript typing, and token-driven design.
2. **IconForge Vector Ecosystem**: 449 multi-variant vector icons (2,694 styled SVGs across Outline, Filled, Duotone, Multicolor, Gradient, and Rounded styles) spanning UI primitives, SaaS workflows, Academic & Exam ERPs, developer APIs, cybersecurity, AI engineering, programming languages, frameworks, cloud platforms, DevOps, IaC, databases, Web3, and design tools.
   - **`@tec-triad/iconforge-core`**: Core vector registry, search algorithm, and SVG string generation.
   - **`@tec-triad/iconforge-react`**: Tree-shakable React icon components.
   - **`@tec-triad/iconforge-svg`**: Framework-agnostic raw SVG assets.

Documentation Portal: [https://cinderui.tectriad.in/](https://cinderui.tectriad.in/)

---

## Monorepo Packages

| Package | Version | Description |
| :--- | :--- | :--- |
| [`@tec-triad/cinder-ui`](packages/cinder) | `1.0.0` | Accessible React UI component library with Cinder Slate tokens |
| [`@tec-triad/iconforge-core`](packages/iconforge-core) | `1.0.0` | Vector icon registry, geometry generators, and search engine |
| [`@tec-triad/iconforge-react`](packages/iconforge-react) | `1.0.0` | Tree-shakable React icon components across 6 visual styles |
| [`@tec-triad/iconforge-svg`](packages/iconforge-svg) | `1.0.0` | Framework-agnostic raw SVG vector icon assets |
| [`@cinder-ui/web`](apps/web) | Private | Interactive documentation portal and Icon Explorer studio |

---

## Installation

### Cinder UI Components

```bash
npm install @tec-triad/cinder-ui
```

### IconForge React Icons

```bash
npm install @tec-triad/iconforge-react @tec-triad/iconforge-core
```

### Raw SVG Assets

```bash
npm install @tec-triad/iconforge-svg
```

---

## Quick Start

### 1. Using Cinder UI Components

```tsx
import React from "react";
import { ThemeProvider, Button, Card, Badge, Input } from "@tec-triad/cinder-ui";
import "@tec-triad/cinder-ui/styles.css";

export function App(): React.JSX.Element {
  return (
    <ThemeProvider defaultMode="dark">
      <Card>
        <Badge variant="primary">New Release</Badge>
        <Input placeholder="Enter username..." />
        <Button variant="primary">Submit</Button>
      </Card>
    </ThemeProvider>
  );
}
```

### 2. Using IconForge React Icons

```tsx
import React from "react";
import { IconSearch, IconHeart, IconShield, IconSparkles } from "@tec-triad/iconforge-react";

export function IconShowcase(): React.JSX.Element {
  return (
    <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
      {/* Outline (Default) */}
      <IconSearch size={24} color="#3b82f6" strokeWidth={2} />

      {/* Filled */}
      <IconHeart size={24} variant="filled" color="#ef4444" />

      {/* Duotone */}
      <IconShield size={24} variant="duotone" color="#10b981" secondaryColor="#6ee7b7" />

      {/* Gradient */}
      <IconSparkles size={24} variant="gradient" />
    </div>
  );
}
```

---

## Design System Tokens: Cinder Slate

Cinder Slate provides dark (default) and light themes with consistent semantic tokens:

| Token | Semantic Role | Dark Value | Light Value |
| :--- | :--- | :--- | :--- |
| `--cinder-bg` | Canvas Background | `#09090b` | `#fafafa` |
| `--cinder-surface` | Elevated Surface | `#121215` | `#ffffff` |
| `--cinder-surface-hover` | Hover Surface | `#1a1a1f` | `#f4f4f5` |
| `--cinder-border` | Subtle Border | `#27272a` | `#e4e4e7` |
| `--cinder-primary` | Brand Action | `#3b82f6` | `#2563eb` |
| `--cinder-primary-hover` | Action Hover | `#2563eb` | `#1d4ed8` |
| `--cinder-text` | Primary Text | `#fafafa` | `#09090b` |
| `--cinder-muted` | Muted Text | `#a1a1aa` | `#71717a` |

---

## Local Development

```bash
# Install all dependencies across monorepo workspaces
npm install

# Start documentation showcase and Icon Explorer
npm run dev

# Build all packages in topological order
npm run build:packages

# Run security scan and typecheck all workspaces
npm run security:scan
npm run typecheck

# Run full test suite with coverage and baseline gate
npm run test:coverage
npm run coverage:gate

# Full monorepo production build
npm run build
```

---

## Publishing Packages

Packages are published manually in dependency order (`iconforge-core` -> `iconforge-svg` -> `iconforge-react` -> `cinder-ui`) from a clean maintainer machine with npm Two-Factor Authentication (2FA) enabled for write actions.

### 1. Authenticate and Check Account
```bash
npm login
npm whoami
```

### 2. Verify Version Numbers and Dry Run
Ensure the target version is synchronized across root `package.json` and all four package manifests (`packages/iconforge-core/package.json`, `packages/iconforge-svg/package.json`, `packages/iconforge-react/package.json`, and `packages/cinder/package.json`), then preview the publish tarballs:

```bash
npm run security:scan
npm run typecheck
npm run test:coverage
npm run coverage:gate
npm run build:packages

# Dry-run single or all workspaces before uploading
npm publish --workspace=@tec-triad/iconforge-core --access public --dry-run
npm publish --workspace=@tec-triad/iconforge-svg --access public --dry-run
npm publish --workspace=@tec-triad/iconforge-react --access public --dry-run
npm publish --workspace=@tec-triad/cinder-ui --access public --dry-run
```

### 3. Publish to npm
`npm run publish:packages` automatically runs the security scan, typecheck, test coverage suite, coverage baseline gate, and package build before publishing all four packages in topological order:

```bash
npm run publish:packages
```

### 4. Tag and Push the Release
```bash
git tag -a v1.0.0 -m "Release v1.0.0"
git push origin v1.0.0
```

---

## Repository Structure

```
cinder/
├── packages/
│   ├── cinder/             # @tec-triad/cinder-ui (React UI Components)
│   ├── iconforge-core/     # @tec-triad/iconforge-core (Vector Engine)
│   ├── iconforge-react/    # @tec-triad/iconforge-react (React Icons)
│   └── iconforge-svg/      # @tec-triad/iconforge-svg (Raw SVG Vectors)
├── apps/
│   └── web/                # Documentation site & Icon Explorer
├── CONTRIBUTING.md         # Contribution guidelines
├── CODE_OF_CONDUCT.md      # Community code of conduct
├── SECURITY.md             # Vulnerability disclosure policy
├── CHANGELOG.md            # Version history
└── LICENSE                 # MIT License
```

---

## License, Trademarks, and Legal Notice

- **Open Source License**: Distributed under the [MIT License](LICENSE) (`Copyright (c) 2026 TecTriad`). See [NOTICE](NOTICE) for third-party dependency attributions.
- **Trademarks**: `TecTriad`, `Cinder UI`, and `IconForge` are identifiers of TecTriad. Vector icons depicting third-party brands, platforms, or developer tools remain the trademarks of their respective owners and do not imply endorsement or affiliation.
- **Privacy & Cookies**: The Cinder UI documentation portal does not use tracking cookies or user accounts; dark/light theme selection is saved locally in browser `localStorage`.
- **Security**: Report vulnerabilities privately via [SECURITY.md](SECURITY.md).
