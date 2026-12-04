import { useState, type ReactElement } from "react";
import {
  CDPromptInput,
  CDButton,
  type CDMCPServer,
  type CDPromptAttachment,
  type CDPromptModel,
  type CDPromptSubmitPayload,
  type CDPromptSuggestion,
  type CDTokenUsage,
} from "@cinder-ui/core";
import { DemoCard } from "../../components/DemoCard";
import { ApiTable } from "../../components/ApiTable";

const SAMPLE_MODELS: readonly CDPromptModel[] = [
  {
    id: "claude-3-7-sonnet",
    name: "Claude 3.7 Sonnet",
    provider: "Anthropic",
    contextWindow: "200K ctx",
    badge: "Reasoning",
    description: "Balanced coding, tool calling, and agentic workflows",
  },
  {
    id: "gemini-2-5-pro",
    name: "Gemini 2.5 Pro",
    provider: "Google",
    contextWindow: "1M ctx",
    badge: "1M Context",
    description: "Deep codebase reasoning & multimodal analysis",
  },
  {
    id: "gpt-4-1",
    name: "GPT-4.1",
    provider: "OpenAI",
    contextWindow: "128K ctx",
    badge: "Fast",
    description: "Low-latency structured outputs and SQL generation",
  },
  {
    id: "deepseek-r1",
    name: "DeepSeek R1",
    provider: "DeepSeek",
    contextWindow: "128K ctx",
    badge: "Open",
    description: "Step-by-step mathematical & algorithmic verification",
  },
];

const INITIAL_MCP_SERVERS: readonly CDMCPServer[] = [
  {
    id: "github",
    name: "GitHub MCP",
    description: "Issues, PR diffs, and repository tree",
    status: "connected",
    enabled: true,
    toolCount: 14,
  },
  {
    id: "postgres",
    name: "Postgres Read-Only",
    description: "Schema inspection & read-only SQL queries",
    status: "connected",
    enabled: true,
    toolCount: 6,
  },
  {
    id: "figma",
    name: "Figma Design System",
    description: "Tokens, frame specs, and component variables",
    status: "error",
    enabled: true,
    toolCount: 8,
    errorMessage: "OAuth token expired — click reconnect",
  },
  {
    id: "playwright",
    name: "Playwright Browser",
    description: "Live DOM inspection and visual regression",
    status: "disconnected",
    enabled: false,
    toolCount: 11,
  },
];

const INITIAL_ATTACHMENTS: readonly CDPromptAttachment[] = [
  {
    id: "att-schema",
    name: "schema.prisma",
    size: 14820,
    type: "text/plain",
    status: "ready",
  },
  {
    id: "att-spec",
    name: "api-architecture-v2.pdf",
    size: 1248500,
    type: "application/pdf",
    status: "ready",
  },
];

const QUICK_SUGGESTIONS: readonly CDPromptSuggestion[] = [
  { id: "s1", label: "Audit PR security", prompt: "Review the latest PR diff using GitHub MCP and flag auth or injection risks." },
  { id: "s2", label: "Optimize SQL query", prompt: "Inspect Postgres indexes via MCP and rewrite the slow billing ledger query." },
  { id: "s3", label: "Draft release notes", prompt: "Summarize merged commits from the past 7 days into changelog sections." },
];

