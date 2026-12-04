import { useState, type ReactElement } from "react";
import {
  CDTimeline,
  CDBadge,
  CDButton,
  type CDTimelineCardVariant,
  type CDTimelineItem,
  type CDTimelineMode,
  type CDTimelineSize,
} from "@cinder-ui/core";
import {
  AlertTriangle,
  Check,
  GitBranch,
  AISparkle,
  ShieldCheck,
  Terminal,
} from "@tec-triad/iconforge-react";
import { DemoCard } from "../../components/DemoCard";
import { ApiTable } from "../../components/ApiTable";

const DEPLOY_ITEMS: readonly CDTimelineItem[] = [
  {
    id: "commit",
    timestamp: "10:04 UTC",
    title: "Release branch tagged (v0.2.0-rc.4)",
    description:
      "Verified strict TypeScript definitions, tree-shaking entry points, and CSS design tokens across dark and light themes.",
    badge: <CDBadge variant="default">Git</CDBadge>,
    color: "muted",
    variant: "soft",
    icon: <GitBranch size={13} aria-hidden="true" />,
  },
  {
    id: "checks",
    timestamp: "10:07 UTC",
    title: "Automated CI & accessibility suite passed",
    description:
      "Ran 148 component unit specs, contrast ratio verification, and keyboard focus checks with zero regressions.",
    badge: <CDBadge variant="success">Passed</CDBadge>,
    color: "success",
    variant: "solid",
    icon: <Check size={13} aria-hidden="true" />,
  },
  {
    id: "security",
    timestamp: "10:11 UTC",
    title: "Staging canary detected elevated p95 latency",
    description:
      "Latency spiked by 42ms on eu-west-1 edge nodes; automatic traffic hold prevented promotion until cache warm-up completed.",
    badge: <CDBadge variant="warning">Warning</CDBadge>,
    color: "warning",
    variant: "outline",
    icon: <AlertTriangle size={13} aria-hidden="true" />,
    lineStyle: "dashed",
  },
  {
    id: "rollout",
    timestamp: "10:18 UTC",
    title: "Production rollout live across all regions",
    description:
      "Zero-downtime deployment promoted to 100% traffic behind Cinder CDN edge routing.",
    badge: <CDBadge variant="primary">Live</CDBadge>,
    color: "primary",
    variant: "solid",
    icon: <AISparkle size={13} aria-hidden="true" />,
  },
];

const MILESTONE_ITEMS: readonly CDTimelineItem[] = [
  {
    id: "spec",
    label: "Phase 01",
    title: "Architecture RFC",
    description: "Token alignment & prop contract approved.",
    color: "success",
    variant: "solid",
    icon: <Check size={12} aria-hidden="true" />,
  },
  {
    id: "build",
    label: "Phase 02",
    title: "Core Implementation",
    description: "Vertical, alternate, and horizontal rails built.",
    color: "primary",
    variant: "solid",
    icon: <Terminal size={12} aria-hidden="true" />,
  },
  {
    id: "audit",
    label: "Phase 03",
    title: "Security & A11y Audit",
    description: "WCAG AA keyboard focus & RTL audit queued.",
    color: "accent",
    variant: "soft",
    icon: <ShieldCheck size={12} aria-hidden="true" />,
    lineStyle: "dashed",
  },
  {
    id: "release",
    label: "Phase 04",
    title: "Registry Publish",
    description: "Scheduled after docs sign-off.",
    color: "muted",
    variant: "outline",
  },
];

