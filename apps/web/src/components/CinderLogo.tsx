import { useEffect, useRef, useState, type CSSProperties, type ReactElement } from "react";
import type { AnimationItem } from "lottie-web";
import { useCinderTheme } from "@cinder-ui/core";

export interface CinderLogoProps {
  /** Size in pixels (width and height). Defaults to 36. */
  size?: number;
  /** Optional custom CSS class */
  className?: string;
  /** Optional inline styles */
  style?: CSSProperties;
  /** Whether the Lottie loop animation is active. Defaults to true. */
  animate?: boolean;
  /** Custom SVG viewBox string (default crops tightly around the centered emblem: "514 66 820 820") */
  viewBox?: string;
  /** Override theme palette (defaults to current theme resolvedMode: "dark" | "light") */
  theme?: "dark" | "light";
}

const DEFAULT_VIEWBOX: string = "514 66 820 820";

type ColorTuple = [number, number, number, number];

interface StrokeShapeItem {
  ty?: string;
  c?: {
    k?: number[];
  };
}

interface LayerShapeGroup {
  it?: StrokeShapeItem[];
}

interface AnimationSubLayer {
  shapes?: LayerShapeGroup[];
}

interface AnimationAssetItem {
  id?: string | number;
  layers?: AnimationSubLayer[];
}

interface AnimationDataStructure {
  assets?: AnimationAssetItem[];
  [key: string]: unknown;
}

const DARK_PALETTE: ColorTuple[] = [
  [0.98, 0.99, 1.0, 1.0],
  [0.2314, 0.5098, 0.9647, 1.0],
  [0.52, 0.704, 1.0, 1.0],
  [0.22, 0.74, 0.97, 1.0],
  [0.376, 0.647, 0.98, 1.0],
  [0.749, 0.859, 1.0, 1.0],
];

const LIGHT_PALETTE: ColorTuple[] = [
  [0.05, 0.09, 0.16, 1.0],
  [0.145, 0.388, 0.922, 1.0],
  [0.2314, 0.5098, 0.9647, 1.0],
  [0.114, 0.306, 0.847, 1.0],
  [0.2, 0.255, 0.333, 1.0],
  [0.118, 0.161, 0.231, 1.0],
];

const CACHED_LOGO_DATA: Partial<Record<"dark" | "light", AnimationDataStructure>> = {};

function getThemedAnimationData(
  baseData: AnimationDataStructure,
  mode: "dark" | "light"
): AnimationDataStructure {
  const existing: AnimationDataStructure | undefined = CACHED_LOGO_DATA[mode];
  if (existing) return existing;

  const themed: AnimationDataStructure = JSON.parse(JSON.stringify(baseData));
  const asset: AnimationAssetItem | undefined = themed.assets?.[0];
  if (asset?.layers) {
    const palette: ColorTuple[] = mode === "dark" ? DARK_PALETTE : LIGHT_PALETTE;
    for (let group: number = 0; group < 6; group++) {
      const color: ColorTuple = palette[group];
      for (let i: number = 0; i < 11; i++) {
        const layer: AnimationSubLayer | undefined = asset.layers[group * 11 + i];
        if (layer && Array.isArray(layer.shapes)) {
          layer.shapes.forEach((sh: LayerShapeGroup) => {
            (sh.it || []).forEach((it: StrokeShapeItem) => {
              if (it.ty === "st" && it.c) {
                it.c.k = [...color];
              }
            });
          });
        }
      }
    }
  }

  CACHED_LOGO_DATA[mode] = themed;
  return themed;
}

export function CinderLogo({
  size = 36,
  className,
  style,
  animate = true,
  viewBox = DEFAULT_VIEWBOX,
  theme,
}: CinderLogoProps): ReactElement {
  const containerRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<AnimationItem | null>(null);
  const [lottieReady, setLottieReady] = useState<boolean>(false);

  const { resolvedMode } = useCinderTheme();
  const effectiveTheme: "dark" | "light" = theme ?? resolvedMode;

  useEffect(() => {
    const prefersReducedMotion: boolean =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!animate || prefersReducedMotion) {
      setLottieReady(false);
      return;
    }

    let isCancelled: boolean = false;

    const mountLottie = async (): Promise<void> => {
      try {
        const [{ default: lottie }, { default: rawLogoData }] = await Promise.all([
          import("lottie-web/build/player/lottie_light"),
          import("../assets/logo.json"),
        ]);

        if (isCancelled || !containerRef.current || typeof document === "undefined") return;

        if (animRef.current) {
          animRef.current.destroy();
        }

        const themedData: AnimationDataStructure = getThemedAnimationData(
          rawLogoData as AnimationDataStructure,
          effectiveTheme
        );

        const animInstance: AnimationItem = lottie.loadAnimation({
          container: containerRef.current,
          renderer: "svg",
          loop: animate,
          autoplay: animate,
          animationData: themedData,
          rendererSettings: {
            viewBoxSize: viewBox,
            preserveAspectRatio: "xMidYMid meet",
            progressiveLoad: true,
            hideOnTransparent: true,
          },
        });

        const configureSvg = (): void => {
          if (!containerRef.current) return;
          const svg: SVGSVGElement | null = containerRef.current.querySelector("svg");
          if (svg) {
            svg.setAttribute("viewBox", viewBox);
            svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
            svg.style.width = "100%";
            svg.style.height = "100%";
            svg.style.display = "block";
          }
        };

        animInstance.addEventListener("DOMLoaded", configureSvg);
        configureSvg();
        animRef.current = animInstance;
        setLottieReady(true);
      } catch {
        setLottieReady(false);
      }
    };

    void mountLottie();

    return () => {
      isCancelled = true;
      if (animRef.current) {
        animRef.current.destroy();
        animRef.current = null;
      }
    };
  }, [animate, viewBox, effectiveTheme]);

  return (
    <div
      className={`cinder-logo-container ${className ?? ""}`.trim()}
      style={{
        position: "relative",
        width: `${size}px`,
        height: `${size}px`,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        flexShrink: 0,
        ...style,
      }}
      aria-label="Cinder UI Logo"
      role="img"
    >
      <div
        ref={containerRef}
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      />
      {!lottieReady && (
        <svg
          viewBox="0 0 24 24"
          width="100%"
          height="100%"
          fill="none"
          stroke={effectiveTheme === "dark" ? "#3b82f6" : "#2563eb"}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          style={{ position: "absolute", inset: 0 }}
        >
          <path d="M12 2L4 7v10l8 5 8-5V7l-8-5z" />
          <path d="M12 12l8-5M12 12v10M12 12L4 7" />
        </svg>
      )}
    </div>
  );
}
