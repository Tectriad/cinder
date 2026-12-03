import type { ReactElement } from "react";
import { PromptCloseIcon, PromptFileIcon } from "./PromptIcons";
import type { CDPromptAttachment } from "./types";

interface PromptAttachmentsProps {
  readonly attachments: readonly CDPromptAttachment[];
  readonly disabled: boolean;
  readonly onRemove?: (id: string) => void;
}

function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return "0 B";
  }
  if (bytes < 1024) {
    return `${bytes} B`;
  }
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function getFileTypeBadge(attachment: CDPromptAttachment): string {
  const parts: string[] = attachment.name.split(".");
  if (parts.length > 1) {
    return parts[parts.length - 1].toUpperCase().slice(0, 6);
  }
  const mimeSub: string | undefined = attachment.type.split("/")[1];
  return mimeSub ? mimeSub.toUpperCase().slice(0, 6) : "FILE";
}

export function PromptAttachments({
  attachments,
  disabled,
  onRemove,
}: PromptAttachmentsProps): ReactElement | null {
  if (attachments.length === 0) {
    return null;
  }

  return (
    <div className="cinder-prompt-attachments" role="list" aria-label="Attached files">
      {attachments.map((item: CDPromptAttachment) => {
        const isImage: boolean = Boolean(item.previewUrl && item.type.startsWith("image/"));
        const isError: boolean = item.status === "error";
        const isUploading: boolean = item.status === "uploading";
        const metaText: string = isError
          ? item.errorMessage || "Upload failed"
          : isUploading
            ? `Uploading ${item.progress ?? 0}%`
            : `${getFileTypeBadge(item)} · ${formatFileSize(item.size)}`;

        return (
          <div
            key={item.id}
            role="listitem"
            className={`cinder-prompt-attachment-card ${isError ? "is-error" : ""}`}
          >
            <div className="cinder-prompt-attachment-thumb">
              {isImage ? (
                <img
                  src={item.previewUrl}
                  alt={item.name}
                  className="cinder-prompt-attachment-img"
                />
              ) : (
                <PromptFileIcon size={15} className="cinder-prompt-attachment-icon" />
              )}
            </div>

            <div className="cinder-prompt-attachment-body">
              <div className="cinder-prompt-attachment-row1">
                <span className="cinder-prompt-attachment-name" title={item.name}>
                  {item.name}
                </span>
                {onRemove && !disabled && (
                  <button
                    type="button"
                    className="cinder-prompt-attachment-remove"
                    onClick={(): void => onRemove(item.id)}
                    aria-label={`Remove ${item.name}`}
                    title={`Remove ${item.name}`}
                  >
                    <PromptCloseIcon size={12} />
                  </button>
                )}
              </div>
              <div className="cinder-prompt-attachment-row2">
                <span className="cinder-prompt-attachment-meta">{metaText}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
