import { useCallback, useRef, useState, type ChangeEvent, type ReactElement } from "react";
import { createPortal } from "react-dom";
import {
  PromptCheckIcon,
  PromptChevronIcon,
  PromptSearchIcon,
  PromptSparkIcon,
} from "./PromptIcons";
import type { CDPromptModel } from "./types";
import { usePortalPosition } from "./usePortalPosition";

interface PromptModelDropdownProps {
  readonly models: readonly CDPromptModel[];
  readonly selectedModelId?: string;
  readonly disabled: boolean;
  readonly onSelectModel: (model: CDPromptModel) => void;
}

export function PromptModelDropdown({
  models,
  selectedModelId,
  disabled,
  onSelectModel,
}: PromptModelDropdownProps): ReactElement | null {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const handleClose = useCallback((): void => {
    setIsOpen(false);
    setSearchQuery("");
  }, []);

  const coords = usePortalPosition({
    isOpen,
    triggerRef,
    panelRef,
    preferredWidth: 320,
    estimatedHeight: 290,
    preferredPlacement: "top",
    align: "left",
    onClose: handleClose,
  });

  if (models.length === 0) {
    return null;
  }

  const activeModel: CDPromptModel =
    models.find((model: CDPromptModel): boolean => model.id === selectedModelId) || models[0];

  const normalizedQuery: string = searchQuery.trim().toLowerCase();
  const filteredModels: readonly CDPromptModel[] = models.filter((model: CDPromptModel): boolean => {
    if (!normalizedQuery) {
      return true;
    }
    return (
      model.name.toLowerCase().includes(normalizedQuery) ||
      Boolean(model.provider?.toLowerCase().includes(normalizedQuery)) ||
      Boolean(model.description?.toLowerCase().includes(normalizedQuery)) ||
      Boolean(model.badge?.toLowerCase().includes(normalizedQuery))
    );
  });

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className={`cinder-prompt-pill-btn cinder-prompt-model-trigger ${isOpen ? "is-open" : ""}`}
        onClick={(): void => setIsOpen((prev: boolean): boolean => !prev)}
        title={`Selected model: ${activeModel.name}`}
      >
        <PromptSparkIcon size={14} className="cinder-prompt-pill-icon" />
        <span className="cinder-prompt-model-label">{activeModel.name}</span>
        <PromptChevronIcon
          size={13}
          className={`cinder-prompt-chevron ${isOpen ? "is-rotated" : ""}`}
        />
      </button>

      {isOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={panelRef}
            className={`cinder-prompt-popover cinder-prompt-model-popover placement-${coords.placement}`}
            role="dialog"
            aria-label="Select AI model"
            style={{
              top: `${coords.top}px`,
              left: `${coords.left}px`,
              width: `${coords.width}px`,
            }}
          >
            <div className="cinder-prompt-popover-header">
              <span className="cinder-prompt-popover-title">Select Model</span>
              <span className="cinder-prompt-popover-meta">{models.length} available</span>
            </div>

            {models.length > 4 && (
              <div className="cinder-prompt-popover-search">
                <PromptSearchIcon size={13} className="cinder-prompt-popover-search-icon" />
                <input
                  type="text"
                  className="cinder-prompt-popover-search-input"
                  placeholder="Filter models..."
                  value={searchQuery}
                  onChange={(event: ChangeEvent<HTMLInputElement>): void =>
                    setSearchQuery(event.target.value)
                  }
                />
              </div>
            )}

            <div className="cinder-prompt-popover-list" role="listbox" aria-label="Models">
              {filteredModels.length === 0 ? (
                <div className="cinder-prompt-popover-empty">No models match "{searchQuery}"</div>
              ) : (
                filteredModels.map((model: CDPromptModel) => {
                  const isSelected: boolean = model.id === activeModel.id;
                  const subtitle: string = [model.provider, model.contextWindow, model.description]
                    .filter((part: string | undefined): part is string => Boolean(part))
                    .join(" · ");

                  return (
                    <button
                      key={model.id}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      disabled={model.disabled}
                      className={`cinder-prompt-option ${isSelected ? "is-selected" : ""}`}
                      onClick={(): void => {
                        onSelectModel(model);
                        handleClose();
                      }}
                    >
                      <div className="cinder-prompt-option-row1">
                        <span className="cinder-prompt-option-name">{model.name}</span>
                        {model.badge && (
                          <span className="cinder-prompt-option-badge">{model.badge}</span>
                        )}
                      </div>
                      <div className="cinder-prompt-option-row2">
                        <span className="cinder-prompt-option-desc">
                          {subtitle || "Ready for inference"}
                        </span>
                        {isSelected && (
                          <PromptCheckIcon size={14} className="cinder-prompt-option-check" />
                        )}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
