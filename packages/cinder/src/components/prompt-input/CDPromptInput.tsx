import {
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type ClipboardEvent,
  type DragEvent,
  type KeyboardEvent,
  type ReactElement,
} from "react";
import { cn } from "../../utils/cn";
import { PromptAttachments } from "./PromptAttachments";
import { PromptPaperclipIcon, PromptSendIcon, PromptStopIcon } from "./PromptIcons";
import { PromptMCPPopover } from "./PromptMCPPopover";
import { PromptModelDropdown } from "./PromptModelDropdown";
import { PromptTokenMeter } from "./PromptTokenMeter";
import type {
  CDMCPServer,
  CDPromptAttachment,
  CDPromptInputProps,
  CDPromptModel,
  CDPromptSuggestion,
  CDTokenUsage,
} from "./types";

function filesToAttachments(files: readonly File[]): CDPromptAttachment[] {
  return files.map((file: File, index: number): CDPromptAttachment => {
    const isImage: boolean = file.type.startsWith("image/");
    const previewUrl: string | undefined =
      isImage && typeof URL !== "undefined" ? URL.createObjectURL(file) : undefined;
    return {
      id: `att-${Date.now()}-${index}-${Math.random().toString(36).slice(2, 7)}`,
      name: file.name || `pasted-file-${index + 1}`,
      size: file.size,
      type: file.type || "application/octet-stream",
      previewUrl,
      status: "ready",
    };
  });
}

/**
 * CDPromptInput
 *
 * Production AI chat prompt composer featuring file/image attachments with drag-and-drop,
 * portal-elevated model selection dropdown, MCP server connection manager, live token budget meter,
 * streaming stop control, and responsive mobile-first adaptation.
 */
