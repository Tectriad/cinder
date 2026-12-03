import { useCallback, useRef, useState, type ReactElement } from "react";
import { createPortal } from "react-dom";
import { PromptMcpPlugIcon, PromptRefreshIcon } from "./PromptIcons";
import type { CDMCPConnectionStatus, CDMCPServer } from "./types";
import { usePortalPosition } from "./usePortalPosition";

interface PromptMCPPopoverProps {
  readonly servers: readonly CDMCPServer[];
  readonly disabled: boolean;
  readonly onToggleServer?: (serverId: string, enabled: boolean) => void;
  readonly onReconnectServer?: (serverId: string) => void;
}

const STATUS_LABEL_MAP: Record<CDMCPConnectionStatus, string> = {
  connected: "Connected",
  connecting: "Connecting",
  disconnected: "Off",
  error: "Error",
};

export function PromptMCPPopover({
  servers,
  disabled,
  onToggleServer,
  onReconnectServer,
}: PromptMCPPopoverProps): ReactElement | null {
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
    preferredWidth: 348,
    estimatedHeight: 310,
    preferredPlacement: "top",
    align: "left",
    onClose: handleClose,
  });

  if (servers.length === 0) {
    return null;
  }

  const connectedCount: number = servers.filter(
    (srv: CDMCPServer): boolean => srv.enabled && srv.status === "connected",
  ).length;
  const hasError: boolean = servers.some(
    (srv: CDMCPServer): boolean => srv.enabled && srv.status === "error",
  );

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        className={`cinder-prompt-pill-btn cinder-prompt-mcp-trigger ${isOpen ? "is-open" : ""} ${connectedCount > 0 ? "has-connections" : ""}`}
        onClick={(): void => setIsOpen((prev: boolean): boolean => !prev)}
        title={`MCP connections (${connectedCount}/${servers.length} connected)`}
      >
        <PromptMcpPlugIcon size={14} className="cinder-prompt-pill-icon" />
        <span className="cinder-prompt-mcp-label">MCP</span>
        <span
          className={`cinder-prompt-mcp-badge ${
            hasError ? "is-error" : connectedCount > 0 ? "is-connected" : ""
          }`}
        >
          {connectedCount}/{servers.length}
        </span>
      </button>

      {isOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={panelRef}
            className={`cinder-prompt-popover cinder-prompt-mcp-popover placement-${coords.placement}`}
            role="dialog"
            aria-label="MCP server connections"
            style={{
              top: `${coords.top}px`,
              left: `${coords.left}px`,
              width: `${coords.width}px`,
            }}
          >
            <div className="cinder-prompt-popover-header">
              <span className="cinder-prompt-popover-title">MCP Servers</span>
              <span className="cinder-prompt-popover-meta">{connectedCount} connected</span>
            </div>

            <div className="cinder-prompt-popover-list">
              {servers.map((server: CDMCPServer) => {
                const statusText: string = STATUS_LABEL_MAP[server.status];
                const metaLine: string =
                  server.status === "error" && server.errorMessage
                    ? server.errorMessage
                    : [
                        typeof server.toolCount === "number" ? `${server.toolCount} tools` : null,
                        server.description,
                      ]
                        .filter((part: string | null | undefined): part is string => Boolean(part))
                        .join(" · ");

                return (
                  <div key={server.id} className="cinder-prompt-mcp-row">
                    <div className="cinder-prompt-mcp-info">
                      <div className="cinder-prompt-mcp-row1">
                        <span className="cinder-prompt-option-name">{server.name}</span>
                        <span className={`cinder-prompt-status-pill is-${server.status}`}>
                          <span className="cinder-prompt-status-dot" aria-hidden="true" />
                          {statusText}
                        </span>
                      </div>
                      <div className="cinder-prompt-mcp-row2">
                        <span className="cinder-prompt-option-desc">
                          {metaLine || "Model Context Protocol endpoint"}
                        </span>
                      </div>
                    </div>

                    <div className="cinder-prompt-mcp-actions">
                      {server.status === "error" && onReconnectServer && (
                        <button
                          type="button"
                          className="cinder-prompt-reconnect-btn"
                          onClick={(): void => onReconnectServer(server.id)}
                          aria-label={`Reconnect ${server.name}`}
                          title={`Reconnect ${server.name}`}
                        >
                          <PromptRefreshIcon size={13} />
                        </button>
                      )}

                      <button
                        type="button"
                        role="switch"
                        aria-checked={server.enabled}
                        aria-label={`Toggle ${server.name}`}
                        className={`cinder-prompt-switch ${server.enabled ? "is-on" : ""}`}
                        onClick={(): void => onToggleServer?.(server.id, !server.enabled)}
                      >
                        <span className="cinder-prompt-switch-thumb" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
