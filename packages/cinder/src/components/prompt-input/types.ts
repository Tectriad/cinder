import type { CSSProperties, ReactNode } from "react";

/**
 * Supported attachment states for files dropped, pasted, or selected in CDPromptInput.
 */
export type CDPromptAttachmentStatus = "ready" | "uploading" | "error";

/**
 * File or context attachment rendered in the composer's attachment strip.
 */
export interface CDPromptAttachment {
  readonly id: string;
  readonly name: string;
  readonly size: number;
  readonly type: string;
  readonly previewUrl?: string;
  readonly status?: CDPromptAttachmentStatus;
  readonly progress?: number;
  readonly errorMessage?: string;
}

/**
 * Selectable AI model definition displayed inside the Model Selection dropdown.
 */
export interface CDPromptModel {
  readonly id: string;
  readonly name: string;
  readonly provider?: string;
  readonly description?: string;
  readonly badge?: string;
  readonly contextWindow?: string;
  readonly disabled?: boolean;
}

/**
 * Live connection state for an external Model Context Protocol (MCP) server.
 */
export type CDMCPConnectionStatus = "connected" | "connecting" | "disconnected" | "error";

/**
 * Model Context Protocol server entry managed from the MCP connections popover.
 */
export interface CDMCPServer {
  readonly id: string;
  readonly name: string;
  readonly description?: string;
  readonly status: CDMCPConnectionStatus;
  readonly enabled: boolean;
  readonly toolCount?: number;
  readonly errorMessage?: string;
}

/**
 * Token budget and live draft breakdown telemetry rendered in the token meter.
 */
export interface CDTokenUsage {
  readonly used: number;
  readonly limit: number;
  readonly promptDraftTokens?: number;
  readonly contextTokens?: number;
  readonly attachmentTokens?: number;
  readonly estimatedCost?: string;
}

/**
 * Submitted payload delivered to `onSubmit`.
 */
export interface CDPromptSubmitPayload {
  readonly value: string;
  readonly modelId?: string;
  readonly attachments: readonly CDPromptAttachment[];
  readonly connectedMcpIds: readonly string[];
}

/**
 * Quick suggestion chip displayed above the composer when desired.
 */
export interface CDPromptSuggestion {
  readonly id: string;
  readonly label: string;
  readonly prompt: string;
}

/**
 * Props for `CDPromptInput` (aliased as `PromptInput`, `CDAIChatPrompt`, `AIChatPrompt`).
 */
export interface CDPromptInputProps {
  readonly value?: string;
  readonly defaultValue?: string;
  readonly onChange?: (value: string) => void;
  readonly onSubmit?: (payload: CDPromptSubmitPayload) => void;
  readonly onStop?: () => void;
  readonly placeholder?: string;
  readonly disabled?: boolean;
  readonly isStreaming?: boolean;
  readonly submitOnEnter?: boolean;
  readonly allowEmptySubmit?: boolean;
  readonly maxLength?: number;
  readonly minRows?: number;
  readonly maxRows?: number;

  // Attachments
  readonly attachments?: readonly CDPromptAttachment[];
  readonly defaultAttachments?: readonly CDPromptAttachment[];
  readonly onAttachmentsChange?: (attachments: readonly CDPromptAttachment[]) => void;
  readonly onAddFiles?: (files: readonly File[]) => void;
  readonly onRemoveAttachment?: (id: string) => void;
  readonly accept?: string;
  readonly maxAttachments?: number;
  readonly showAttachments?: boolean;

  // Model selector dropdown
  readonly models?: readonly CDPromptModel[];
  readonly selectedModelId?: string;
  readonly defaultModelId?: string;
  readonly onModelChange?: (modelId: string, model: CDPromptModel) => void;

  // MCP server connections
  readonly mcpServers?: readonly CDMCPServer[];
  readonly onToggleMcpServer?: (serverId: string, enabled: boolean) => void;
  readonly onReconnectMcpServer?: (serverId: string) => void;

  // Token usage telemetry
  readonly tokenUsage?: CDTokenUsage;
  readonly estimateTokensFromText?: boolean;

  // Quick suggestions & header/footer slots
  readonly suggestions?: readonly CDPromptSuggestion[];
  readonly headerExtra?: ReactNode;
  readonly toolbarExtra?: ReactNode;

  readonly className?: string;
  readonly style?: CSSProperties;
  readonly ariaLabel?: string;
}

export type PromptInputProps = CDPromptInputProps;
export type PromptAttachment = CDPromptAttachment;
export type PromptModel = CDPromptModel;
export type MCPServer = CDMCPServer;
export type TokenUsage = CDTokenUsage;
export type PromptSubmitPayload = CDPromptSubmitPayload;
export type PromptSuggestion = CDPromptSuggestion;
