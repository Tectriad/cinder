import { useState, type ReactElement } from "react";
import { Link } from "react-router-dom";
import { Card, Badge, Button } from "@tec-triad/cinder-ui";
import { IconForge, ArrowRight } from "@tec-triad/iconforge-react";
import { ICONFORGE_ICON_COUNT, ICONFORGE_STYLE_COUNT, type IconVariant } from "@tec-triad/iconforge-core";

interface StyleOption {
  readonly id: IconVariant;
  readonly label: string;
  readonly description: string;
}

const STYLES: readonly StyleOption[] = [
  { id: "outline", label: "Outline", description: "Crisp 2px geometric stroke architecture on a 24x24 grid." },
  { id: "filled", label: "Filled", description: "Solid silhouette with true even-odd negative-space cutouts." },
  { id: "duotone", label: "Duotone", description: "Two-tone layered depth with 20% opacity secondary accents." },
  { id: "multicolor", label: "Multicolor", description: "Semantic multi-hue tokens for status, workflows, and telemetry." },
  { id: "gradient", label: "Gradient", description: "Smooth vector linear gradients tuned for dark and light surfaces." },
  { id: "rounded", label: "Rounded", description: "Softened 2.25px curvature with ergonomic cap joins." },
];

const SHOWCASE_ICONS: readonly { name: string; label: string }[] = [
  { name: "approval-chain", label: "Approval Chain" },
  { name: "sla-timer", label: "SLA Timer" },
  { name: "webhook-delivery", label: "Webhook" },
  { name: "api-gateway", label: "API Gateway" },
  { name: "rate-limit", label: "Rate Limit" },
  { name: "circuit-breaker", label: "Circuit Breaker" },
  { name: "passkey", label: "Passkey" },
  { name: "pii-detection", label: "PII Detection" },
  { name: "data-lineage", label: "Data Lineage" },
  { name: "cohort-analysis", label: "Cohorts" },
  { name: "agent-orchestration", label: "Orchestration" },
  { name: "prompt-template", label: "Prompt" },
  { name: "token-usage", label: "Token Usage" },
  { name: "payment-reconciliation", label: "Reconcile" },
  { name: "cash-flow", label: "Cash Flow" },
  { name: "order-fulfillment", label: "Fulfillment" },
  { name: "barcode-scanner", label: "Scanner" },
  { name: "shared-inbox", label: "Shared Inbox" },
];

export function LandingIconForgeSection(): ReactElement {
  const [selectedStyle, setSelectedStyle] = useState<IconVariant>("outline");

  const activeStyleMeta: StyleOption =
    STYLES.find((s: StyleOption) => s.id === selectedStyle) || STYLES[0];

  const totalIcons: number = ICONFORGE_ICON_COUNT;
  const totalSvgs: number = totalIcons * ICONFORGE_STYLE_COUNT;

  return (
    <section className="section iconforge-section" aria-labelledby="iconforge-heading">
      <div className="app-container">
        <div className="section-header">
          <div className="section-tag">
            <Badge variant="accent" size="md" dot>
              Vector Icon Engine
            </Badge>
          </div>
          <h2 id="iconforge-heading" className="section-title">
            IconForge: {totalIcons} Icons &middot; {totalSvgs} Vector Assets
          </h2>
          <p className="section-desc">
            Pixel-aligned on a 24x24 grid across 6 styles, covering SaaS workflows, API gateways,
            security compliance, AI engineering, analytics, finance, logistics, and collaboration.
          </p>
        </div>

        {/* Style Selector Toolbar */}
        <div className="iconforge-styles-toolbar">
          <div className="iconforge-styles-pills" role="tablist" aria-label="Icon visual styles">
            {STYLES.map((style: StyleOption) => {
              const isSelected: boolean = selectedStyle === style.id;
              return (
                <button
                  key={style.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`iconforge-style-btn ${isSelected ? "iconforge-style-btn-active" : ""}`}
                  onClick={() => setSelectedStyle(style.id)}
                >
                  <span>{style.label}</span>
                </button>
              );
            })}
          </div>

          <p className="iconforge-style-caption">
            <strong>{activeStyleMeta.label} Style:</strong> {activeStyleMeta.description}
          </p>
        </div>

        {/* Constrained Icon Grid Showcase */}
        <div className="iconforge-container-box">
          <div className="iconforge-grid">
            {SHOWCASE_ICONS.map((icon: { name: string; label: string }) => (
              <Card key={icon.name} variant="surface" interactive className="iconforge-card">
                <div className="iconforge-icon-preview">
                  <IconForge
                    name={icon.name}
                    variant={selectedStyle}
                    size={28}
                    color="var(--cinder-primary)"
                    aria-label={`${icon.label} icon in ${selectedStyle} style`}
                  />
                </div>
                <span className="iconforge-icon-name">{icon.label}</span>
                <span className="iconforge-icon-style-tag">{selectedStyle}</span>
              </Card>
            ))}
          </div>
        </div>

        {/* Studio Banner Callout */}
        <div className="iconforge-studio-callout">
          <div className="iconforge-studio-text">
            <h3 className="iconforge-studio-title">IconForge Interactive Studio</h3>
            <p className="iconforge-studio-desc">
              Explore all {totalIcons} unique icons ({totalSvgs} SVGs across 6 visual styles) with multi-keyword search,
              live stroke and color tuning, SVG export, and one-click React component copying.
            </p>
          </div>
          <Button
            as={Link}
            to="/icons"
            variant="primary"
            size="lg"
            rightIcon={<ArrowRight size={16} aria-hidden="true" />}
          >
            Launch Icon Studio
          </Button>
        </div>
      </div>
    </section>
  );
}
