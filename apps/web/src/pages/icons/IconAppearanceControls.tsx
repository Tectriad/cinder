import type { ChangeEvent, ReactElement } from "react";
import { useCinderTheme } from "@cinder-ui/core";
import type { IconVariant } from "@tec-triad/iconforge-core";
import type { IconExplorerState } from "./types";

interface IconAppearanceControlsProps {
  readonly state: IconExplorerState;
  readonly onVariantChange: (variant: IconVariant) => void;
  readonly onSizeChange: (size: number) => void;
  readonly onStrokeWidthChange: (width: number) => void;
  readonly onPrimaryColorChange: (color: string) => void;
  readonly onSecondaryColorChange: (color: string) => void;
}

const VARIANTS: readonly { readonly id: IconVariant; readonly label: string }[] = [
  { id: "outline", label: "Outline" },
  { id: "filled", label: "Filled" },
  { id: "duotone", label: "Duotone" },
  { id: "multicolor", label: "Multicolor" },
  { id: "gradient", label: "Gradient" },
  { id: "rounded", label: "Rounded" },
];

const DARK_PRESET_COLORS: readonly string[] = [
  "#fafafa",
  "#3b82f6",
  "#8b5cf6",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#06b6d4",
  "#ec4899",
];

const LIGHT_PRESET_COLORS: readonly string[] = [
  "#09090b",
  "#2563eb",
  "#7c3aed",
  "#059669",
  "#d97706",
  "#dc2626",
  "#0891b2",
  "#db2777",
];

const SIZE_PRESETS: readonly number[] = [16, 20, 24, 32, 48];

export function IconAppearanceControls({
  state,
  onVariantChange,
  onSizeChange,
  onStrokeWidthChange,
  onPrimaryColorChange,
  onSecondaryColorChange,
}: IconAppearanceControlsProps): ReactElement {
  const { resolvedMode } = useCinderTheme();
  const isLight: boolean = resolvedMode === "light";
  const presetColors: readonly string[] = isLight ? LIGHT_PRESET_COLORS : DARK_PRESET_COLORS;

  return (
    <div className="icon-drawer-section">
      <div className="icon-drawer-section-header">
        <span className="icon-drawer-section-title">Style & Appearance</span>
        <span className="icon-drawer-section-meta">{state.selectedVariant}</span>
      </div>

      {/* Style Variants Grid */}
      <div className="icon-drawer-variants-grid" role="group" aria-label="Icon style variants">
        {VARIANTS.map((v) => (
          <button
            key={v.id}
            type="button"
            className={`icon-drawer-variant-btn ${state.selectedVariant === v.id ? "active" : ""}`}
            onClick={(): void => onVariantChange(v.id)}
          >
            {v.label}
          </button>
        ))}
      </div>

      {/* Appearance Controls Card */}
      <div className="icon-drawer-appearance-card">
        {/* Size */}
        <div className="icon-drawer-control-block">
          <div className="icon-drawer-control-top">
            <span className="icon-control-label">Size</span>
            <span className="icon-control-value size-val">{state.iconSize}px</span>
          </div>
          <input
            type="range"
            min="16"
            max="64"
            step="4"
            value={state.iconSize}
            onChange={(e: ChangeEvent<HTMLInputElement>): void => onSizeChange(Number(e.target.value))}
            className="icon-slider-input icon-drawer-slider"
            aria-label="Icon size"
          />
          <div className="icon-preset-pills">
            {SIZE_PRESETS.map((s: number) => (
              <button
                key={s}
                type="button"
                className={`icon-size-pill ${state.iconSize === s ? "active" : ""}`}
                onClick={(): void => onSizeChange(s)}
              >
                {s}px
              </button>
            ))}
          </div>
        </div>

        {/* Stroke Width */}
        {state.selectedVariant !== "filled" && (
          <div className="icon-drawer-control-block">
            <div className="icon-drawer-control-top">
              <span className="icon-control-label">Stroke Width</span>
              <span className="icon-control-value stroke-val">{state.strokeWidth}px</span>
            </div>
            <input
              type="range"
              min="1"
              max="3"
              step="0.25"
              value={state.strokeWidth}
              onChange={(e: ChangeEvent<HTMLInputElement>): void =>
                onStrokeWidthChange(Number(e.target.value))
              }
              className="icon-slider-input icon-drawer-slider"
              aria-label="Stroke width"
            />
          </div>
        )}

        {/* Primary Color */}
        <div className="icon-drawer-control-split">
          <div className="icon-drawer-control-block">
            <span className="icon-control-label">Primary Color</span>
            <div className="icon-color-swatches">
              {presetColors.map((c: string, idx: number) => {
                const isDefaultContrast: boolean = idx === 0;
                const isActive: boolean = isDefaultContrast
                  ? state.primaryColor === "currentColor" ||
                    state.primaryColor === c ||
                    state.primaryColor === (isLight ? "#09090b" : "#fafafa")
                  : state.primaryColor === c;

                return (
                  <button
                    key={c}
                    type="button"
                    className={`icon-swatch-circle ${isActive ? "active" : ""}`}
                    style={{ backgroundColor: c }}
                    onClick={(): void =>
                      onPrimaryColorChange(isDefaultContrast ? "currentColor" : c)
                    }
                    title={isDefaultContrast ? `Adaptive Theme Color (${c})` : c}
                    aria-label={isDefaultContrast ? "Adaptive Theme Color" : c}
                  />
                );
              })}
              <input
                type="color"
                value={
                  state.primaryColor === "currentColor"
                    ? isLight
                      ? "#09090b"
                      : "#fafafa"
                    : state.primaryColor
                }
                onChange={(e: ChangeEvent<HTMLInputElement>): void =>
                  onPrimaryColorChange(e.target.value)
                }
                className="icon-color-native-input"
                title="Custom color"
                aria-label="Custom primary color"
              />
            </div>
          </div>
        </div>

        {/* Secondary Color for Duotone */}
        {state.selectedVariant === "duotone" && (
          <div className="icon-drawer-control-block">
            <span className="icon-control-label">Secondary Layer</span>
            <div className="icon-color-swatches">
              {presetColors.map((c: string, idx: number) => {
                const isActive: boolean =
                  idx === 1
                    ? !state.secondaryColor || state.secondaryColor === c
                    : state.secondaryColor === c;
                return (
                  <button
                    key={`sec-${c}`}
                    type="button"
                    className={`icon-swatch-circle ${isActive ? "active" : ""}`}
                    style={{ backgroundColor: c }}
                    onClick={(): void => onSecondaryColorChange(c)}
                    title={c}
                    aria-label={`Secondary layer ${c}`}
                  />
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
