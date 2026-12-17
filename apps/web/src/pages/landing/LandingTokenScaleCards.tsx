import type { ReactElement } from "react";
import { Card } from "@tec-triad/cinder-ui";

interface PaletteToken {
  readonly label: string;
  readonly token: string;
  readonly hexDark: string;
  readonly hexLight: string;
}

const PALETTE_TOKENS: readonly PaletteToken[] = [
  { label: "Canvas", token: "--cinder-bg", hexDark: "#09090b", hexLight: "#fafafa" },
  { label: "Surface", token: "--cinder-surface", hexDark: "#121215", hexLight: "#ffffff" },
  { label: "Border", token: "--cinder-border", hexDark: "#27272a", hexLight: "#e4e4e7" },
  { label: "Primary", token: "--cinder-primary", hexDark: "#3b82f6", hexLight: "#2563eb" },
  { label: "Muted", token: "--cinder-muted", hexDark: "#a1a1aa", hexLight: "#71717a" },
];

const SPACING_STEPS: readonly number[] = [4, 8, 12, 16, 24, 32];

const RADIUS_STEPS: readonly { readonly name: string; readonly token: string; readonly px: string }[] = [
  { name: "Controls", token: "--cinder-radius-md", px: "8px" },
  { name: "Cards", token: "--cinder-radius-lg", px: "12px" },
  { name: "Modals", token: "--cinder-radius-xl", px: "16px" },
  { name: "Pills", token: "full", px: "9999px" },
];

export function LandingTokenScaleCards(): ReactElement {
  return (
    <div className="ds-foundation-grid" aria-label="Cinder Slate foundational visual scales">
      {/* Color Palette */}
      <Card variant="surface" className="ds-scale-card">
        <div className="ds-scale-title">Color Palette (Dark / Light)</div>
        <div className="ds-swatch-list">
          {PALETTE_TOKENS.map((item: PaletteToken) => (
            <div key={item.token} className="ds-swatch-row">
              <div className="ds-swatch-chips">
                <span
                  className="ds-swatch-box"
                  style={{ backgroundColor: item.hexDark }}
                  title={`Dark ${item.hexDark}`}
                />
                <span
                  className="ds-swatch-box"
                  style={{ backgroundColor: item.hexLight }}
                  title={`Light ${item.hexLight}`}
                />
              </div>
              <div className="ds-swatch-meta">
                <span className="ds-swatch-label">{item.label}</span>
                <code className="ds-swatch-token">{item.token}</code>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Typography Scale */}
      <Card variant="surface" className="ds-scale-card">
        <div className="ds-scale-title">Typography Scale</div>
        <div className="ds-type-stack">
          <div className="ds-type-sample ds-type-display">Display Title 36px</div>
          <div className="ds-type-sample ds-type-heading">Section Heading 24px</div>
          <div className="ds-type-sample ds-type-body">UI Body Plus Jakarta Sans 15px</div>
          <code className="ds-type-sample ds-type-mono">JetBrains Mono 13px // Tokens</code>
        </div>
      </Card>

      {/* Spacing, Radii & Shadows */}
      <Card variant="surface" className="ds-scale-card">
        <div className="ds-scale-title">Spacing, Radii &amp; Elevation</div>
        <div className="ds-spacing-bars">
          {SPACING_STEPS.map((px: number) => (
            <div key={px} className="ds-spacing-item">
              <span className="ds-spacing-label">{px}px</span>
              <span className="ds-spacing-bar" style={{ width: `${Math.min(px * 3.2, 120)}px` }} />
            </div>
          ))}
        </div>
        <div className="ds-radii-row">
          {RADIUS_STEPS.map((rad) => (
            <div
              key={rad.name}
              className="ds-radius-tile"
              style={{ borderRadius: rad.px }}
            >
              <span>{rad.name}</span>
              <code>{rad.px}</code>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
