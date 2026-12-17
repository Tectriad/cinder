import { useState, type ReactElement } from "react";
import { Link } from "react-router-dom";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardTitle,
  CDCodeEditor,
  CDCopyIcon,
} from "@tec-triad/cinder-ui";
import { ArrowRight, Check, Code, Cpu, ShieldCheck, Terminal } from "@tec-triad/iconforge-react";

const INSTALL_CMD = "npm install @tec-triad/cinder-ui";

const USAGE_SNIPPET = `import type { ReactElement } from "react";
import { ThemeProvider, Button } from "@tec-triad/cinder-ui";
import "@tec-triad/cinder-ui/styles.css";

export default function App(): ReactElement {
  return (
    <ThemeProvider defaultMode="dark">
      <Button variant="primary">Get started</Button>
    </ThemeProvider>
  );
}`;

const DX_PILLARS: readonly { title: string; detail: string; icon: ReactElement }[] = [
  {
    title: "Strict Polymorphic TypeScript",
    detail: "Exported prop interfaces, polymorphic rendering, and strict TypeScript types across all modules.",
    icon: <Code size={16} color="var(--cinder-primary)" aria-hidden="true" />,
  },
  {
    title: "Centralized Dark & Light Tokens",
    detail: "Switch between Cinder Slate dark and light themes or override --cinder-* CSS variables.",
    icon: <ShieldCheck size={16} color="var(--cinder-primary)" aria-hidden="true" />,
  },
  {
    title: "Tree-Shakeable Dual ESM + CJS",
    detail: "Declared sideEffects metadata and lazy Chart.js registration keep initial bundles lean.",
    icon: <Cpu size={16} color="var(--cinder-primary)" aria-hidden="true" />,
  },
];

export function LandingDXSection(): ReactElement {
  const [copiedInstall, setCopiedInstall] = useState<boolean>(false);
  const [copiedUsage, setCopiedUsage] = useState<boolean>(false);

  const handleCopy = async (text: string, target: "install" | "usage"): Promise<void> => {
    try {
      await navigator.clipboard.writeText(text);
      if (target === "install") {
        setCopiedInstall(true);
        setTimeout(() => setCopiedInstall(false), 1800);
      } else {
        setCopiedUsage(true);
        setTimeout(() => setCopiedUsage(false), 1800);
      }
    } catch {
      setCopiedInstall(false);
      setCopiedUsage(false);
    }
  };

  return (
    <section id="dx" className="section dx-section" aria-labelledby="dx-heading">
      <div className="app-container">
        <div className="section-header">
          <div className="section-tag">
            <Badge variant="primary" size="md">Developer Experience</Badge>
          </div>
          <h2 id="dx-heading" className="section-title">
            Zero Config Friction. Ready in Two Minutes.
          </h2>
          <p className="section-desc">
            Install the core package, import the Cinder Slate stylesheet once, and compose
            accessible TypeScript interfaces with predictable APIs.
          </p>
        </div>

        <div className="dx-split-grid">
          {/* Install & Pillars */}
          <div className="dx-left-col">
            <Card variant="surface" className="dx-install-card">
              <CardContent style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div className="hero-mini-header" style={{ marginBottom: 0 }}>
                  <span className="hero-mini-label">1. Install Package</span>
                  <span className="hero-mini-meta">@tec-triad/cinder-ui</span>
                </div>
                <div className="hero-install-code-row" style={{ padding: "10px 12px", borderRadius: "8px", border: "1px solid var(--cinder-border)", background: "var(--cinder-bg)" }}>
                  <div className="hero-install-code-text">
                    <Terminal size={14} className="hero-install-term-icon" aria-hidden="true" />
                    <code>{INSTALL_CMD}</code>
                  </div>
                  <button
                    type="button"
                    className="hero-install-copy-btn"
                    onClick={() => {
                      void handleCopy(INSTALL_CMD, "install");
                    }}
                    aria-label="Copy install command"
                  >
                    {copiedInstall ? (
                      <Check size={13} color="var(--cinder-success)" aria-hidden="true" />
                    ) : (
                      <CDCopyIcon size={13} aria-hidden="true" />
                    )}
                    <span>{copiedInstall ? "Copied" : "Copy"}</span>
                  </button>
                </div>
              </CardContent>
            </Card>

            <div className="dx-pillars-list">
              {DX_PILLARS.map((item) => (
                <Card key={item.title} variant="surface" className="dx-pillar-card">
                  <div className="dx-pillar-row">
                    <div className="metric-icon-box" style={{ width: "36px", height: "36px" }}>
                      {item.icon}
                    </div>
                    <div>
                      <CardTitle style={{ fontSize: "15px", marginBottom: "4px" }}>{item.title}</CardTitle>
                      <p style={{ margin: 0, fontSize: "13px", color: "var(--cinder-muted)", lineHeight: 1.55 }}>
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <div>
              <Button as={Link} to="/components/getting-started" variant="primary" size="md" rightIcon={<ArrowRight size={15} aria-hidden="true" />}>
                Read Getting Started Guide
              </Button>
            </div>
          </div>

          {/* Highlighted Usage Code */}
          <div className="dx-right-col">
            <Card variant="surface" style={{ padding: 0, overflow: "hidden" }}>
              <div className="preview-code-header">
                <span>2. Wrap Root &amp; Render Components (App.tsx)</span>
                <button
                  type="button"
                  className="hero-install-copy-btn"
                  onClick={() => {
                    void handleCopy(USAGE_SNIPPET, "usage");
                  }}
                  aria-label="Copy React usage snippet"
                >
                  {copiedUsage ? (
                    <Check size={13} color="var(--cinder-success)" aria-hidden="true" />
                  ) : (
                    <CDCopyIcon size={13} aria-hidden="true" />
                  )}
                  <span>{copiedUsage ? "Copied" : "Copy TSX"}</span>
                </button>
              </div>
              <CDCodeEditor
                title="src/App.tsx"
                language="typescript"
                readOnly
                height={290}
                value={USAGE_SNIPPET}
              />
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
