import {
  useState,
  useRef,
  useEffect,
  useLayoutEffect,
  useCallback,
  cloneElement,
  isValidElement,
  type ReactElement,
  type MouseEvent,
  type FocusEvent,
  type CSSProperties,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "../../utils/cn";
import type { CDPopoverProps, CDPopoverPlacement, CDPopoverTrigger } from "./types";

interface PopoverCoords {
  top: number;
  left: number;
  arrowOffset: number;
  effectivePlacement: CDPopoverPlacement;
  ready: boolean;
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * CDPopover
 *
 * Floating card containing rich interactive content, controls, or metadata,
 * anchored to a trigger and rendered into a portal with viewport collision clamping.
 */
export function CDPopover({
  title,
  content,
  placement = "top",
  trigger = "click",
  arrow = true,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  children,
  className,
  style,
}: CDPopoverProps): ReactElement {
  const isControlled: boolean = controlledOpen !== undefined;
  const [internalOpen, setInternalOpen] = useState<boolean>(defaultOpen);
  const isOpen: boolean = isControlled ? Boolean(controlledOpen) : internalOpen;

  const [coords, setCoords] = useState<PopoverCoords>({
    top: 0,
    left: 0,
    arrowOffset: 0,
    effectivePlacement: placement,
    ready: false,
  });

  const triggerRef = useRef<HTMLElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  const setOpen = (nextOpen: boolean): void => {
    if (!isControlled) {
      setInternalOpen(nextOpen);
    }
    onOpenChange?.(nextOpen);
  };

    const calculatePosition = useCallback((): void => {
      if (!triggerRef.current || typeof window === "undefined") return;

      const triggerRect: DOMRect = triggerRef.current.getBoundingClientRect();
      const popEl: HTMLDivElement | null = popoverRef.current;
      const popWidth: number = popEl ? popEl.offsetWidth : 280;
      const popHeight: number = popEl ? popEl.offsetHeight : 160;

      const scrollX: number = window.scrollX || window.pageXOffset;
      const scrollY: number = window.scrollY || window.pageYOffset;
      const vw: number = document.documentElement.clientWidth || window.innerWidth;
      const vh: number = document.documentElement.clientHeight || window.innerHeight;
      const margin = 12;
      const gap = 10;

      let effectivePlacement: CDPopoverPlacement = placement;

        const spaceTop: number = triggerRect.top - margin;
        const spaceBottom: number = vh - triggerRect.bottom - margin;
        const spaceLeft: number = triggerRect.left - margin;
        const spaceRight: number = vw - triggerRect.right - margin;

        if (placement === "top" && spaceTop < popHeight + gap && spaceBottom > spaceTop) {
          effectivePlacement = "bottom";
        } else if (
          placement === "bottom" &&
          spaceBottom < popHeight + gap &&
          spaceTop > spaceBottom
        ) {
          effectivePlacement = "top";
        } else if (
          placement === "left" &&
          spaceLeft < popWidth + gap &&
          spaceRight > spaceLeft
        ) {
          effectivePlacement = "right";
        } else if (
          placement === "right" &&
          spaceRight < popWidth + gap &&
          spaceLeft > spaceRight
        ) {
          effectivePlacement = "left";
        }

        let top = 0;
        let left = 0;
        let arrowOffset = 0;

            const triggerCenterX: number = triggerRect.left + triggerRect.width / 2;
            const triggerCenterY: number = triggerRect.top + triggerRect.height / 2;

            if (effectivePlacement === "top" || effectivePlacement === "bottom") {
              const idealLeft: number = triggerCenterX - popWidth / 2;
              const clampedLeft: number = Math.max(
                margin,
                Math.min(idealLeft, vw - popWidth - margin),
              );
              left = clampedLeft + scrollX;

              const rawArrowX: number = triggerCenterX - clampedLeft;
              arrowOffset = Math.max(16, Math.min(rawArrowX, popWidth - 16));

              if (effectivePlacement === "bottom") {
                const idealTop: number = triggerRect.bottom + gap;
                const clampedTop: number = Math.min(idealTop, Math.max(margin, vh - popHeight - margin));
                top = clampedTop + scrollY;
              } else {
                const idealTop: number = triggerRect.top - popHeight - gap;
                const clampedTop: number = Math.max(margin, idealTop);
                top = clampedTop + scrollY;
              }
            } else {
              const idealTop: number = triggerCenterY - popHeight / 2;
              const clampedTop: number = Math.max(
                margin,
                Math.min(idealTop, vh - popHeight - margin),
              );
              top = clampedTop + scrollY;

              const rawArrowY: number = triggerCenterY - clampedTop;
              arrowOffset = Math.max(16, Math.min(rawArrowY, popHeight - 16));

              if (effectivePlacement === "right") {
                const idealLeft: number = triggerRect.right + gap;
                const clampedLeft: number = Math.min(idealLeft, Math.max(margin, vw - popWidth - margin));
                left = clampedLeft + scrollX;
              } else {
                const idealLeft: number = triggerRect.left - popWidth - gap;
                const clampedLeft: number = Math.max(margin, idealLeft);
                left = clampedLeft + scrollX;
              }
            }

        setCoords({
          top,
          left,
          arrowOffset,
          effectivePlacement,
          ready: true,
        });
      }, [placement]);

        useIsomorphicLayoutEffect(() => {
          if (!isOpen) {
            setCoords((prev: PopoverCoords) => ({ ...prev, ready: false }));
            return;
          }

          calculatePosition();

          const handleReposition = (): void => calculatePosition();
          window.addEventListener("resize", handleReposition);
          window.addEventListener("scroll", handleReposition, true);

          let observer: ResizeObserver | undefined;
          if (typeof ResizeObserver !== "undefined" && popoverRef.current) {
            observer = new ResizeObserver((): void => {
              calculatePosition();
            });
            observer.observe(popoverRef.current);
          }

        return () => {
          window.removeEventListener("resize", handleReposition);
          window.removeEventListener("scroll", handleReposition, true);
          observer?.disconnect();
        };
      }, [isOpen, calculatePosition]);

    // Click outside to dismiss
    useEffect(() => {
      if (!isOpen) return;

      const handleClickOutside = (e: globalThis.MouseEvent | TouchEvent): void => {
        const target = e.target as Node;
        if (
          triggerRef.current &&
          !triggerRef.current.contains(target) &&
          popoverRef.current &&
          !popoverRef.current.contains(target)
        ) {
          setOpen(false);
        }
      };

      document.addEventListener("mousedown", handleClickOutside, true);
      document.addEventListener("touchstart", handleClickOutside, true);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside, true);
        document.removeEventListener("touchstart", handleClickOutside, true);
      };
    }, [isOpen]);

    // Escape key listener
    useEffect(() => {
      if (!isOpen) return;

      const handleKeyDown = (e: globalThis.KeyboardEvent): void => {
        if (e.key === "Escape") {
          setOpen(false);
        }
      };

      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isOpen]);

    const triggerList: CDPopoverTrigger[] = Array.isArray(trigger) ? trigger : [trigger];
    const isClick = triggerList.includes("click");
    const isHover = triggerList.includes("hover");
    const isFocus = triggerList.includes("focus");

    const handleClick = (e: MouseEvent): void => {
      if (isClick) {
        e.stopPropagation();
        setOpen(!isOpen);
      }
    };

    const handleMouseEnter = (): void => {
      if (isHover) setOpen(true);
    };

    const handleMouseLeave = (): void => {
      if (isHover) setOpen(false);
    };

    const handleFocus = (_e: FocusEvent): void => {
      if (isFocus) setOpen(true);
    };

    const handleBlur = (_e: FocusEvent): void => {
      if (isFocus) setOpen(false);
    };

    // Clone child trigger to attach ref and interaction listeners
    let triggerElement: ReactElement = children;
    if (isValidElement(children)) {
          triggerElement = cloneElement(
            children as ReactElement<{
              ref?: unknown;
              onClick?: unknown;
              onMouseEnter?: unknown;
              onMouseLeave?: unknown;
              onFocus?: unknown;
              onBlur?: unknown;
            }>,
            {
              ref: triggerRef,
              onClick: (e: MouseEvent) => {
                (children.props as { onClick?: (e: MouseEvent) => void })?.onClick?.(e);
                handleClick(e);
              },
              onMouseEnter: (e: MouseEvent) => {
                (children.props as { onMouseEnter?: (e: MouseEvent) => void })?.onMouseEnter?.(e);
                handleMouseEnter();
              },
              onMouseLeave: (e: MouseEvent) => {
                (children.props as { onMouseLeave?: (e: MouseEvent) => void })?.onMouseLeave?.(e);
                handleMouseLeave();
              },
              onFocus: (e: FocusEvent) => {
                (children.props as { onFocus?: (e: FocusEvent) => void })?.onFocus?.(e);
                handleFocus(e);
              },
              onBlur: (e: FocusEvent) => {
                (children.props as { onBlur?: (e: FocusEvent) => void })?.onBlur?.(e);
                handleBlur(e);
              },
            },
    );
}

  const isVertical: boolean =
  coords.effectivePlacement === "top" || coords.effectivePlacement === "bottom";

  const popoverStyle: CSSProperties & Record<string, string | number> = {
    ...style,
    top: `${coords.top}px`,
      left: `${coords.left}px`,
        visibility: coords.ready ? "visible" : "hidden",
    ...(isVertical
  ? { "--cinder-popover-arrow-x": `${coords.arrowOffset}px` }
  : { "--cinder-popover-arrow-y": `${coords.arrowOffset}px` }),
  };

const renderPopover = (): ReactElement | null => {
  if (!isOpen || typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div
      ref={popoverRef}
      role="dialog"
      className={cn(
        "cinder-popover",
        `cinder-popover-placement-${coords.effectivePlacement}`,
        className,
      )}
      style={popoverStyle}
    >
      <div className="cinder-popover-inner">
        {title && <div className="cinder-popover-title">{title}</div>}
        <div className="cinder-popover-content">{content}</div>
      </div>
      {arrow && <span className="cinder-popover-arrow" />}
    </div>,
    document.body,
  );
};

return (
  <>
    {triggerElement}
    {renderPopover()}
  </>
);
}

CDPopover.displayName = "CDPopover";

// Backward-compatible alias
export const Popover = CDPopover;
