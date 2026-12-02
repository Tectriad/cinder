import { useState, type ReactElement } from "react";
import { CDButton, CDBadge } from "@cinder-ui/core";
import { IconForge } from "@tec-triad/iconforge-react";
import { ALL_ICONS, toPascalCase, type IconVariant } from "@tec-triad/iconforge-core";
import { DemoCard } from "../../components/DemoCard";

interface DomainGroup {
  readonly id: string;
  readonly label: string;
  readonly icons: readonly string[];
}

const DOMAIN_GROUPS: readonly DomainGroup[] = [
  { id: "saas", label: "SaaS", icons: ["approval-chain", "sla-timer", "audit-trail", "tenant-switch", "feature-flag"] },
  { id: "api", label: "API", icons: ["webhook-delivery", "api-gateway", "rate-limit", "request-tracing", "schema-validation", "circuit-breaker", "idempotency-key"] },
  { id: "security", label: "Security", icons: ["secret-rotation", "certificate-renewal", "passkey", "ip-allowlist", "vulnerability-scan", "data-retention", "consent-management", "pii-detection", "dependency-audit"] },
  { id: "analytics", label: "Analytics", icons: ["data-lineage", "cohort-analysis", "funnel-analysis", "anomaly-detection", "data-pipeline"] },
  { id: "ai", label: "AI", icons: ["vector-database", "prompt-template", "token-usage", "model-evaluation", "agent-orchestration", "context-window"] },
  { id: "finance", label: "Finance", icons: ["payment-reconciliation", "accounts-payable", "accounts-receivable", "credit-note", "cash-flow", "purchase-order"] },
  { id: "logistics", label: "Logistics", icons: ["inventory-adjustment", "warehouse-rack", "order-fulfillment", "reverse-logistics", "delivery-exception", "barcode-scanner"] },
  { id: "collab", label: "Collaboration", icons: ["shared-inbox", "conversation-assignment", "meeting-transcription", "collaborative-cursor", "version-conflict", "screen-annotation"] },
];

const VARIANTS: readonly IconVariant[] = ["outline", "filled", "duotone", "multicolor", "gradient", "rounded"];

export function IconForgeShowcaseCard(): ReactElement {
  const [selectedDomain, setSelectedDomain] = useState<string>("saas");
  const [selectedVariant, setSelectedVariant] = useState<IconVariant>("outline");
  const [copiedName, setCopiedName] = useState<string | null>(null);

  const activeGroup: DomainGroup = DOMAIN_GROUPS.find((g: DomainGroup) => g.id === selectedDomain) || DOMAIN_GROUPS[0];
  const sampleComponent: string = toPascalCase(activeGroup.icons[0]);
  const variantAttr: string = selectedVariant !== "outline" ? ` variant="${selectedVariant}"` : "";

  const handleCopyIcon = (iconName: string): void => {
    const compName: string = toPascalCase(iconName);
    const snippet: string = `<${compName}${variantAttr} size={24} />`;
    navigator.clipboard.writeText(snippet);
    setCopiedName(iconName);
    setTimeout(() => setCopiedName(null), 1800);
  };

  return (
    <DemoCard
      title={`IconForge Workflow Icons (${ALL_ICONS.length} Icons · ${ALL_ICONS.length * 6} SVGs)`}
      description="Browse enterprise workflow domains across all 6 visual styles (Rule 10: 24x24 grid, 2px rounded strokes, even-odd cutouts). Click any icon to copy its React snippet."
      code={`import { ${sampleComponent} } from "@tec-triad/iconforge-react";\n\nexport default () => (\n  <${sampleComponent}${variantAttr} size={24} />\n);`}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "14px", width: "100%" }}>
        {/* Style Switcher */}
        <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
          {VARIANTS.map((v: IconVariant) => (
            <CDButton
              key={v}
              size="xs"
              variant={selectedVariant === v ? "primary" : "secondary"}
              onClick={() => setSelectedVariant(v)}
            >
              {v.charAt(0).toUpperCase() + v.slice(1)}
            </CDButton>
          ))}
        </div>

        {/* Domain Filter Pills */}
        <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
          {DOMAIN_GROUPS.map((group: DomainGroup) => (
            <CDButton
              key={group.id}
              size="xs"
              variant={selectedDomain === group.id ? "primary" : "ghost"}
              onClick={() => setSelectedDomain(group.id)}
            >
              {group.label}
            </CDButton>
          ))}
          <CDBadge variant="default" size="sm">{activeGroup.icons.length} icons</CDBadge>
        </div>

        {/* Domain Icons Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))",
            gap: "10px",
          }}
        >
          {activeGroup.icons.map((iconName: string) => {
            const isCopied: boolean = copiedName === iconName;
            return (
              <button
                key={iconName}
                type="button"
                onClick={() => handleCopyIcon(iconName)}
                title={`Copy <${toPascalCase(iconName)} />`}
                style={{
                  background: isCopied ? "var(--cinder-surface-hover)" : "var(--cinder-surface)",
                  border: isCopied ? "1px solid var(--cinder-primary)" : "1px solid var(--cinder-border)",
                  borderRadius: "8px",
                  padding: "12px 8px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "8px",
                  cursor: "pointer",
                  color: "var(--cinder-text)",
                }}
              >
                <IconForge name={iconName} variant={selectedVariant} size={24} color="var(--cinder-primary)" />
                <span
                  style={{
                    fontSize: "11px",
                    fontFamily: "var(--cinder-font-mono, monospace)",
                    color: isCopied ? "var(--cinder-primary)" : "var(--cinder-muted)",
                    textAlign: "center",
                    lineHeight: 1.25,
                  }}
                >
                  {isCopied ? "Copied!" : iconName}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </DemoCard>
  );
}
