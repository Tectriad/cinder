import { useState, useMemo, type ReactElement, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CINDER_VERSION,
  CDAlert,
  CDCopyIcon,
  CDInput,
  CDProgress,
  CDSwitch,
} from "@tec-triad/cinder-ui";
import { ArrowRight, Check, SlidersHorizontal } from "@tec-triad/iconforge-react";

type PlaygroundId = "button" | "badge" | "input" | "alert" | "progress" | "switch";
type PlaygroundSize = "sm" | "md" | "lg";

interface PlaygroundEntry {
  readonly id: PlaygroundId;
  readonly name: string;
  readonly docPath: string;
  readonly variants: readonly string[];
  readonly supportsSize: boolean;
  readonly supportsLoading?: boolean;
  readonly supportsDisabled?: boolean;
}

const PLAYGROUND_REGISTRY: readonly PlaygroundEntry[] = [
  {
    id: "button",
    name: "CDButton",
    docPath: "/components/button",
    variants: ["primary", "secondary", "outline", "ghost", "accent", "danger"],
    supportsSize: true,
    supportsLoading: true,
    supportsDisabled: true,
  },
  {
    id: "badge",
    name: "CDBadge",
    docPath: "/components/badge",
    variants: ["primary", "accent", "success", "warning", "danger", "default"],
    supportsSize: true,
  },
  {
    id: "input",
    name: "CDInput",
    docPath: "/components/input",
    variants: ["default"],
    supportsSize: true,
    supportsDisabled: true,
  },
  {
    id: "alert",
    name: "CDAlert",
    docPath: "/components/alert",
    variants: ["info", "success", "warning", "danger", "neutral"],
    supportsSize: false,
  },
  {
    id: "progress",
    name: "CDProgress",
    docPath: "/components/progress",
    variants: ["active", "success", "danger", "normal"],
    supportsSize: true,
  },
  {
    id: "switch",
    name: "CDSwitch",
    docPath: "/components/switch",
    variants: ["default"],
    supportsSize: true,
    supportsDisabled: true,
  },
];