export function TimelineDocPage(): ReactElement {
  const [mode, setMode] = useState<CDTimelineMode>("left");
  const [size, setSize] = useState<CDTimelineSize>("md");
  const [cardVariant, setCardVariant] = useState<CDTimelineCardVariant>("surface");
  const [reverse, setReverse] = useState<boolean>(false);
  const [showPending, setShowPending] = useState<boolean>(true);
  const [selectedEvent, setSelectedEvent] = useState<string>("Click an item in the interactive audit trail below.");

  const interactiveItems: readonly CDTimelineItem[] = DEPLOY_ITEMS.map(
    (item: CDTimelineItem): CDTimelineItem => ({
      ...item,
      onClick: (): void => {
        setSelectedEvent(`Selected milestone: ${String(item.title ?? item.id)} (${String(item.timestamp ?? "")})`);
      },
    }),
  );

  const apiProps = [
    { property: "items", description: "Declarative array of timeline items with title, description, timestamp, badge, color, icon, and click handlers", type: "CDTimelineItem[]", default: "-" },
    { property: "children", description: "Optional JSX composition using <CDTimeline.Item>", type: "ReactNode", default: "-" },
    { property: "mode", description: "Rail alignment for vertical timelines (collapses alternate to left on mobile)", type: "'left' | 'alternate' | 'right'", default: "'left'" },
    { property: "orientation", description: "Switches between vertical stack and responsive horizontal milestone strip", type: "'vertical' | 'horizontal'", default: "'vertical'" },
    { property: "size", description: "Controls marker dimensions, vertical cadence, and typography scale", type: "'sm' | 'md' | 'lg'", default: "'md'" },
    { property: "cardVariant", description: "Renders plain clean rows or elevated Cinder surface event cards", type: "'plain' | 'surface'", default: "'plain'" },
    { property: "lineStyle", description: "Connector rail stroke pattern", type: "'solid' | 'dashed' | 'dotted'", default: "'solid'" },
    { property: "pending", description: "Appends an in-progress trailing node with spinner indicator", type: "boolean | ReactNode", default: "false" },
    { property: "reverse", description: "Reverses chronological order of rendered items", type: "boolean", default: "false" },
    { property: "ariaLabel", description: "Accessible label announced for the ordered list", type: "string", default: "'Timeline'" },
  ];

  return (
    <div className="cinder-doc-page">
      <div className="cinder-doc-header">
        <h1 className="cinder-doc-title">Timeline</h1>
        <p className="cinder-doc-lead">
          Chronological event rail for deployment logs, audit trails, onboarding flows, and release milestones across vertical, alternating, and horizontal layouts.
        </p>

        <div className="cinder-doc-import">
          <code>import &#123; CDTimeline &#125; from '@cinder-ui/core';</code>
        </div>
      </div>

      <section id="when-to-use" className="cinder-doc-section">
        <h2 className="cinder-section-heading">When To Use</h2>
        <ul className="cinder-doc-list">
          <li><strong>Audit &amp; Deployment Feeds</strong>: Presenting time-stamped system steps, status transitions, and live pending tasks.</li>
          <li><strong>Milestone Roadmaps</strong>: Communicating multi-phase product releases cleanly across horizontal or alternating two-column tracks.</li>
          <li><strong>Activity History</strong>: Tracking order fulfillment, ERP approvals, or ticket escalations with scannable semantic markers.</li>
        </ul>
      </section>

      <section id="examples" className="cinder-doc-section">
        <h2 className="cinder-section-heading">Interactive Demonstrations</h2>

        <div className="cinder-demos-grid">
          <DemoCard
            fullWidth
            title="Deployment &amp; Audit Rail Playground"
            description="Toggle rail alignment, card container elevation, density scale, reverse order, and live pending activity state."
            code={`import { CDTimeline, CDBadge } from '@cinder-ui/core';

export default () => (
  <CDTimeline
    mode="left"
    cardVariant="surface"
    pending="Monitoring production metrics..."
    items={deployItems}
  />
);`}
          >
            <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                {(["left", "alternate", "right"] as const).map((nextMode: CDTimelineMode): ReactElement => (
                  <CDButton
                    key={nextMode}
                    size="xs"
                    variant={mode === nextMode ? "primary" : "secondary"}
                    onClick={(): void => setMode(nextMode)}
                  >
                    Mode: {nextMode}
                  </CDButton>
                ))}
                {(["sm", "md", "lg"] as const).map((nextSize: CDTimelineSize): ReactElement => (
                  <CDButton
                    key={nextSize}
                    size="xs"
                    variant={size === nextSize ? "primary" : "secondary"}
                    onClick={(): void => setSize(nextSize)}
                  >
                    {nextSize.toUpperCase()}
                  </CDButton>
                ))}
                <CDButton
                  size="xs"
                  variant={cardVariant === "surface" ? "primary" : "secondary"}
                  onClick={(): void => setCardVariant(cardVariant === "surface" ? "plain" : "surface")}
                >
                  Card: {cardVariant}
                </CDButton>
                <CDButton
                  size="xs"
                  variant={reverse ? "primary" : "secondary"}
                  onClick={(): void => setReverse((prev: boolean): boolean => !prev)}
                >
                  Reverse: {reverse ? "On" : "Off"}
                </CDButton>
                <CDButton
                  size="xs"
                  variant={showPending ? "primary" : "secondary"}
                  onClick={(): void => setShowPending((prev: boolean): boolean => !prev)}
                >
                  Pending: {showPending ? "On" : "Off"}
                </CDButton>
              </div>

              <CDTimeline
                items={interactiveItems}
                mode={mode}
                size={size}
                cardVariant={cardVariant}
                reverse={reverse}
                pending={showPending ? "Monitoring production edge nodes..." : false}
              />

              <div
                style={{
                  fontSize: "12px",
                  color: "var(--cinder-muted)",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  border: "1px solid var(--cinder-border)",
                  background: "var(--cinder-bg)",
                }}
              >
                {selectedEvent}
              </div>
            </div>
          </DemoCard>

          <DemoCard
            fullWidth
            title="Horizontal Milestone Stepper"
            description="Stacks cleanly into a scrollable horizontal progress rail on desktop and adapts smoothly on narrow viewports."
            code={`<CDTimeline
  orientation="horizontal"
  items={milestones}
/>`}
          >
            <div style={{ width: "100%", paddingTop: "6px" }}>
              <CDTimeline orientation="horizontal" items={MILESTONE_ITEMS} />
            </div>
          </DemoCard>

          <DemoCard
            title="Declarative JSX Composition"
            description="Compose items declaratively using <CDTimeline.Item> when custom React trees or conditional nodes are cleaner than arrays."
            code={`<CDTimeline lineStyle="dotted">
  <CDTimeline.Item color="success" timestamp="09:00 AM" title="Invoice generated">
    Created PDF invoice #INV-4091 for Autumn semester fees.
  </CDTimeline.Item>
  <CDTimeline.Item color="danger" variant="outline" timestamp="09:14 AM" title="Card authorization declined">
    Issuer returned insufficient funds code.
  </CDTimeline.Item>
  <CDTimeline.Item color="primary" loading timestamp="09:20 AM" title="Awaiting retry payment" />
</CDTimeline>`}
          >
            <CDTimeline lineStyle="dotted">
              <CDTimeline.Item color="success" timestamp="09:00 AM" title="Invoice generated">
                Created PDF invoice #INV-4091 for Autumn semester fees.
              </CDTimeline.Item>
              <CDTimeline.Item color="danger" variant="outline" timestamp="09:14 AM" title="Card authorization declined">
                Issuer returned insufficient funds code; fallback reminder scheduled.
              </CDTimeline.Item>
              <CDTimeline.Item color="primary" loading timestamp="09:20 AM" title="Awaiting retry payment" />
            </CDTimeline>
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
