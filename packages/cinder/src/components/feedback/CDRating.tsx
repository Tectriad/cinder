import {
  useState,
  forwardRef,
  type ReactElement,
  type ReactNode,
  type MouseEvent,
  type KeyboardEvent,
} from "react";
import { cn } from "../../utils/cn";
import {
  CDStarRatingIcon,
  CDHeartRatingIcon,
  CDFlameRatingIcon,
  CDBoltRatingIcon,
} from "./FeedbackIcons";
import type { CDRatingProps, CDRatingSize, CDRatingVariant } from "./types";

function getIconSize(size: CDRatingSize): number {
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

function renderVariantIcon(
  variant: CDRatingVariant,
  size: number,
  filled: boolean,
): ReactElement {
  switch (variant) {
    case "heart":
      return <CDHeartRatingIcon size={size} filled={filled} />;
    case "flame":
      return <CDFlameRatingIcon size={size} filled={filled} />;
    case "bolt":
      return <CDBoltRatingIcon size={size} filled={filled} />;
    case "star":
    default:
      return <CDStarRatingIcon size={size} filled={filled} />;
  }
}

export const CDRating = forwardRef<HTMLDivElement, CDRatingProps>(
  (
    {
      value: controlledValue,
      defaultValue = 0,
      count = 5,
      allowHalf = false,
      allowClear = true,
      variant = "star",
      size = "md",
      labels,
      showValue = false,
      character,
      minNumber = 1,
      label,
      helperText,
      error = false,
      readOnly = false,
      disabled = false,
      onChange,
      onHoverChange,
      "aria-label": ariaLabel = "Rating",
      className,
      style,
    }: CDRatingProps,
    ref,
  ): ReactElement => {
    const isControlled: boolean = controlledValue !== undefined;
    const [internalValue, setInternalValue] = useState<number>(defaultValue);
    const [hoverValue, setHoverValue] = useState<number | null>(null);

    const activeValue: number = isControlled ? Number(controlledValue) : internalValue;
    const displayValue: number = hoverValue !== null ? hoverValue : activeValue;
    const isInteractive: boolean = !disabled && !readOnly;
    const iconPx: number = getIconSize(size);
    const step: number = allowHalf && variant !== "numeric" ? 0.5 : 1;

    const commitValue = (nextValue: number): void => {
      if (!isInteractive) return;
      const finalValue: number =
        allowClear && nextValue === activeValue ? 0 : nextValue;
      if (!isControlled) {
        setInternalValue(finalValue);
      }
      onChange?.(finalValue);
    };

    const handleHover = (nextHover: number | null): void => {
      if (!isInteractive) return;
      setHoverValue(nextHover);
      onHoverChange?.(nextHover);
    };

    const getNumericValueForIndex = (index: number): number => {
      return variant === "numeric" ? minNumber + index : index + 1;
    };

    const handleMouseMove = (
      event: MouseEvent<HTMLButtonElement>,
      index: number,
    ): void => {
      if (!isInteractive) return;
      if (allowHalf && variant !== "numeric") {
        const rect: DOMRect = event.currentTarget.getBoundingClientRect();
        const isFirstHalf: boolean = event.clientX - rect.left < rect.width / 2;
        handleHover(isFirstHalf ? index + 0.5 : index + 1);
      } else {
        handleHover(getNumericValueForIndex(index));
      }
    };

    const handleClick = (
      event: MouseEvent<HTMLButtonElement>,
      index: number,
    ): void => {
      if (!isInteractive) return;
      if (allowHalf && variant !== "numeric") {
        const rect: DOMRect = event.currentTarget.getBoundingClientRect();
        const isFirstHalf: boolean = event.clientX - rect.left < rect.width / 2;
        commitValue(isFirstHalf ? index + 0.5 : index + 1);
      } else {
        commitValue(getNumericValueForIndex(index));
      }
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
      if (!isInteractive) return;
      const maxVal: number = variant === "numeric" ? minNumber + count - 1 : count;
      const minVal: number = variant === "numeric" ? minNumber : 0;

      if (event.key === "ArrowRight" || event.key === "ArrowUp") {
        event.preventDefault();
        const base: number =
          variant === "numeric" && activeValue < minVal ? minVal - 1 : activeValue;
        const next: number = Math.min(maxVal, base + step);
        commitValue(next);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
        event.preventDefault();
        const next: number = Math.max(minVal, activeValue - step);
        commitValue(next);
      } else if (event.key === "Home") {
        event.preventDefault();
        commitValue(minVal);
      } else if (event.key === "End") {
        event.preventDefault();
        commitValue(maxVal);
      }
    };

    const resolvedLabelIndex: number =
      variant === "numeric"
        ? Math.round(displayValue - minNumber)
        : Math.ceil(displayValue) - 1;

    const activeTextLabel: string | undefined =
      labels &&
      resolvedLabelIndex >= 0 &&
      resolvedLabelIndex < labels.length &&
      (variant === "numeric" ? hoverValue !== null || activeValue >= minNumber : displayValue > 0)
        ? labels[resolvedLabelIndex]
        : undefined;

    const maxScore: number = variant === "numeric" ? minNumber + count - 1 : count;

    return (
      <div
        ref={ref}
        className={cn(
          "cinder-rating-wrapper",
          `cinder-rating-${size}`,
          disabled && "is-disabled",
          readOnly && "is-readonly",
          error && "has-error",
          className,
        )}
        style={style}
      >
        {label && <div className="cinder-feedback-field-label">{label}</div>}

        <div className="cinder-rating-row">
          <div
            role="radiogroup"
            aria-label={ariaLabel}
            aria-readonly={readOnly || undefined}
            aria-disabled={disabled || undefined}
            tabIndex={isInteractive ? 0 : undefined}
            onKeyDown={handleKeyDown}
            onMouseLeave={(): void => handleHover(null)}
            className={cn(
              "cinder-rating-group",
              variant === "numeric" && "is-numeric",
            )}
          >
            {Array.from({ length: count }, (_: unknown, idx: number): ReactElement => {
              const itemValue: number = getNumericValueForIndex(idx);

              if (variant === "numeric") {
                const isSelected: boolean =
                  hoverValue !== null
                    ? hoverValue === itemValue
                    : activeValue === itemValue;
                const isInRange: boolean =
                  hoverValue !== null
                    ? itemValue <= hoverValue && hoverValue >= minNumber
                    : itemValue <= activeValue && activeValue >= minNumber;

                return (
                  <button
                    key={idx}
                    type="button"
                    role="radio"
                    aria-checked={activeValue === itemValue}
                    aria-label={`${itemValue} of ${maxScore}`}
                    disabled={disabled}
                    tabIndex={-1}
                    onMouseEnter={(): void => handleHover(itemValue)}
                    onClick={(e: MouseEvent<HTMLButtonElement>): void =>
                      handleClick(e, idx)
                    }
                    className={cn(
                      "cinder-rating-numeric-item",
                      isInRange && "is-in-range",
                      isSelected && "is-selected",
                    )}
                  >
                    {itemValue}
                  </button>
                );
              }

              const isFull: boolean = displayValue >= idx + 1;
              const isHalf: boolean =
                allowHalf && !isFull && displayValue >= idx + 0.5;

              const renderChar = (filled: boolean): ReactNode => {
                if (typeof character === "function") {
                  return character(idx, filled);
                }
                if (character !== undefined) {
                  return character;
                }
                return renderVariantIcon(variant, iconPx, filled);
              };

              return (
                <button
                  key={idx}
                  type="button"
                  role="radio"
                  aria-checked={
                    activeValue >= idx + 0.5 && activeValue <= idx + 1
                  }
                  aria-label={
                    labels?.[idx]
                      ? `${idx + 1} ${variant}s - ${labels[idx]}`
                      : `${idx + 1} of ${count}`
                  }
                  disabled={disabled}
                  tabIndex={-1}
                  onMouseMove={(e: MouseEvent<HTMLButtonElement>): void =>
                    handleMouseMove(e, idx)
                  }
                  onClick={(e: MouseEvent<HTMLButtonElement>): void =>
                    handleClick(e, idx)
                  }
                  className={cn(
                    "cinder-rating-item",
                    `variant-${variant}`,
                    isFull && "is-full",
                    isHalf && "is-half",
                  )}
                >
                  <span className="cinder-rating-icon-base">
                    {renderChar(false)}
                  </span>
                  {(isFull || isHalf) && (
                    <span
                      className={cn(
                        "cinder-rating-icon-active",
                        isHalf && "is-half-clip",
                      )}
                    >
                      {renderChar(true)}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {(activeTextLabel || showValue) && (
            <div className="cinder-rating-meta">
              {activeTextLabel && (
                <span className="cinder-rating-label-pill">
                  {activeTextLabel}
                </span>
              )}
              {showValue && (
                <span className="cinder-rating-value-text">
                  {variant === "numeric" && activeValue < minNumber
                    ? `- / ${maxScore}`
                    : `${displayValue} / ${maxScore}`}
                </span>
              )}
            </div>
          )}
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

CDRating.displayName = "CDRating";

export const Rating = CDRating;

