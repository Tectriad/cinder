import type { IconCategorySlug, IconDefinition, IconSvgNode } from "../types";

export interface TechIconSpec {
  readonly name: string;
  readonly label: string;
  readonly category: IconCategorySlug;
  readonly tags: string[];
  readonly aliases: string[];
  readonly brandColor: string;
  readonly secondaryColor?: string;
  readonly filledMode?: "solid" | "bold";
  readonly outline: IconSvgNode[];
  readonly filled?: IconSvgNode[];
  readonly duotone?: IconSvgNode[];
  readonly multicolor?: IconSvgNode[];
  readonly rounded?: IconSvgNode[];
}

function isClosedNode(node: IconSvgNode): boolean {
  if (
    node.tag === "circle" ||
    node.tag === "ellipse" ||
    node.tag === "rect" ||
    node.tag === "polygon"
  ) {
    return true;
  }
  if (node.tag === "path" && typeof node.attrs.d === "string") {
    return /[zZ]\s*$/.test(node.attrs.d);
  }
  return false;
}

function normalizeAdaptiveColor(hex: string): string {
  const clean: string = hex.trim().toLowerCase();
  const normalized: string = clean.startsWith("#") ? clean.slice(1) : clean;
  if (!/^[0-9a-f]{6}$/.test(normalized)) {
    return hex;
  }
  const r: number = parseInt(normalized.slice(0, 2), 16) / 255;
  const g: number = parseInt(normalized.slice(2, 4), 16) / 255;
  const b: number = parseInt(normalized.slice(4, 6), 16) / 255;
  const lum: number = 0.2126 * r + 0.7152 * g + 0.0722 * b;

  // Near-white or chalk grays vanish on light cards; map to balanced Slate-500
  if (lum > 0.85 && Math.max(r, g, b) - Math.min(r, g, b) < 0.25) {
    return "#64748b";
  }
  // Neon/bright yellow hues have poor contrast on light mode; use rich Amber-500/600
  if (lum > 0.74 && r > 0.8 && g > 0.7) {
    return "#eab308";
  }
  // Overly bright mint/cyan tones become saturated Emerald/Sky
  if (lum > 0.74 && b >= g) {
    return "#0ea5e9";
  }
  if (lum > 0.74 && g > r) {
    return "#10b981";
  }
  // Very dark colors vanish on dark canvas (#09090b/#121215)
  if (lum < 0.045) {
    return b >= r && b >= g ? "#3b82f6" : "#10b981";
  }
  return hex;
}

function normalizeStrokeNode(node: IconSvgNode, strokeWidth: number): IconSvgNode {
  const attrs: Record<string, string | number> = { ...node.attrs };
  if (attrs.fill === undefined && node.tag !== "line" && node.tag !== "polyline") {
    attrs.fill = "none";
  }
  if (attrs.stroke === undefined && attrs.fill !== "currentColor") {
    attrs.stroke = "currentColor";
  }
  if (attrs.stroke && attrs.stroke !== "none") {
    attrs.strokeWidth = attrs.strokeWidth ?? strokeWidth;
    attrs.strokeLinecap = "round";
    attrs.strokeLinejoin = "round";
  }
  return { ...node, attrs };
}

function isSmallDot(node: IconSvgNode): boolean {
  if (node.tag === "circle") {
    const radius: number = typeof node.attrs.r === "number" ? node.attrs.r : 0;
    return radius > 0 && radius <= 1.25;
  }
  return node.attrs.fill === "currentColor" && node.attrs.stroke === "none";
}

function buildFilledNodes(spec: TechIconSpec): IconSvgNode[] {
  if (spec.filled) {
    return spec.filled;
  }
  const singleClosed: boolean =
    spec.outline.length === 1 && isClosedNode(spec.outline[0]);
  if (singleClosed || spec.filledMode === "solid") {
    return spec.outline.map((node: IconSvgNode) => {
      const attrs: Record<string, string | number> = { ...node.attrs };
      if (isClosedNode(node) && !attrs.strokeDasharray) {
        delete attrs.stroke;
        delete attrs.strokeWidth;
        attrs.fill = "currentColor";
        return { ...node, attrs };
      }
      return normalizeStrokeNode({ ...node, attrs: { ...attrs, strokeWidth: 2.5 } }, 2.5);
    });
  }

  // Multi-node icons without explicit filled paths: tint primary outer container subtly and thicken strokes so inner details stay sharp
  const primaryClosedIdx: number = spec.outline.findIndex(
    (node: IconSvgNode) => isClosedNode(node) && !isSmallDot(node),
  );
  const hasSecondaryNodes: boolean = spec.outline.length > 1;

  return spec.outline.map((node: IconSvgNode, idx: number) => {
    const attrs: Record<string, string | number> = { ...node.attrs };
    if (isSmallDot(node)) {
      delete attrs.stroke;
      delete attrs.strokeWidth;
      attrs.fill = "currentColor";
      return { ...node, attrs };
    }
    if (idx === primaryClosedIdx && hasSecondaryNodes && !attrs.strokeDasharray) {
      attrs.fill = "currentColor";
      attrs.fillOpacity = 0.22;
      attrs.stroke = "currentColor";
      attrs.strokeWidth = 2.4;
      attrs.strokeLinecap = "round";
      attrs.strokeLinejoin = "round";
      return { ...node, attrs };
    }
    return normalizeStrokeNode({ ...node, attrs: { ...attrs, strokeWidth: 2.5 } }, 2.5);
  });
}

