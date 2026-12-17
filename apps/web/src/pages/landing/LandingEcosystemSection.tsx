import type { ReactElement } from "react";
import { Link } from "react-router-dom";
import { Badge, Card, CardDescription, CardTitle } from "@tec-triad/cinder-ui";
import { AISparkle, ArrowRight, Code, Cpu, Terminal } from "@tec-triad/iconforge-react";
import { ICONFORGE_ICON_COUNT } from "@tec-triad/iconforge-core";

interface EcosystemItem {
  readonly name: string;
  readonly role: string;
  readonly detail: string;
  readonly docPath: string;
  readonly docLabel: string;
  readonly icon: ReactElement;
}

const ECOSYSTEM_STACK: readonly EcosystemItem[] = [
  {
    name: "React 18 & 19",
    role: "Verified Peer Dependency",
    detail: "Tested against React 19 with forwardRef support, portals, and React StrictMode safety.",
    docPath: "/components/getting-started",
    docLabel: "Setup Guide",
    icon: <Cpu size={18} color="var(--cinder-primary)" aria-hidden="true" />,
  },
  {
    name: "TypeScript 5.7",
    role: "Strict Typing",
    detail: "Bundled .d.ts definitions across every package export and strict polymorphic props.",
    docPath: "/components/overview",
    docLabel: "Typed Components",
    icon: <Code size={18} color="var(--cinder-primary)" aria-hidden="true" />,
  },
  {
    name: "Vite & Modern ESM",
    role: "Tree-Shakeable Builds",
    detail: "Verified production chunk splitting and tree-shaking via Vite 6 and Rollup sideEffects.",
    docPath: "/components/getting-started",
    docLabel: "Bundler Guide",
    icon: <Terminal size={18} color="var(--cinder-primary)" aria-hidden="true" />,
  },
  {
    name: "Chart.js Analytics",
    role: "Lazy Data Visualization",
    detail: "Hardware-accelerated line, bar, column, pie, area, and radial charts split off entry routes.",
    docPath: "/components/chart",
    docLabel: "Chart Docs",
    icon: <Cpu size={18} color="var(--cinder-primary)" aria-hidden="true" />,
  },
  {
    name: "IconForge Studio",
    role: `${ICONFORGE_ICON_COUNT} Vector Icons`,
    detail: "First-class SVG icons exported cleanly as React components and raw multi-style SVG files.",
    docPath: "/icons",
    docLabel: "Open Studio",
    icon: <AISparkle size={18} color="var(--cinder-primary)" aria-hidden="true" />,
  },
  {
    name: "Cinder Slate Tokens",
    role: "Zero-Runtime CSS",
    detail: "Framework-agnostic CSS custom properties supporting runtime theme overrides without CSS-in-JS.",
    docPath: "/tokens",
    docLabel: "Token Explorer",
    icon: <Code size={18} color="var(--cinder-primary)" aria-hidden="true" />,
  },
];

export function LandingEcosystemSection(): ReactElement {
  return (
    <section id="ecosystem" className="section ecosystem-section" aria-labelledby="ecosystem-heading">
      <div className="app-container">
        <div className="section-header">
          <div className="section-tag">
            <Badge variant="primary" size="md">Ecosystem &amp; Compatibility</Badge>
          </div>
          <h2 id="ecosystem-heading" className="section-title">
            Verified Foundation Stack
          </h2>
          <p className="section-desc">
            Every integration listed below is actively exercised in this monorepo&apos;s build,
            typecheck, and test suite.
          </p>
        </div>

        <div className="ecosystem-grid">
          {ECOSYSTEM_STACK.map((item: EcosystemItem) => (
            <Card key={item.name} variant="surface" interactive className="ecosystem-card">
              <div className="matrix-card-top">
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div className="metric-icon-box" style={{ width: "34px", height: "34px" }}>
                    {item.icon}
                  </div>
                  <CardTitle style={{ fontSize: "16px" }}>{item.name}</CardTitle>
                </div>
                <Badge variant="default" size="sm">{item.role}</Badge>
              </div>
              <CardDescription className="matrix-card-desc" style={{ marginTop: "10px" }}>
                {item.detail}
              </CardDescription>
              <Link to={item.docPath} className="showcase-doc-link">
                <span>{item.docLabel}</span>
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
