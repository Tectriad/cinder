import { useState, type ReactElement, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CDCodeEditor,
  CDCopyIcon,
  CDDropdownMenu,
  CDInput,
  CDModal,
  CDSelect,
  CDTable,
  CDTabs,
  CDTooltip,
} from "@tec-triad/cinder-ui";
import { ArrowRight, Check, Code, Search } from "@tec-triad/iconforge-react";

interface ServiceRow {
  readonly id: string;
  readonly service: string;
  readonly region: string;
  readonly status: string;
}

const SAMPLE_ROWS: ServiceRow[] = [
  { id: "edge-1", service: "API Gateway", region: "us-east-1", status: "Healthy" },
  { id: "edge-2", service: "Token Service", region: "eu-west-1", status: "Active" },
  { id: "edge-3", service: "Telemetry Sync", region: "ap-south-1", status: "Standby" },
];

export function LandingShowcaseSection(): ReactElement {
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [loadingDemo, setLoadingDemo] = useState<boolean>(false);
  const [selectedAction, setSelectedAction] = useState<string>("Restart Cluster");
  const [regionVal, setRegionVal] = useState<string>("us-east");
  const [inputVal, setInputVal] = useState<string>("gateway-prod-01");
  const [selectedKeys, setSelectedKeys] = useState<string[]>(["edge-1"]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [openSnippet, setOpenSnippet] = useState<string | null>(null);

  const handleCopy = async (id: string, code: string): Promise<void> => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      setCopiedId(null);
    }
  };

  const renderCardActions = (id: string, docPath: string, snippet: string): ReactElement => (
    <div className="showcase-card-footer">
      <div className="showcase-footer-actions">
        <button
          type="button"
          className="hero-install-copy-btn"
          onClick={() => setOpenSnippet((prev: string | null) => (prev === id ? null : id))}
          aria-expanded={openSnippet === id}
          aria-label={`Toggle source for ${id}`}
        >
          <Code size={12} aria-hidden="true" />
          <span>{openSnippet === id ? "Hide Code" : "Code"}</span>
        </button>
        <button
          type="button"
          className="hero-install-copy-btn"
          onClick={() => {
            void handleCopy(id, snippet);
          }}
          aria-label={`Copy ${id} code`}
        >
          {copiedId === id ? (
            <Check size={12} color="var(--cinder-success)" aria-hidden="true" />
          ) : (
            <CDCopyIcon size={12} aria-hidden="true" />
          )}
          <span>{copiedId === id ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <Link to={docPath} className="showcase-doc-link">
        <span>Docs</span>
        <ArrowRight size={13} aria-hidden="true" />
      </Link>
    </div>
  );

  const buttonsSnippet = `<Button variant="primary" onClick={run}>Deploy</Button>
<Button variant="outline" isLoading={loading}>Syncing</Button>
<Badge variant="success" dot pulse>v1.0.0 Live</Badge>`;

  const formSnippet = `<CDInput value={val} onChange={setVal} prefix={<Search size={14} />} />
<CDSelect value={region} onChange={setRegion} options={regions} showSearch />
<CDDropdownMenu items={actions}><Button variant="outline">Actions</Button></CDDropdownMenu>`;

  const tabsTooltipSnippet = `<CDTabs defaultValue="api" items={[
  { key: "api", label: "API", children: <div>Typed exports</div> },
  { key: "tokens", label: "Tokens", children: <div>CSS Variables</div> },
]} />
<CDTooltip title="Portal elevated tooltip"><Button variant="secondary">Hover</Button></CDTooltip>`;

  const dialogSnippet = `<Button variant="primary" onClick={() => setOpen(true)}>Open Dialog</Button>
<CDModal open={open} title="Release Preflight" onClose={() => setOpen(false)}>
  Security scan and test coverage passed.
</CDModal>`;

  const tableSnippet = `<CDTable
  rowKey="id"
  columns={columns}
  dataSource={rows}
  rowSelection={{ selectedRowKeys, onChange: setSelectedKeys }}
/>`;

  return (
    <section id="showcase" className="section showcase-section" aria-labelledby="showcase-heading">
      <div className="app-container">
        <div className="section-header">
          <div className="section-tag">
            <Badge variant="primary" size="md">Interactive Component Showcase</Badge>
          </div>
          <h2 id="showcase-heading" className="section-title">
            Real Working Primitives. Zero Static Mockups.
          </h2>
          <p className="section-desc">
            Every preview below renders live Cinder UI components with full keyboard navigation,
            dark and light theme reactivity, source snippets, and direct documentation links.
          </p>
        </div>

        <div className="showcase-bento-grid">
          {/* Card 1: Buttons & Badges */}
          <Card variant="surface" className="showcase-card showcase-span-6">
            <CardHeader className="showcase-card-top">
              <div>
                <CardTitle className="showcase-card-title">Buttons &amp; Badges</CardTitle>
                <span className="showcase-card-sub">Interactive variants, loading state &amp; status pills</span>
              </div>
              <Badge variant="success" size="sm" dot pulse>Live</Badge>
            </CardHeader>
            <CardContent className="showcase-card-body">
              <div className="showcase-demo-row">
                <Button
                  variant="primary"
                  size="sm"
                  isLoading={loadingDemo}
                  onClick={() => {
                    setLoadingDemo(true);
                    setTimeout(() => setLoadingDemo(false), 900);
                  }}
                >
                  {loadingDemo ? "Deploying..." : "Simulate Action"}
                </Button>
                <Button variant="secondary" size="sm">Secondary</Button>
                <Button variant="outline" size="sm">Outline</Button>
                <Badge variant="primary" size="sm" dot>Active</Badge>
                <Badge variant="accent" size="sm">Composable</Badge>
              </div>
              {openSnippet === "buttons" && (
                <pre className="showcase-code-pre"><code>{buttonsSnippet}</code></pre>
              )}
              {renderCardActions("buttons", "/components/button", buttonsSnippet)}
            </CardContent>
          </Card>

          {/* Card 2: Inputs, Select & Dropdown */}
          <Card variant="surface" className="showcase-card showcase-span-6">
            <CardHeader className="showcase-card-top">
              <div>
                <CardTitle className="showcase-card-title">Inputs, Select &amp; Dropdown Menu</CardTitle>
                <span className="showcase-card-sub">Searchable portal select and contextual actions</span>
              </div>
              <Badge variant="primary" size="sm">Forms</Badge>
            </CardHeader>
            <CardContent className="showcase-card-body">
              <div className="showcase-form-stack">
                <CDInput
                  value={inputVal}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setInputVal(e.target.value)}
                  prefix={<Search size={14} aria-hidden="true" />}
                  placeholder="Cluster hostname..."
                />
                <div className="showcase-inline-controls">
                  <div style={{ flex: 1, minWidth: "160px" }}>
                    <CDSelect
                      value={regionVal}
                      showSearch
                      placeholder="Select region"
                      onChange={(val: string) => setRegionVal(String(val))}
                      options={[
                        { label: "us-east (Virginia)", value: "us-east" },
                        { label: "eu-west (Dublin)", value: "eu-west" },
                        { label: "ap-south (Mumbai)", value: "ap-south" },
                      ]}
                    />
                  </div>
                  <CDDropdownMenu
                    items={[
                      { key: "restart", label: "Restart Cluster", onClick: () => setSelectedAction("Restart Cluster") },
                      { key: "drain", label: "Drain Nodes", onClick: () => setSelectedAction("Drain Nodes") },
                      { key: "logs", label: "Tail Logs", onClick: () => setSelectedAction("Tail Logs") },
                    ]}
                  >
                    <Button variant="outline" size="md">
                      {selectedAction}
                    </Button>
                  </CDDropdownMenu>
                </div>
              </div>
              {openSnippet === "forms" && (
                <pre className="showcase-code-pre"><code>{formSnippet}</code></pre>
              )}
              {renderCardActions("forms", "/components/select", formSnippet)}
            </CardContent>
          </Card>

          {/* Card 3: Tabs & Tooltips */}
          <Card variant="surface" className="showcase-card showcase-span-6">
            <CardHeader className="showcase-card-top">
              <div>
                <CardTitle className="showcase-card-title">Tabs &amp; Tooltips</CardTitle>
                <span className="showcase-card-sub">Animated tab panels and portal floating hints</span>
              </div>
              <Badge variant="default" size="sm">Navigation</Badge>
            </CardHeader>
            <CardContent className="showcase-card-body">
              <div className="showcase-tabs-row">
                <CDTabs
                  defaultValue="api"
                  items={[
                    {
                      key: "api",
                      label: "API Surface",
                      children: <p className="showcase-tab-copy">Strict polymorphic props exported across ESM and CJS.</p>,
                    },
                    {
                      key: "tokens",
                      label: "CSS Tokens",
                      children: <p className="showcase-tab-copy">Centralized `--cinder-*` custom properties for instant theming.</p>,
                    },
                  ]}
                />
                <CDTooltip title="Accessible portal tooltip with edge flip">
                  <Button variant="secondary" size="sm">Hover for Tooltip</Button>
                </CDTooltip>
              </div>
              {openSnippet === "tabs" && (
                <pre className="showcase-code-pre"><code>{tabsTooltipSnippet}</code></pre>
              )}
              {renderCardActions("tabs", "/components/tabs", tabsTooltipSnippet)}
            </CardContent>
          </Card>

          {/* Card 4: Dialogs & Cards */}
          <Card variant="surface" className="showcase-card showcase-span-6">
            <CardHeader className="showcase-card-top">
              <div>
                <CardTitle className="showcase-card-title">Dialogs &amp; Cards</CardTitle>
                <span className="showcase-card-sub">Focus-trapped modal dialog with Escape dismissal</span>
              </div>
              <Badge variant="default" size="sm">Overlays</Badge>
            </CardHeader>
            <CardContent className="showcase-card-body">
              <div className="showcase-dialog-box">
                <p className="showcase-tab-copy">
                  Open an actual body-portaled <code>CDModal</code> dialog with backdrop blur and keyboard trapping.
                </p>
                <Button variant="primary" size="sm" onClick={() => setModalOpen(true)}>
                  Open Live Dialog
                </Button>
              </div>
              <CDModal
                open={modalOpen}
                title="Release Preflight Check"
                onClose={() => setModalOpen(false)}
              >
                <p style={{ margin: "0 0 16px 0", color: "var(--cinder-muted)", lineHeight: 1.6 }}>
                  Security integrity scan, TypeScript checks, and Vitest coverage thresholds all
                  passed for <code>@tec-triad/cinder-ui</code>.
                </p>
                <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px" }}>
                  <Button variant="outline" size="sm" onClick={() => setModalOpen(false)}>
                    Close
                  </Button>
                  <Button variant="primary" size="sm" onClick={() => setModalOpen(false)}>
                    Confirm
                  </Button>
                </div>
              </CDModal>
              {openSnippet === "dialog" && (
                <pre className="showcase-code-pre"><code>{dialogSnippet}</code></pre>
              )}
              {renderCardActions("dialog", "/components/modal", dialogSnippet)}
            </CardContent>
          </Card>

          {/* Card 5: Sortable Data Table */}
          <Card variant="surface" className="showcase-card showcase-span-7">
            <CardHeader className="showcase-card-top">
              <div>
                <CardTitle className="showcase-card-title">Data Table</CardTitle>
                <span className="showcase-card-sub">Sortable columns and multi-row selection</span>
              </div>
              <Badge variant="primary" size="sm">Data Display</Badge>
            </CardHeader>
            <CardContent className="showcase-card-body">
              <CDTable
                rowKey="id"
                columns={[
                  { title: "Service", dataIndex: "service", key: "service", sorter: true },
                  { title: "Region", dataIndex: "region", key: "region" },
                  { title: "Status", dataIndex: "status", key: "status" },
                ]}
                dataSource={SAMPLE_ROWS}
                rowSelection={{
                  selectedRowKeys: selectedKeys,
                  onChange: (keys: (string | number)[]) => setSelectedKeys(keys.map(String)),
                }}
              />
              {openSnippet === "table" && (
                <pre className="showcase-code-pre"><code>{tableSnippet}</code></pre>
              )}
              {renderCardActions("table", "/components/table", tableSnippet)}
            </CardContent>
          </Card>

          {/* Card 6: Code Editor */}
          <Card variant="surface" className="showcase-card showcase-span-5">
            <CardHeader className="showcase-card-top">
              <div>
                <CardTitle className="showcase-card-title">Code Editor</CardTitle>
                <span className="showcase-card-sub">Developer tooling with syntax highlighting</span>
              </div>
              <Badge variant="accent" size="sm">Tooling</Badge>
            </CardHeader>
            <CardContent className="showcase-card-body">
              <CDCodeEditor
                title="App.tsx"
                language="typescript"
                height={180}
                defaultValue={`import { Button } from "@tec-triad/cinder-ui";\n\nexport function App() {\n  return <Button variant="primary">Ship UI</Button>;\n}`}
              />
              {renderCardActions(
                "code-editor",
                "/components/code-editor",
                `<CDCodeEditor title="App.tsx" language="typescript" defaultValue={source} />`,
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
