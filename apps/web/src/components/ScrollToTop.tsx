import { useLayoutEffect, type ReactElement } from "react";
import { useLocation } from "react-router-dom";

/**
 * ScrollToTop handles route scroll resets and smooth hash anchor scrolling,
 * retrying briefly when lazy-loaded landing sections are hydrating.
 */
export function ScrollToTop(): ReactElement | null {
  const { pathname, hash } = useLocation();

  useLayoutEffect((): (() => void) => {
    if (hash) {
      const targetId: string = hash.replace("#", "");
      let attempts: number = 0;
      let timerId: number | undefined;

      const tryScroll = (): void => {
        const element: HTMLElement | null = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
        attempts += 1;
        if (attempts < 12) {
          timerId = window.setTimeout(tryScroll, 60);
        }
      };

      tryScroll();
      return (): void => {
        if (timerId !== undefined) {
          window.clearTimeout(timerId);
        }
      };
    }

    const resetScroll = (): void => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      const mainContent: HTMLElement | null = document.querySelector(".cinder-main-content");
      if (mainContent) {
        mainContent.scrollTop = 0;
      }
    };

    resetScroll();
    const frameId: number = requestAnimationFrame(resetScroll);
    return (): void => cancelAnimationFrame(frameId);
  }, [pathname, hash]);

  return null;
}
