import { useState, type ReactElement, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import {
  Button,
  Badge,
  Card,
  Input,
  Switch,
  Progress,
  CINDER_VERSION,
  CDCopyIcon,
} from "@tec-triad/cinder-ui";
import {
  ArrowRight,
  Check,
  GitBranch,
  ShieldCheck,
  Terminal,
} from "@tec-triad/iconforge-react";

type PackageManager = "npm" | "pnpm" | "yarn" | "bun";

const INSTALL_COMMANDS: Record<PackageManager, string> = {
  npm: "npm install @tec-triad/cinder-ui",
  pnpm: "pnpm add @tec-triad/cinder-ui",
  yarn: "yarn add @tec-triad/cinder-ui",
  bun: "bun add @tec-triad/cinder-ui",
};

const HERO_BADGES: readonly string[] = ["React", "TypeScript", "Composable", "Developer-first"];

export function LandingHero(): ReactElement {
  const [selectedPm, setSelectedPm] = useState<PackageManager>("npm");
  const [hasCopied, setHasCopied] = useState<boolean>(false);
  const [strictTokens, setStrictTokens] = useState<boolean>(true);
  const [serviceName, setServiceName] = useState<string>("cinder-edge-api");
  const [deployStep, setDeployStep] = useState<"idle" | "deploying" | "live">("live");

  const activeCommand: string = INSTALL_COMMANDS[selectedPm];

  const handleCopyCommand = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(activeCommand);
      setHasCopied(true);
      setTimeout(() => setHasCopied(false), 2000);
    } catch {
      setHasCopied(false);
    }
  };

  const handleSimulateRollout = (): void => {
    setDeployStep("deploying");
    setTimeout(() => {
      setDeployStep("live");
    }, 650);
  };

  return (
    <section
      className="hero-section bg-grid-slate"
      aria-labelledby="hero-heading"
    >
      <div className="app-container hero-split-grid">
        {/* Left Column: Product Positioning, Badges, Install & CTAs */}
        <div className="hero-copy-col">
          <div className="hero-meta-row">
            <Badge variant="accent" size="md" dot pulse>
              v{CINDER_VERSION}
            </Badge>
            <a
              href="https://github.com/Tectriad/cinder"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-repo-link"
            >
              <GitBranch size={14} aria-hidden="true" />
              <span>Tectriad/cinder</span>
            </a>
          </div>

          <h1 id="hero-heading" className="hero-title hero-title-left">
            Build better interfaces.{" "}
            <span className="hero-highlight-text">Ship faster.</span>
          </h1>

          <p className="hero-subtitle hero-subtitle-left">
            A modern React component library built for developers who care about design,
            accessibility, and developer experience.
          </p>

          <div className="hero-spec-badges" aria-label="Core library capabilities">
            {HERO_BADGES.map((label: string) => (
              <Badge key={label} variant="default" size="sm">
                {label}
              </Badge>
            ))}
          </div>

          <div
            className="hero-install-card hero-install-card-left"
            role="region"
            aria-label="Package manager install command"
          >
            <div className="hero-install-tabs" role="tablist" aria-label="Select package manager">
              {(["npm", "pnpm", "yarn", "bun"] as const).map((pm: PackageManager) => {
                const isSelected: boolean = selectedPm === pm;
                return (
                  <button
                    key={pm}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`hero-install-tab ${isSelected ? "hero-install-tab-active" : ""}`}
                    onClick={() => setSelectedPm(pm)}
                  >
                    {pm}
                  </button>
                );
              })}
            </div>

            <div className="hero-install-code-row">
              <div className="hero-install-code-text">
                <Terminal size={14} className="hero-install-term-icon" aria-hidden="true" />
                <code>{activeCommand}</code>
              </div>

              <button
                type="button"
                className="hero-install-copy-btn"
                onClick={handleCopyCommand}
                aria-label={hasCopied ? "Command copied" : `Copy ${selectedPm} command`}
              >
                {hasCopied ? (
                  <>
                    <Check size={14} color="var(--cinder-success)" aria-hidden="true" />
                    <span className="hero-copy-label" style={{ color: "var(--cinder-success)" }}>
                      Copied
                    </span>
                  </>
                ) : (
                  <>
                    <CDCopyIcon size={14} aria-hidden="true" />
                    <span className="hero-copy-label">Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="hero-actions hero-actions-left">
            <Button
              as={Link}
              to="/components/getting-started"
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight size={16} aria-hidden="true" />}
            >
              Get Started
            </Button>

            <Button
              as={Link}
              to="/components/overview"
              variant="outline"
              size="lg"
            >
              Explore Components
            </Button>
          </div>
        </div>

        {/* Right Column: Live Interactive Component Stage */}
        <div className="hero-stage-col">
          <Card variant="surface" className="hero-stage-card">
            <div className="hero-stage-header">
              <div className="hero-stage-title-wrap">
                <ShieldCheck size={16} color="var(--cinder-primary)" aria-hidden="true" />
                <span className="hero-stage-heading">Production Workspace</span>
              </div>
              <Badge
                variant={deployStep === "live" ? "success" : "accent"}
                size="sm"
                dot
                pulse={deployStep === "deploying"}
              >
                {deployStep === "deploying" ? "Syncing..." : "Ready"}
              </Badge>
            </div>

            <div className="hero-stage-body">
              <Input
                label="Deployment Target"
                value={serviceName}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setServiceName(e.target.value)}
                helperText="Live Cinder Input connected to state"
              />

              <div className="hero-stage-toggle-row">
                <div>
                  <div className="hero-stage-label">Cinder Slate Token Guard</div>
                  <div className="hero-stage-sublabel">Strict contrast and keyboard ring checks</div>
                </div>
                <Switch
                  checked={strictTokens}
                  onChange={setStrictTokens}
                  aria-label="Toggle Cinder Slate token guard"
                />
              </div>

              <div className="hero-stage-progress-wrap">
                <div className="hero-stage-progress-top">
                  <span>Bundle Tree-Shake Health</span>
                  <span className="hero-stage-mono">
                    {strictTokens ? "98% Optimal" : "82% Standard"}
                  </span>
                </div>
                <Progress
                  value={strictTokens ? 98 : 82}
                  status={strictTokens ? "success" : "normal"}
                />
              </div>

              <div className="hero-stage-footer">
                <span className="hero-stage-target-chip">{serviceName || "untitled-app"}</span>
                <div className="hero-stage-btns">
                  <Button
                    variant="secondary"
                    size="sm"
                    as={Link}
                    to="/tokens"
                  >
                    Inspect Tokens
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    isLoading={deployStep === "deploying"}
                    onClick={handleSimulateRollout}
                  >
                    Verify Build
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
