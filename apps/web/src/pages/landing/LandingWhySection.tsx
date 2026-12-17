import type { ReactElement } from "react";
import { Badge, Card, CardDescription, CardTitle, CDLayersIcon, CDKbd, CDTag } from "@tec-triad/cinder-ui";
import { Code, ShieldCheck, SlidersHorizontal } from "@tec-triad/iconforge-react";

interface WhyPillar {
  readonly title: string;
  readonly summary: string;
  readonly tag: string;
  readonly icon: ReactElement;
  readonly preview: ReactElement;
}

const PILLARS: readonly WhyPillar[] = [
  {
    title: "Composable",
    summary: "Build complex interfaces using reusable primitives and flexible component APIs.",
    tag: "55+ Primitives",
    icon: <CDLayersIcon size={20} color="var(--cinder-primary)" aria-hidden="true" />,
    preview: (
      <div className="bento-metric-preview">
        <CDTag size="sm">CDCard</CDTag>
        <CDTag size="sm">CDTabs</CDTag>
        <CDTag variant="primary" size="sm">CDModal</CDTag>
      </div>
    ),
  },
  {
    title: "Developer-first",
    summary: "TypeScript support, predictable APIs, and a pleasant developer experience.",
    tag: "Strict TS",
    icon: <Code size={20} color="var(--cinder-primary)" aria-hidden="true" />,
    preview: (
      <div className="bento-metric-preview">
        <span>{`<Button as={Link} variant="primary" />`}</span>
      </div>
    ),
  },
  {
    title: "Accessible",
    summary: "Keyboard-friendly interactions and accessible component patterns.",
    tag: "WCAG 2.2 AA",
    icon: <ShieldCheck size={20} color="var(--cinder-primary)" aria-hidden="true" />,
    preview: (
      <div className="bento-metric-preview">
        <CDKbd size="sm">Tab</CDKbd>
        <CDKbd size="sm">Enter</CDKbd>
        <CDKbd size="sm">Esc</CDKbd>
        <span>Portal z-1050</span>
      </div>
    ),
  },
  {
    title: "Customizable",
    summary: "Adapt components to your application's visual identity through theming and design tokens.",
    tag: "Cinder Slate",
    icon: <SlidersHorizontal size={20} color="var(--cinder-primary)" aria-hidden="true" />,
    preview: (
      <div className="bento-metric-preview">
        <CDTag size="sm">--cinder-bg</CDTag>
        <CDTag size="sm">--cinder-surface</CDTag>
        <CDTag variant="primary" size="sm">--cinder-primary</CDTag>
      </div>
    ),
  },
];

export function LandingWhySection(): ReactElement {
  return (
    <section id="why-cinder" className="section metrics-section" aria-labelledby="why-cinder-heading">
      <div className="app-container">
        <div className="section-header">
          <div className="section-tag">
            <Badge variant="primary" size="md">Why Cinder</Badge>
          </div>
          <h2 id="why-cinder-heading" className="section-title">
            Engineered as a Developer-First Ecosystem
          </h2>
          <p className="section-desc">
            Consistent token architecture, strict polymorphic typing, and zero CSS-in-JS runtime
            overhead built into every primitive.
          </p>
        </div>

        <div className="why-cinder-grid">
          {PILLARS.map((pillar: WhyPillar) => (
            <Card key={pillar.title} variant="surface" interactive className="bento-metric-card">
              <div>
                <div className="metric-header">
                  <div className="metric-icon-box">{pillar.icon}</div>
                  <span className="metric-value-badge">{pillar.tag}</span>
                </div>
                <CardTitle className="metric-title">{pillar.title}</CardTitle>
                <CardDescription className="metric-desc">{pillar.summary}</CardDescription>
              </div>
              {pillar.preview}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