export const CDPromptInput = forwardRef<HTMLDivElement, CDPromptInputProps>(
  (
    {
      value: controlledValue,
      defaultValue = "",
      onChange,
      onSubmit,
      onStop,
      placeholder = "Ask anything, attach context, or connect an MCP tool...",
      disabled = false,
      isStreaming = false,
      submitOnEnter = true,
      allowEmptySubmit = false,
      maxLength,
      minRows = 2,
      maxRows = 8,
      attachments: controlledAttachments,
      defaultAttachments = [],
      onAttachmentsChange,
      onAddFiles,
      onRemoveAttachment,
      accept,
      maxAttachments = 10,
      showAttachments = true,
      models = [],
      selectedModelId: controlledModelId,
      defaultModelId,
      onModelChange,
      mcpServers = [],
      onToggleMcpServer,
      onReconnectMcpServer,
      tokenUsage,
      estimateTokensFromText = true,
      suggestions = [],
      headerExtra,
      toolbarExtra,
      className,
      style,
      ariaLabel = "AI chat prompt input",
    }: CDPromptInputProps,
    ref,
  ): ReactElement => {
    const isValueControlled: boolean = controlledValue !== undefined;
    const isAttachmentsControlled: boolean = controlledAttachments !== undefined;
    const isModelControlled: boolean = controlledModelId !== undefined;

    const [internalValue, setInternalValue] = useState<string>(defaultValue);
    const [internalAttachments, setInternalAttachments] =
      useState<readonly CDPromptAttachment[]>(defaultAttachments);
    const [internalModelId, setInternalModelId] = useState<string | undefined>(
      defaultModelId ?? models[0]?.id,
    );
    const [isDragActive, setIsDragActive] = useState<boolean>(false);

    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const createdBlobUrlsRef = useRef<Set<string>>(new Set<string>());

    const currentValue: string =
      controlledValue !== undefined ? controlledValue : internalValue;
    const currentAttachments: readonly CDPromptAttachment[] =
      controlledAttachments !== undefined ? controlledAttachments : internalAttachments;
    const currentModelId: string | undefined = isModelControlled
      ? controlledModelId
      : internalModelId ?? models[0]?.id;

    useEffect((): (() => void) => {
      const urls: Set<string> = createdBlobUrlsRef.current;
      return (): void => {
        urls.forEach((url: string): void => URL.revokeObjectURL(url));
        urls.clear();
      };
    }, []);

    // Auto-resize textarea height cleanly between minRows and maxRows
    useEffect((): void => {
      const el: HTMLTextAreaElement | null = textareaRef.current;
      if (!el) {
        return;
      }
      el.style.height = "auto";
      const lineHeight = 22;
      const minHeight: number = minRows * lineHeight;
      const maxHeight: number = maxRows * lineHeight;
      const nextHeight: number = Math.min(maxHeight, Math.max(minHeight, el.scrollHeight));
      el.style.height = `${nextHeight}px`;
    }, [currentValue, minRows, maxRows]);

    const setValue = useCallback(
      (next: string): void => {
        if (!isValueControlled) {
          setInternalValue(next);
        }
        onChange?.(next);
      },
      [isValueControlled, onChange],
    );

    const appendFiles = useCallback(
      (incoming: readonly File[]): void => {
        if (disabled || incoming.length === 0) {
          return;
        }
        const remainingSlots: number = Math.max(0, maxAttachments - currentAttachments.length);
        const accepted: readonly File[] = incoming.slice(0, remainingSlots);
        if (accepted.length === 0) {
          return;
        }
        onAddFiles?.(accepted);
        const mapped: CDPromptAttachment[] = filesToAttachments(accepted);
        mapped.forEach((item: CDPromptAttachment): void => {
          if (item.previewUrl) {
            createdBlobUrlsRef.current.add(item.previewUrl);
          }
        });
        const nextList: readonly CDPromptAttachment[] = [...currentAttachments, ...mapped];
        if (!isAttachmentsControlled) {
          setInternalAttachments(nextList);
        }
        onAttachmentsChange?.(nextList);
      },
      [
        currentAttachments,
        disabled,
        isAttachmentsControlled,
        maxAttachments,
        onAddFiles,
        onAttachmentsChange,
      ],
    );

    const handleRemoveAttachment = (id: string): void => {
      const target: CDPromptAttachment | undefined = currentAttachments.find(
        (item: CDPromptAttachment): boolean => item.id === id,
      );
      if (target?.previewUrl && createdBlobUrlsRef.current.has(target.previewUrl)) {
        URL.revokeObjectURL(target.previewUrl);
        createdBlobUrlsRef.current.delete(target.previewUrl);
      }
      onRemoveAttachment?.(id);
      const nextList: readonly CDPromptAttachment[] = currentAttachments.filter(
        (item: CDPromptAttachment): boolean => item.id !== id,
      );
      if (!isAttachmentsControlled) {
        setInternalAttachments(nextList);
      }
      onAttachmentsChange?.(nextList);
    };

    const handleModelSelect = (model: CDPromptModel): void => {
      if (!isModelControlled) {
        setInternalModelId(model.id);
      }
      onModelChange?.(model.id, model);
    };

    const canSubmit: boolean =
      !disabled &&
      !isStreaming &&
      (allowEmptySubmit || currentValue.trim().length > 0 || currentAttachments.length > 0);

    const handleSubmit = (): void => {
      if (!canSubmit) {
        return;
      }
      const connectedMcpIds: readonly string[] = mcpServers
        .filter((srv: CDMCPServer): boolean => srv.enabled && srv.status === "connected")
        .map((srv: CDMCPServer): string => srv.id);

      onSubmit?.({
        value: currentValue.trim(),
        modelId: currentModelId,
        attachments: currentAttachments,
        connectedMcpIds,
      });

      if (!isValueControlled) {
        setInternalValue("");
      }
      if (!isAttachmentsControlled) {
        setInternalAttachments([]);
      }
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>): void => {
      if (!submitOnEnter) {
        return;
      }
      if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
        event.preventDefault();
        if (isStreaming) {
          onStop?.();
        } else {
          handleSubmit();
        }
      }
    };

    const handleFileInputChange = (event: ChangeEvent<HTMLInputElement>): void => {
      const fileList: FileList | null = event.target.files;
      if (fileList && fileList.length > 0) {
        appendFiles(Array.from(fileList));
      }
      event.target.value = "";
    };

    const handlePaste = (event: ClipboardEvent<HTMLTextAreaElement>): void => {
      const files: FileList | undefined = event.clipboardData?.files;
      if (files && files.length > 0) {
        appendFiles(Array.from(files));
      }
    };

    const handleDragOver = (event: DragEvent<HTMLDivElement>): void => {
      if (disabled || !showAttachments) {
        return;
      }
      event.preventDefault();
      if (!isDragActive) {
        setIsDragActive(true);
      }
    };

    const handleDragLeave = (event: DragEvent<HTMLDivElement>): void => {
      if (!event.currentTarget.contains(event.relatedTarget as Node)) {
        setIsDragActive(false);
      }
    };

    const handleDrop = (event: DragEvent<HTMLDivElement>): void => {
      event.preventDefault();
      setIsDragActive(false);
      if (disabled || !showAttachments) {
        return;
      }
      const files: FileList | undefined = event.dataTransfer?.files;
      if (files && files.length > 0) {
        appendFiles(Array.from(files));
      }
    };

    const computedTokenUsage: CDTokenUsage | undefined = useMemo((): CDTokenUsage | undefined => {
      if (!tokenUsage) {
        return undefined;
      }
      if (!estimateTokensFromText || typeof tokenUsage.promptDraftTokens === "number") {
        return tokenUsage;
      }
      const draftTokens: number = Math.ceil(currentValue.length / 4);
      const attachmentBonus: number =
        typeof tokenUsage.attachmentTokens === "number"
          ? 0
          : currentAttachments.length * 420;
      return {
        ...tokenUsage,
        used: tokenUsage.used + draftTokens + attachmentBonus,
        promptDraftTokens: draftTokens,
        attachmentTokens:
          typeof tokenUsage.attachmentTokens === "number"
            ? tokenUsage.attachmentTokens
            : attachmentBonus,
      };
    }, [currentAttachments.length, currentValue.length, estimateTokensFromText, tokenUsage]);

    return (
      <div
        ref={ref}
        className={cn("cinder-prompt-wrapper", className)}
        style={style}
      >
        {/* Optional Quick Prompt Suggestions */}
        {suggestions.length > 0 && currentValue.length === 0 && (
          <div className="cinder-prompt-suggestions" role="group" aria-label="Prompt suggestions">
            {suggestions.map((suggestion: CDPromptSuggestion) => (
              <button
                key={suggestion.id}
                type="button"
                disabled={disabled}
                className="cinder-prompt-suggestion-chip"
                onClick={(): void => {
                  setValue(suggestion.prompt);
                  textareaRef.current?.focus();
                }}
              >
                {suggestion.label}
              </button>
            ))}
          </div>
        )}

        {/* Composer Card */}
        <div
          className={cn(
            "cinder-prompt-root",
            disabled && "is-disabled",
            isStreaming && "is-streaming",
            isDragActive && "is-drag-active",
          )}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          {headerExtra && <div className="cinder-prompt-header-slot">{headerExtra}</div>}

          {/* Attachments Strip */}
          {showAttachments && (
            <PromptAttachments
              attachments={currentAttachments}
              disabled={disabled}
              onRemove={handleRemoveAttachment}
            />
          )}

          {/* Textarea */}
          <div className="cinder-prompt-input-area">
            <textarea
              ref={textareaRef}
              className="cinder-prompt-textarea"
              value={currentValue}
              onChange={(event: ChangeEvent<HTMLTextAreaElement>): void =>
                setValue(event.target.value)
              }
              onKeyDown={handleKeyDown}
              onPaste={handlePaste}
              placeholder={placeholder}
              disabled={disabled}
              maxLength={maxLength}
              rows={minRows}
              aria-label={ariaLabel}
            />
          </div>

          {/* Bottom Responsive Action & Telemetry Toolbar */}
          <div className="cinder-prompt-toolbar">
            <div className="cinder-prompt-toolbar-left">
              {showAttachments && (
                <>
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept={accept}
                    className="cinder-prompt-file-input"
                    onChange={handleFileInputChange}
                    tabIndex={-1}
                    aria-hidden="true"
                  />
                  <button
                    type="button"
                    disabled={disabled || currentAttachments.length >= maxAttachments}
                    className="cinder-prompt-pill-btn cinder-prompt-attach-btn"
                    onClick={(): void => fileInputRef.current?.click()}
                    title="Attach files or images"
                    aria-label="Attach files or images"
                  >
                    <PromptPaperclipIcon size={15} className="cinder-prompt-pill-icon" />
                    <span className="cinder-prompt-attach-label">Attach</span>
                  </button>
                </>
              )}

              <PromptModelDropdown
                models={models}
                selectedModelId={currentModelId}
                disabled={disabled}
                onSelectModel={handleModelSelect}
              />

              <PromptMCPPopover
                servers={mcpServers}
                disabled={disabled}
                onToggleServer={onToggleMcpServer}
                onReconnectServer={onReconnectMcpServer}
              />

              {toolbarExtra}
            </div>

            <div className="cinder-prompt-toolbar-right">
              <PromptTokenMeter tokenUsage={computedTokenUsage} />

              {isStreaming ? (
                <button
                  type="button"
                  className="cinder-prompt-submit-btn is-stop"
                  onClick={onStop}
                  aria-label="Stop generation"
                  title="Stop generation"
                >
                  <PromptStopIcon size={14} />
                  <span className="cinder-prompt-submit-label">Stop</span>
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!canSubmit}
                  className="cinder-prompt-submit-btn"
                  onClick={handleSubmit}
                  aria-label="Send prompt"
                  title="Send prompt (Enter)"
                >
                  <PromptSendIcon size={15} />
                  <span className="cinder-prompt-submit-label">Send</span>
                </button>
              )}
            </div>
          </div>

          {isDragActive && (
            <div className="cinder-prompt-dropzone-mask" aria-hidden="true">
              <span>Drop files to attach to prompt</span>
            </div>
          )}
        </div>
      </div>
    );
  },
);

CDPromptInput.displayName = "CDPromptInput";

export const PromptInput = CDPromptInput;
export const CDAIChatPrompt = CDPromptInput;
export const AIChatPrompt = CDPromptInput;
