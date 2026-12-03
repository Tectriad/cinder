import { useCallback, useRef, useState, type ReactElement } from "react";
import { createPortal } from "react-dom";
import type { CDTokenUsage } from "./types";
import { usePortalPosition } from "./usePortalPosition";

interface PromptTokenMeterProps {
  readonly tokenUsage?: CDTokenUsage;
}

function formatTokenCount(count: number): string {
  if (count >= 1000000) {
    return `${(count / 1000000).toFixed(1)}M`;
  }
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}k`;
  }
  return String(count);
}

export function PromptTokenMeter({ tokenUsage }: PromptTokenMeterProps): ReactElement | null {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const handleClose = useCallback((): void => {
    setIsOpen(false);
  }, []);

  const coords = usePortalPosition({
    isOpen,
    triggerRef,
    panelRef,
    preferredWidth: 272,
    estimatedHeight: 220,
    preferredPlacement: "top",
    align: "right",
    onClose: handleClose,
  });

  if (!tokenUsage || tokenUsage.limit <= 0) {
    return null;
  }

  const ratio: number = Math.min(1, Math.max(0, tokenUsage.used / tokenUsage.limit));
  const percent: number = Math.round(ratio * 100);
  const toneClass: string =
    percent >= 90 ? "is-danger" : percent >= 75 ? "is-warning" : "is-normal";

  const radius = 9;
  const circumference: number = 2 * Math.PI * radius;
  const strokeDashoffset: number = circumference * (1 - ratio);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        className={`cinder-prompt-token-btn ${toneClass} ${isOpen ? "is-open" : ""}`}
        onClick={(): void => setIsOpen((prev: boolean): boolean => !prev)}
        title={`Context usage: ${tokenUsage.used.toLocaleString()} / ${tokenUsage.limit.toLocaleString()} tokens (${percent}%)`}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="cinder-prompt-token-ring"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r={radius} className="cinder-prompt-token-track" />
          <circle
            cx="12"
            cy="12"
            r={radius}
            className="cinder-prompt-token-arc"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
          />
        </svg>
        <span className="cinder-prompt-token-text">
          {formatTokenCount(tokenUsage.used)}
          <span className="cinder-prompt-token-limit"> / {formatTokenCount(tokenUsage.limit)}</span>
        </span>
      </button>

      {isOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={panelRef}
            className={`cinder-prompt-popover cinder-prompt-token-popover placement-${coords.placement}`}
            role="dialog"
            aria-label="Token usage breakdown"
            style={{
              top: `${coords.top}px`,
              left: `${coords.left}px`,
              width: `${coords.width}px`,
            }}
          >
            <div className="cinder-prompt-popover-header">
              <span className="cinder-prompt-popover-title">Context Budget</span>
              <span className={`cinder-prompt-token-pct ${toneClass}`}>{percent}% used</span>
            </div>

            <div className="cinder-prompt-token-bar-track">
              <div
                className={`cinder-prompt-token-bar-fill ${toneClass}`}
                style={{ width: `${percent}%` }}
              />
            </div>

            <div className="cinder-prompt-token-rows">
              {typeof tokenUsage.contextTokens === "number" && (
                <div className="cinder-prompt-token-row">
                  <span>Conversation context</span>
                  <span>{tokenUsage.contextTokens.toLocaleString()}</span>
                </div>
              )}
              {typeof tokenUsage.promptDraftTokens === "number" && (
                <div className="cinder-prompt-token-row">
                  <span>Current prompt draft</span>
                  <span>{tokenUsage.promptDraftTokens.toLocaleString()}</span>
                </div>
              )}
              {typeof tokenUsage.attachmentTokens === "number" && (
                <div className="cinder-prompt-token-row">
                  <span>Attachments</span>
                  <span>{tokenUsage.attachmentTokens.toLocaleString()}</span>
                </div>
              )}
              <div className="cinder-prompt-token-row is-total">
                <span>Remaining window</span>
                <span>{Math.max(0, tokenUsage.limit - tokenUsage.used).toLocaleString()}</span>
              </div>
              {tokenUsage.estimatedCost && (
                <div className="cinder-prompt-token-row">
                  <span>Est. request cost</span>
                  <span>{tokenUsage.estimatedCost}</span>
                </div>
              )}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
