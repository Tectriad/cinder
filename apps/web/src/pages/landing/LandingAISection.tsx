import { useState, type ReactElement } from "react";
import { Link } from "react-router-dom";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardTitle,
  CDPromptInput,
  type CDMCPServer,
  type CDPromptAttachment,
  type CDPromptModel,
} from "@tec-triad/cinder-ui";
import { AISparkle, ArrowRight } from "@tec-triad/iconforge-react";

interface AIConceptItem {
  readonly name: string;
  readonly status: "available" | "upcoming";
  readonly description: string;
  readonly docPath?: string;
}

const AI_CONCEPTS: readonly AIConceptItem[] = [
  {
    name: "Prompt Composer (CDPromptInput)",
    status: "available",
    description: "Multi-line prompt input with file attachments, model switcher, MCP servers, and token meter.",
    docPath: "/components/prompt-input",
  },
  {
    name: "Token Usage Meter (CDTokenUsage)",
    status: "available",
    description: "Built-in live token budget telemetry and context breakdown integrated inside CDPromptInput.",
    docPath: "/components/prompt-input",
  },
  {
    name: "Context Budget Ring",
    status: "upcoming",
    description: "Standalone circular indicator displaying token consumption, remaining capacity, and warnings.",
  },
  {
    name: "Streaming Response",
    status: "upcoming",
    description: "Token-by-token response renderer supporting Markdown, syntax code blocks, and citations.",
  },
  {
    name: "Tool Call Execution Viewer",
    status: "upcoming",
    description: "Inspect agent tool status, JSON arguments, outputs, latency, and error traces.",
  },
  {
    name: "Change Review",
    status: "upcoming",
    description: "Interactive code diff review cards with per-hunk accept and reject controls.",
  },
  {
    name: "Conversation Branch",
    status: "upcoming",
    description: "Navigate alternative prompt branches and compare assistant response versions.",
  },
];

const DEMO_MODELS: readonly CDPromptModel[] = [
  { id: "cinder-reasoning", name: "Cinder Reasoning", provider: "TecTriad", badge: "Pro" },
  { id: "cinder-fast", name: "Cinder Flash", provider: "TecTriad", badge: "Fast" },
];

const INITIAL_MCP: readonly CDMCPServer[] = [
  { id: "docs", name: "Cinder Docs MCP", status: "connected", enabled: true, toolCount: 6 },
  { id: "tokens", name: "Token Inspector MCP", status: "connected", enabled: true, toolCount: 4 },
];

export function LandingAISection(): ReactElement {
  const [promptValue, setPromptValue] = useState<string>("Audit accessibility across our checkout form");
  const [modelId, setModelId] = useState<string>("cinder-reasoning");
  const [mcpServers, setMcpServers] = useState<CDMCPServer[]>([...INITIAL_MCP]);
  const [attachments, setAttachments] = useState<CDPromptAttachment[]>([
    { id: "att-1", name: "CheckoutForm.tsx", size: 3420, type: "text/typescript" },
  ]);

  const handleToggleMcp = (serverId: string): void => {
    setMcpServers((prev: CDMCPServer[]) =>
      prev.map((s: CDMCPServer) => (s.id === serverId ? { ...s, enabled: !s.enabled } : s)),
    );
  };

  return (
    <section id="ai-components" className="section ai-section" aria-labelledby="ai-heading">
      <div className="app-container">
        <div className="section-header">
          <div className="section-tag">
            <Badge variant="accent" size="md" dot>AI-Native UI Ecosystem</Badge>
          </div>
          <h2 id="ai-heading" className="section-title">
            Built for the next generation of interfaces.
          </h2>
          <p className="section-desc">
            Go beyond traditional UI components. Build intelligent interfaces for AI-powered
            applications using shipped composer primitives and our transparent upcoming roadmap.
          </p>
        </div>

        <div className="ai-split-grid">
          {/* Interactive Live Composer */}
          <Card variant="surface" className="ai-composer-card">
            <CardContent style={{ display: "flex", flexDirection: "column", gap: "16px", padding: "24px" }}>
              <div className="hero-mini-header">
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <AISparkle size={16} color="var(--cinder-primary)" aria-hidden="true" />
                  <span className="hero-mini-label">Live Prompt Composer (CDPromptInput)</span>
                </div>
                <Badge variant="success" size="sm" dot>Shipped</Badge>
              </div>

              <CDPromptInput
                value={promptValue}
                onChange={setPromptValue}
                models={[...DEMO_MODELS]}
                selectedModelId={modelId}
                onModelChange={setModelId}
                mcpServers={mcpServers}
                onToggleMcpServer={handleToggleMcp}
                attachments={attachments}
                onAttachmentsChange={(next: readonly CDPromptAttachment[]) => setAttachments([...next])}
                tokenUsage={{ used: 2140, limit: 8192 }}
                onSubmit={() => setPromptValue("")}
              />

              <div className="ai-composer-footer">
                <span className="hero-mini-meta">
                  Real interactive component exported by <code>@tec-triad/cinder-ui</code>
                </span>
                <Button as={Link} to="/components/prompt-input" size="sm" variant="outline" rightIcon={<ArrowRight size={13} aria-hidden="true" />}>
                  PromptInput Docs
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Shipped + Honest Roadmap Concept Cards */}
          <div className="ai-concepts-grid">
            {AI_CONCEPTS.map((concept: AIConceptItem) => (
              <Card key={concept.name} variant="surface" className="ai-concept-card">
                <div className="matrix-card-top">
                  <CardTitle className="ai-concept-title">{concept.name}</CardTitle>
                  <Badge variant={concept.status === "available" ? "success" : "warning"} size="sm">
                    {concept.status === "available" ? "Available" : "Upcoming"}
                  </Badge>
                </div>
                <CardDescription className="ai-concept-desc">{concept.description}</CardDescription>
                {concept.docPath ? (
                  <Link to={concept.docPath} className="showcase-doc-link">
                    <span>Open Documentation</span>
                    <ArrowRight size={12} aria-hidden="true" />
                  </Link>
                ) : (
                  <span className="hero-mini-meta">Planned concept (not yet published)</span>
                )}
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