export function PromptInputDocPage(): ReactElement {
  const [promptValue, setPromptValue] = useState<string>("");
  const [selectedModelId, setSelectedModelId] = useState<string>("claude-3-7-sonnet");
  const [attachments, setAttachments] = useState<readonly CDPromptAttachment[]>(INITIAL_ATTACHMENTS);
  const [mcpServers, setMcpServers] = useState<readonly CDMCPServer[]>(INITIAL_MCP_SERVERS);
  const [isStreaming, setIsStreaming] = useState<boolean>(false);
  const [lastSubmission, setLastSubmission] = useState<CDPromptSubmitPayload | null>(null);

  const [mobileValue, setMobileValue] = useState<string>("");
  const [mobileModelId, setMobileModelId] = useState<string>("gemini-2-5-pro");

  const tokenUsage: CDTokenUsage = {
    used: 18420,
    limit: 128000,
    contextTokens: 16200,
    attachmentTokens: attachments.length * 1110,
    estimatedCost: "\$0.042",
  };

  const handleToggleMcp = (serverId: string, enabled: boolean): void => {
    setMcpServers((prev: readonly CDMCPServer[]): readonly CDMCPServer[] =>
      prev.map((srv: CDMCPServer): CDMCPServer =>
        srv.id === serverId
          ? {
              ...srv,
              enabled,
              status: enabled ? "connected" : "disconnected",
              errorMessage: undefined,
            }
          : srv,
      ),
    );
  };

  const handleReconnectMcp = (serverId: string): void => {
    setMcpServers((prev: readonly CDMCPServer[]): readonly CDMCPServer[] =>
      prev.map((srv: CDMCPServer): CDMCPServer =>
        srv.id === serverId
          ? { ...srv, status: "connecting", errorMessage: undefined }
          : srv,
      ),
    );
    window.setTimeout((): void => {
      setMcpServers((prev: readonly CDMCPServer[]): readonly CDMCPServer[] =>
        prev.map((srv: CDMCPServer): CDMCPServer =>
          srv.id === serverId ? { ...srv, status: "connected", enabled: true } : srv,
        ),
      );
    }, 650);
  };

  const handleSubmit = (payload: CDPromptSubmitPayload): void => {
    setLastSubmission(payload);
    setPromptValue("");
    setIsStreaming(true);
    window.setTimeout((): void => {
      setIsStreaming(false);
    }, 1800);
  };

  const apiProps = [
    { property: "value / defaultValue", description: "Controlled or initial prompt textarea string", type: "string", default: "''" },
    { property: "attachments / defaultAttachments", description: "Attached files or images rendered in the two-row strip", type: "CDPromptAttachment[]", default: "[]" },
    { property: "models", description: "AI models rendered inside the portal-elevated model selector", type: "CDPromptModel[]", default: "[]" },
    { property: "selectedModelId / onModelChange", description: "Controlled active model ID and selection callback", type: "string / fn", default: "-" },
    { property: "mcpServers / onToggleMcpServer", description: "MCP connections list with live status, tool counts, and switch callback", type: "CDMCPServer[] / fn", default: "[]" },
    { property: "onReconnectMcpServer", description: "Retry callback shown automatically for servers in 'error' state", type: "(id: string) => void", default: "-" },
    { property: "tokenUsage", description: "Context window telemetry (used, limit, breakdown, cost) with progress ring", type: "CDTokenUsage", default: "-" },
    { property: "suggestions", description: "Quick prompt template chips shown above empty composer", type: "CDPromptSuggestion[]", default: "[]" },
    { property: "isStreaming / onStop", description: "Switches Send button into an accessible Stop button while generating", type: "boolean / fn", default: "false" },
    { property: "onSubmit", description: "Fires with prompt text, active modelId, attachments, and connected MCP IDs", type: "(payload) => void", default: "-" },
  ];

  return (
    <div className="cinder-doc-page">
      <div className="cinder-doc-header">
        <h1 className="cinder-doc-title">AI Chat Prompt</h1>
        <p className="cinder-doc-lead">
          Full-featured AI prompt composer with drag-and-drop file attachments, portal-elevated model selection, MCP server connection toggles, live token budget breakdown, and mobile-first responsive adaptation.
        </p>

        <div className="cinder-doc-import">
          <code>import &#123; CDPromptInput &#125; from '@cinder-ui/core';</code>
        </div>
      </div>

      <section id="when-to-use" className="cinder-doc-section">
        <h2 className="cinder-section-heading">When To Use</h2>
        <ul className="cinder-doc-list">
          <li><strong>AI Copilots &amp; Agents</strong>: Composing multi-turn prompts with codebase files, images, and active MCP tool servers.</li>
          <li><strong>Multi-Model Interfaces</strong>: Letting users switch reasoning/speed models and monitor context window budgets without leaving the composer.</li>
          <li><strong>Responsive Chat Shells</strong>: Adapting seamlessly across desktop and 360px mobile viewports with non-clipped body-portaled overlays.</li>
        </ul>
      </section>

      <section id="examples" className="cinder-doc-section">
        <h2 className="cinder-section-heading">Interactive Demonstrations</h2>

        <div className="cinder-demos-grid">
          <DemoCard
            fullWidth
            title="Full AI Copilot Prompt Composer"
            description="Attach files via picker, paste, or drag-and-drop; switch models; toggle or reconnect MCP servers; inspect live token budget; and press Enter to stream."
            code={`import { CDPromptInput } from '@cinder-ui/core';

export default () => (
  <CDPromptInput
    models={models}
    selectedModelId={modelId}
    onModelChange={(id) => setModelId(id)}
    attachments={attachments}
    onAttachmentsChange={setAttachments}
    mcpServers={mcpServers}
    onToggleMcpServer={handleToggleMcp}
    tokenUsage={{ used: 18420, limit: 128000, contextTokens: 16200 }}
    onSubmit={(payload) => console.log(payload)}
  />
);`}
          >
            <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "14px" }}>
              <CDPromptInput
                value={promptValue}
                onChange={setPromptValue}
                models={SAMPLE_MODELS}
                selectedModelId={selectedModelId}
                onModelChange={(id: string): void => setSelectedModelId(id)}
                attachments={attachments}
                onAttachmentsChange={setAttachments}
                mcpServers={mcpServers}
                onToggleMcpServer={handleToggleMcp}
                onReconnectMcpServer={handleReconnectMcp}
                tokenUsage={tokenUsage}
                suggestions={QUICK_SUGGESTIONS}
                isStreaming={isStreaming}
                onStop={(): void => setIsStreaming(false)}
                onSubmit={handleSubmit}
              />

              {lastSubmission && (
                <div
                  style={{
                    padding: "10px 12px",
                    borderRadius: "8px",
                    border: "1px solid var(--cinder-border)",
                    background: "var(--cinder-bg)",
                    fontSize: "12px",
                    color: "var(--cinder-muted)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "12px",
                    flexWrap: "wrap",
                  }}
                >
                  <span>
                    <strong style={{ color: "var(--cinder-text)" }}>
                      {isStreaming ? "Streaming response..." : "Last submitted:"}
                    </strong>{" "}
                    Model <code>{lastSubmission.modelId}</code> ·{" "}
                    {lastSubmission.attachments.length} attachments ·{" "}
                    {lastSubmission.connectedMcpIds.length} MCP servers active
                  </span>
                  <CDButton size="xs" variant="ghost" onClick={(): void => setLastSubmission(null)}>
                    Dismiss
                  </CDButton>
                </div>
              )}
            </div>
          </DemoCard>

          <DemoCard
            fullWidth
            title="Mobile Viewport Adaptation (360px)"
            description="At narrow mobile widths, toolbar controls stay accessible with 36px touch targets, condensed labels, and viewport-clamped portal popovers."
            code={`<div style={{ maxWidth: '360px', margin: '0 auto' }}>
  <CDPromptInput
    models={models}
    mcpServers={mcpServers}
    tokenUsage={{ used: 92400, limit: 128000 }}
  />
</div>`}
          >
            <div
              style={{
                width: "100%",
                maxWidth: "360px",
                margin: "0 auto",
                padding: "14px",
                borderRadius: "16px",
                border: "1px solid var(--cinder-border)",
                background: "var(--cinder-bg)",
              }}
            >
              <CDPromptInput
                value={mobileValue}
                onChange={setMobileValue}
                models={SAMPLE_MODELS}
                selectedModelId={mobileModelId}
                onModelChange={(id: string): void => setMobileModelId(id)}
                mcpServers={mcpServers}
                onToggleMcpServer={handleToggleMcp}
                onReconnectMcpServer={handleReconnectMcp}
                tokenUsage={{
                  used: 98400,
                  limit: 128000,
                  contextTokens: 96000,
                  estimatedCost: "\$0.18",
                }}
                placeholder="Mobile prompt..."
              />
            </div>
          </DemoCard>
        </div>
      </section>

      <section id="api" className="cinder-doc-section">
        <h2 className="cinder-section-heading">API Specification</h2>
        <ApiTable data={apiProps} />
      </section>
    </div>
  );
}
