import {
  useState,
  forwardRef,
  type ReactElement,
  type KeyboardEvent,
} from "react";
import { cn } from "../../utils/cn";
import { CDSentimentIcon } from "./FeedbackIcons";
import type {
  CDFeedbackReactionOption,
  CDFeedbackReactionProps,
  CDFeedbackSentiment,
  CDRatingSize,
} from "./types";

const DEFAULT_SENTIMENT_OPTIONS: CDFeedbackReactionOption[] = [
  { value: "very-dissatisfied", label: "Terrible", tone: "danger" },
  { value: "dissatisfied", label: "Poor", tone: "warning" },
  { value: "neutral", label: "Okay", tone: "neutral" },
  { value: "satisfied", label: "Good", tone: "primary" },
  { value: "very-satisfied", label: "Great", tone: "success" },
];

const DEFAULT_BINARY_OPTIONS: CDFeedbackReactionOption[] = [
  { value: "helpful", label: "Helpful", tone: "success" },
  { value: "not-helpful", label: "Not Helpful", tone: "danger" },
];

function getReactionIconSize(size: CDRatingSize): number {
  switch (size) {
    case "sm":
      return 18;
    case "lg":
      return 28;
    case "md":
    default:
      return 22;
  }
}

export const CDFeedbackReaction = forwardRef<HTMLDivElement, CDFeedbackReactionProps>(
  (
    {
      value: controlledValue,
      defaultValue = null,
      mode = "sentiment",
      options,
      variant = "pill",
      size = "md",
      showLabels = true,
      label,
      helperText,
      error = false,
      readOnly = false,
      disabled = false,
      onChange,
      "aria-label": ariaLabel = "Feedback reaction",
      className,
      style,
    }: CDFeedbackReactionProps,
    ref,
  ): ReactElement => {
    const isControlled: boolean = controlledValue !== undefined;
    const [internalValue, setInternalValue] = useState<string | null>(defaultValue);

    const activeValue: string | null = isControlled
      ? controlledValue ?? null
      : internalValue;
    const isInteractive: boolean = !disabled && !readOnly;
    const iconPx: number = getReactionIconSize(size);

    const resolvedOptions: CDFeedbackReactionOption[] =
      options && options.length > 0
        ? options
        : mode === "binary"
          ? DEFAULT_BINARY_OPTIONS
          : DEFAULT_SENTIMENT_OPTIONS;

    const selectOption = (option: CDFeedbackReactionOption): void => {
      if (!isInteractive) return;
      if (!isControlled) {
        setInternalValue(option.value);
      }
      onChange?.(option.value, option);
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
      if (!isInteractive || resolvedOptions.length === 0) return;
      const currentIdx: number = resolvedOptions.findIndex(
        (opt: CDFeedbackReactionOption): boolean => opt.value === activeValue,
      );

      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        const nextIdx: number =
          currentIdx < 0 ? 0 : (currentIdx + 1) % resolvedOptions.length;
        selectOption(resolvedOptions[nextIdx]);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        const prevIdx: number =
          currentIdx <= 0 ? resolvedOptions.length - 1 : currentIdx - 1;
        selectOption(resolvedOptions[prevIdx]);
      }
    };

    return (
      <div
        ref={ref}
        className={cn(
          "cinder-reaction-wrapper",
          `cinder-reaction-${size}`,
          disabled && "is-disabled",
          readOnly && "is-readonly",
          error && "has-error",
          className,
        )}
        style={style}
      >
        {label && <div className="cinder-feedback-field-label">{label}</div>}

        <div
          role="radiogroup"
          aria-label={ariaLabel}
          aria-disabled={disabled || undefined}
          onKeyDown={handleKeyDown}
          className={cn("cinder-reaction-group", `variant-${variant}`)}
        >
          {resolvedOptions.map((option: CDFeedbackReactionOption): ReactElement => {
            const isSelected: boolean = activeValue === option.value;
            const tone: string = option.tone || "primary";

            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-label={option.label}
                disabled={disabled}
                onClick={(): void => selectOption(option)}
                className={cn(
                  "cinder-reaction-item",
                  `variant-${variant}`,
                  `tone-${tone}`,
                  isSelected && "is-selected",
                )}
                title={option.description || option.label}
              >
                <span className="cinder-reaction-icon">
                  {option.icon !== undefined ? (
                    option.icon
                  ) : (
                    <CDSentimentIcon
                      sentiment={option.value as CDFeedbackSentiment}
                      size={iconPx}
                      active={isSelected}
                    />
                  )}
                </span>
                {showLabels && (
                  <span className="cinder-reaction-label">{option.label}</span>
                )}
              </button>
            );
          })}
        </div>

        {helperText && (
          <p className={cn("cinder-feedback-helper", error && "is-error")}>
            {helperText}
          </p>
        )}
      </div>
    );
  },
);

CDFeedbackReaction.displayName = "CDFeedbackReaction";

export const FeedbackReaction = CDFeedbackReaction;
export const CDSentimentPicker = CDFeedbackReaction;
export const SentimentPicker = CDFeedbackReaction;