export function LandingPlaygroundSection(): ReactElement {
  const [selectedId, setSelectedId] = useState<PlaygroundId>("button");
  const [variant, setVariant] = useState<string>("primary");
  const [size, setSize] = useState<PlaygroundSize>("md");
  const [previewTheme, setPreviewTheme] = useState<"dark" | "light">("dark");
  const [viewportMode, setViewportMode] = useState<"desktop" | "mobile">("desktop");
  const [labelText, setLabelText] = useState<string>("Deploy Service");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isDisabled, setIsDisabled] = useState<boolean>(false);
  const [switchChecked, setSwitchChecked] = useState<boolean>(true);
  const [progressValue, setProgressValue] = useState<number>(72);
  const [copied, setCopied] = useState<boolean>(false);

  const entry: PlaygroundEntry = useMemo(
    () => PLAYGROUND_REGISTRY.find((c: PlaygroundEntry) => c.id === selectedId) || PLAYGROUND_REGISTRY[0],
    [selectedId],
  );

  const handleSelectComponent = (nextId: PlaygroundId): void => {
    setSelectedId(nextId);
    const nextEntry: PlaygroundEntry =
      PLAYGROUND_REGISTRY.find((c: PlaygroundEntry) => c.id === nextId) || PLAYGROUND_REGISTRY[0];
    setVariant(nextEntry.variants[0]);
    if (nextId === "button") setLabelText("Deploy Service");
    if (nextId === "badge") setLabelText(`v${CINDER_VERSION} Ready`);
    if (nextId === "input") setLabelText("Enter cluster identifier...");
    if (nextId === "alert") setLabelText("Security checks passed");
  };

  const generatedCode: string = useMemo(() => {
    if (selectedId === "button") {
      return `import { Button } from "@tec-triad/cinder-ui";\n\n<Button\n  variant="${variant}"\n  size="${size}"${isLoading ? "\n  isLoading" : ""}${isDisabled ? "\n  disabled" : ""}\n>\n  ${labelText || "Action"}\n</Button>`;
    }
    if (selectedId === "badge") {
      return `import { Badge } from "@tec-triad/cinder-ui";\n\n<Badge variant="${variant}" size="${size}" dot>\n  ${labelText || "Status"}\n</Badge>`;
    }
    if (selectedId === "input") {
      return `import { CDInput } from "@tec-triad/cinder-ui";\n\n<CDInput\n  size="${size}"\n  placeholder="${labelText}"${isDisabled ? "\n  disabled" : ""}\n/>`;
    }
    if (selectedId === "alert") {
      return `import { CDAlert } from "@tec-triad/cinder-ui";\n\n<CDAlert\n  type="${variant}"\n  title="${labelText}"\n  description="All checks passed cleanly."\n/>`;
    }
    if (selectedId === "progress") {
      return `import { CDProgress } from "@tec-triad/cinder-ui";\n\n<CDProgress value={${progressValue}} status="${variant}" size="${size}" />`;
    }
    return `import { CDSwitch } from "@tec-triad/cinder-ui";\n\n<CDSwitch\n  size="${size}"\n  checked={${switchChecked}}\n  onChange={setChecked}${isDisabled ? "\n  disabled" : ""}\n/>`;
  }, [selectedId, variant, size, isLoading, isDisabled, labelText, progressValue, switchChecked]);

  const handleCopyCode = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(generatedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="playground" className="section playground-section" aria-labelledby="playground-heading">
      <div className="app-container">
        <div className="section-header">
          <div className="section-tag">
            <Badge variant="primary" size="md">Interactive Playground</Badge>
          </div>
          <h2 id="playground-heading" className="section-title">
            Configure Props. Inspect Code in Real Time.
          </h2>
          <p className="section-desc">
            Select a component from the registry, adjust variants, sizes, states, and theme polarity,
            and copy ready-to-use React JSX.
          </p>
        </div>

        <Card variant="surface" className="playground-shell">
          <div className="preview-scenario-bar" role="tablist" aria-label="Playground component selector">
            {PLAYGROUND_REGISTRY.map((item: PlaygroundEntry) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selectedId === item.id}
                className={`preview-scenario-btn ${selectedId === item.id ? "preview-scenario-btn-active" : ""}`}
                onClick={() => handleSelectComponent(item.id)}
              >
                <SlidersHorizontal size={13} aria-hidden="true" />
                <span>{item.name}</span>
              </button>
            ))}
          </div>

          <CardContent className="playground-grid">
            {/* Live Preview + Responsive Viewport */}
            <div className="playground-stage-pane">
              <div className="playground-stage-toolbar">
                <div className="hero-action-strip">
                  <Button
                    size="sm"
                    variant={previewTheme === "dark" ? "primary" : "outline"}
                    onClick={() => setPreviewTheme("dark")}
                  >
                    Dark Preview
                  </Button>
                  <Button
                    size="sm"
                    variant={previewTheme === "light" ? "primary" : "outline"}
                    onClick={() => setPreviewTheme("light")}
                  >
                    Light Preview
                  </Button>
                </div>

                <div className="hero-action-strip">
                  <Button
                    size="sm"
                    variant={viewportMode === "desktop" ? "secondary" : "ghost"}
                    onClick={() => setViewportMode("desktop")}
                  >
                    Desktop
                  </Button>
                  <Button
                    size="sm"
                    variant={viewportMode === "mobile" ? "secondary" : "ghost"}
                    onClick={() => setViewportMode("mobile")}
                  >
                    Mobile (375px)
                  </Button>
                </div>
              </div>

              <div
                data-theme={previewTheme}
                className={`playground-canvas ${viewportMode === "mobile" ? "playground-canvas-mobile" : ""}`}
              >
                {selectedId === "button" && (
                  <Button
                    variant={variant as "primary" | "secondary" | "outline" | "ghost" | "accent" | "danger"}
                    size={size}
                    isLoading={isLoading}
                    disabled={isDisabled}
                  >
                    {labelText || "Deploy Service"}
                  </Button>
                )}
                {selectedId === "badge" && (
                  <Badge
                    variant={variant as "primary" | "accent" | "success" | "warning" | "danger" | "default"}
                    size={size}
                    dot
                  >
                    {labelText || "v1.0.0 Ready"}
                  </Badge>
                )}
                {selectedId === "input" && (
                  <div style={{ width: "100%", maxWidth: "340px" }}>
                    <CDInput
                      size={size}
                      placeholder={labelText}
                      disabled={isDisabled}
                      aria-label="Playground preview input"
                    />
                  </div>
                )}
                {selectedId === "alert" && (
                  <div style={{ width: "100%", maxWidth: "420px" }}>
                    <CDAlert
                      type={variant as "info" | "success" | "warning" | "danger" | "neutral"}
                      title={labelText || "Security checks passed"}
                      description="All checks passed cleanly."
                    />
                  </div>
                )}
                {selectedId === "progress" && (
                  <div style={{ width: "100%", maxWidth: "360px" }}>
                    <CDProgress
                      value={progressValue}
                      status={variant as "active" | "success" | "danger" | "normal"}
                      size={size}
                      aria-label="Playground progress bar"
                    />
                  </div>
                )}
                {selectedId === "switch" && (
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <CDSwitch
                      size={size}
                      checked={switchChecked}
                      disabled={isDisabled}
                      onChange={(checked: boolean) => setSwitchChecked(checked)}
                      aria-label="Playground toggle switch"
                    />
                    <span style={{ fontSize: "13px", color: "var(--cinder-text)" }}>
                      {switchChecked ? "Enabled" : "Disabled"}
                    </span>
                  </div>
                )}
              </div>

              {/* Generated TSX */}
              <div className="preview-code-viewport">
                <div className="preview-code-header">
                  <span>Generated JSX &bull; {entry.name}</span>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <Link to={entry.docPath} className="showcase-doc-link">
                      <span>API Docs</span>
                      <ArrowRight size={12} aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      className="hero-install-copy-btn"
                      onClick={() => {
                        void handleCopyCode();
                      }}
                      aria-label="Copy playground React code"
                    >
                      {copied ? (
                        <Check size={12} color="var(--cinder-success)" aria-hidden="true" />
                      ) : (
                        <CDCopyIcon size={12} aria-hidden="true" />
                      )}
                      <span>{copied ? "Copied" : "Copy JSX"}</span>
                    </button>
                  </div>
                </div>
                <pre className="preview-code-block">
                  <code>{generatedCode}</code>
                </pre>
              </div>
            </div>

            {/* Right Controls Inspector */}
            <aside className="playground-controls-pane" aria-label="Property controls">
              <div className="playground-control-block">
                <label className="preview-control-label" htmlFor="pg-variant-select">
                  Variant / Status
                </label>
                <div id="pg-variant-select" className="playground-pills-wrap">
                  {entry.variants.map((v: string) => (
                    <button
                      key={v}
                      type="button"
                      className={`matrix-pill-btn ${variant === v ? "matrix-pill-btn-active" : ""}`}
                      onClick={() => setVariant(v)}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              {entry.supportsSize && (
                <div className="playground-control-block">
                  <span className="preview-control-label">Size</span>
                  <div className="playground-pills-wrap">
                    {(["sm", "md", "lg"] as const).map((sz: PlaygroundSize) => (
                      <button
                        key={sz}
                        type="button"
                        className={`matrix-pill-btn ${size === sz ? "matrix-pill-btn-active" : ""}`}
                        onClick={() => setSize(sz)}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {selectedId === "progress" ? (
                <div className="playground-control-block">
                  <label className="preview-control-label" htmlFor="pg-progress-num">
                    Progress ({progressValue}%)
                  </label>
                  <div className="playground-pills-wrap">
                    {[25, 50, 72, 95].map((pct: number) => (
                      <button
                        key={pct}
                        id={pct === 72 ? "pg-progress-num" : undefined}
                        type="button"
                        className={`matrix-pill-btn ${progressValue === pct ? "matrix-pill-btn-active" : ""}`}
                        onClick={() => setProgressValue(pct)}
                      >
                        {pct}%
                      </button>
                    ))}
                  </div>
                </div>
              ) : selectedId !== "switch" ? (
                <div className="playground-control-block">
                  <label className="preview-control-label" htmlFor="pg-label-input">
                    {selectedId === "input" ? "Placeholder" : "Label Text"}
                  </label>
                  <CDInput
                    id="pg-label-input"
                    value={labelText}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setLabelText(e.target.value)}
                    placeholder="Enter text..."
                  />
                </div>
              ) : null}

              {entry.supportsLoading && (
                <div className="hero-switch-row">
                  <span className="preview-control-label">Loading State (<code>isLoading</code>)</span>
                  <CDSwitch
                    size="sm"
                    checked={isLoading}
                    onChange={(checked: boolean) => setIsLoading(checked)}
                    aria-label="Toggle loading state"
                  />
                </div>
              )}

              {entry.supportsDisabled && (
                <div className="hero-switch-row">
                  <span className="preview-control-label">Disabled (<code>disabled</code>)</span>
                  <CDSwitch
                    size="sm"
                    checked={isDisabled}
                    onChange={(checked: boolean) => setIsDisabled(checked)}
                    aria-label="Toggle disabled state"
                  />
                </div>
              )}
            </aside>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