function buildDuotoneNodes(outline: IconSvgNode[]): IconSvgNode[] {
  const primaryIdx: number = outline.findIndex(
    (node: IconSvgNode) => isClosedNode(node) && !isSmallDot(node),
  );
  if (primaryIdx === -1) {
    return outline;
  }
  const primaryNode: IconSvgNode = outline[primaryIdx];
  const backingNode: IconSvgNode = {
    tag: primaryNode.tag,
    attrs: {
      ...primaryNode.attrs,
      fill: "currentColor",
      opacity: 0.2,
      stroke: "none",
    },
  };
  return [backingNode, ...outline];
}

function buildMulticolorNodes(spec: TechIconSpec): IconSvgNode[] {
  if (spec.multicolor) {
    return spec.multicolor;
  }
  const primary: string = normalizeAdaptiveColor(spec.brandColor);
  const secondary: string = normalizeAdaptiveColor(spec.secondaryColor ?? spec.brandColor);
  const primaryClosedIdx: number = spec.outline.findIndex(
    (node: IconSvgNode) => isClosedNode(node) && !isSmallDot(node),
  );

  return spec.outline.map((node: IconSvgNode, idx: number) => {
    const color: string = idx === 0 ? primary : secondary;
    const attrs: Record<string, string | number> = { ...node.attrs };
    if (attrs.fill === "currentColor") {
      attrs.fill = color;
    } else if (idx === primaryClosedIdx && !attrs.strokeDasharray) {
      attrs.fill = color;
      attrs.fillOpacity = 0.16;
      attrs.stroke = color;
    } else {
      attrs.stroke = color;
    }
    return { ...node, attrs };
  });
}

function mapGradientNode(node: IconSvgNode): IconSvgNode {
  const attrs: Record<string, string | number> = { ...node.attrs };
  if (attrs.fill === "currentColor") {
    attrs.fill = "url(#icon-grad)";
  }
  if (attrs.stroke === "currentColor") {
    attrs.stroke = "url(#icon-grad)";
  }
  return { ...node, attrs };
}

function buildRoundedNodes(outline: IconSvgNode[]): IconSvgNode[] {
  return outline.map((node: IconSvgNode) => {
    const attrs: Record<string, string | number> = { ...node.attrs };
    if (node.tag === "rect") {
      const rx: number = typeof attrs.rx === "number" ? attrs.rx : 0;
      attrs.rx = Math.max(rx, 2.5);
    }
    if (attrs.fill === "currentColor") {
      return { ...node, attrs };
    }
    return normalizeStrokeNode({ ...node, attrs: { ...attrs, strokeWidth: 2.25 } }, 2.25);
  });
}

export function createTechIcon(spec: TechIconSpec): IconDefinition {
  const outline: IconSvgNode[] = spec.outline.map((n: IconSvgNode) => normalizeStrokeNode(n, 2));
  const filled: IconSvgNode[] = buildFilledNodes({ ...spec, outline });
  const duotone: IconSvgNode[] = spec.duotone ?? buildDuotoneNodes(outline);
  const multicolor: IconSvgNode[] = buildMulticolorNodes({ ...spec, outline });
  const gradient: IconSvgNode[] = filled.map(mapGradientNode);
  const rounded: IconSvgNode[] = spec.rounded ?? buildRoundedNodes(outline);

  return {
    name: spec.name,
    label: spec.label,
    category: spec.category,
    tags: spec.tags,
    aliases: spec.aliases,
    variants: { outline, filled, duotone, multicolor, gradient, rounded },
  };
}

export function createTechIcons(specs: readonly TechIconSpec[]): IconDefinition[] {
  return specs.map(createTechIcon);
}
