import { useCallback, useEffect, useState, type RefObject } from "react";

export type PortalPlacement = "top" | "bottom";

export interface PortalCoordinates {
  readonly top: number;
  readonly left: number;
  readonly width: number;
  readonly placement: PortalPlacement;
}

interface UsePortalPositionOptions {
  readonly isOpen: boolean;
  readonly triggerRef: RefObject<HTMLElement | null>;
  readonly panelRef: RefObject<HTMLElement | null>;
  readonly preferredWidth: number;
  readonly estimatedHeight: number;
  readonly preferredPlacement?: PortalPlacement;
  readonly align?: "left" | "right";
  readonly onClose: () => void;
}

/**
 * Computes auto-flipping fixed viewport coordinates for body-portaled overlays,
 * clamping horizontally inside narrow mobile viewports and handling Escape/outside click.
 */
export function usePortalPosition({
  isOpen,
  triggerRef,
  panelRef,
  preferredWidth,
  estimatedHeight,
  preferredPlacement = "top",
  align = "left",
  onClose,
}: UsePortalPositionOptions): PortalCoordinates {
  const [coords, setCoords] = useState<PortalCoordinates>({
    top: 0,
    left: 12,
    width: preferredWidth,
    placement: preferredPlacement,
  });

  const updatePosition = useCallback((): void => {
    if (typeof window === "undefined" || !triggerRef.current) {
      return;
    }
    const rect: DOMRect = triggerRef.current.getBoundingClientRect();
    const vw: number = document.documentElement.clientWidth || window.innerWidth;
    const vh: number = document.documentElement.clientHeight || window.innerHeight;
    const margin = 12;
    const gap = 8;

    const width: number = Math.min(preferredWidth, Math.max(240, vw - margin * 2));
    const measuredHeight: number = panelRef.current?.offsetHeight || estimatedHeight;
    const spaceAbove: number = rect.top - margin;
    const spaceBelow: number = vh - rect.bottom - margin;

    let placement: PortalPlacement = preferredPlacement;
    if (preferredPlacement === "top" && spaceAbove < measuredHeight + gap && spaceBelow > spaceAbove) {
      placement = "bottom";
    } else if (
      preferredPlacement === "bottom" &&
      spaceBelow < measuredHeight + gap &&
      spaceAbove > spaceBelow
    ) {
      placement = "top";
    }

    const top: number =
      placement === "top"
        ? Math.max(margin, rect.top - measuredHeight - gap)
        : Math.min(vh - measuredHeight - margin, rect.bottom + gap);

    const idealLeft: number = align === "right" ? rect.right - width : rect.left;
    const left: number = Math.max(margin, Math.min(idealLeft, vw - width - margin));

    setCoords({ top, left, width, placement });
  }, [align, estimatedHeight, panelRef, preferredPlacement, preferredWidth, triggerRef]);

  useEffect((): (() => void) | void => {
    if (!isOpen || typeof window === "undefined") {
      return;
    }

    updatePosition();
    const rafId: number = window.requestAnimationFrame(updatePosition);

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const handlePointerDown = (event: MouseEvent | TouchEvent): void => {
      const target: Node = event.target as Node;
      if (
        panelRef.current &&
        !panelRef.current.contains(target) &&
        triggerRef.current &&
        !triggerRef.current.contains(target)
      ) {
        onClose();
      }
    };

    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown, true);
    document.addEventListener("touchstart", handlePointerDown, true);

    return (): void => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown, true);
      document.removeEventListener("touchstart", handlePointerDown, true);
    };
  }, [isOpen, onClose, panelRef, triggerRef, updatePosition]);

  return coords;
}
