import type {
  IconDefinition,
  IconSvgNode,
  IconVariant,
  RenderSvgOptions,
} from "./types";

const SVG_ATTR_MAP: Record<string, string> = {
  strokeWidth: "stroke-width",
  strokeLinecap: "stroke-linecap",
  strokeLinejoin: "stroke-linejoin",
  strokeDasharray: "stroke-dasharray",
  strokeDashoffset: "stroke-dashoffset",
  fillRule: "fill-rule",
  fillOpacity: "fill-opacity",
  clipRule: "clip-rule",
  stopColor: "stop-color",
  stopOpacity: "stop-opacity",
};

const SAFE_SVG_TAGS = new Set<string>([
  "path",
  "circle",
  "rect",
  "line",
  "polyline",
  "polygon",
  "ellipse",
  "g",
  "defs",
  "linearGradient",
  "radialGradient",
  "stop",
  "title",
]);

function escapeXmlAttr(value: string | number): string {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function toSvgAttrName(attr: string): string {
  return SVG_ATTR_MAP[attr] || attr;
}

function nodeToXml(node: IconSvgNode, indent = "  "): string {
  const safeTag = SAFE_SVG_TAGS.has(node.tag) ? node.tag : "path";
  const attrsString = Object.entries(node.attrs)
    .filter(([key]: [string, string | number]) => !key.toLowerCase().startsWith("on"))
    .map(([key, val]: [string, string | number]) => `${toSvgAttrName(key)}="${escapeXmlAttr(val)}"`)
    .join(" ");

  if (!node.children || node.children.length === 0) {
    return `${indent}<${safeTag} ${attrsString} />`;
  }

  const childrenXml = node.children
    .map((child: IconSvgNode) => nodeToXml(child, `${indent}  `))
    .join("\n");

  return `${indent}<${safeTag} ${attrsString}>\n${childrenXml}\n${indent}</${safeTag}>`;
}

export function generateSvgString(
  icon: IconDefinition,
  variant: IconVariant = "outline",
  options: RenderSvgOptions = {},
): string {
  const {
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    primaryColor,
    secondaryColor,
    gradientStart = "#3b82f6",
    gradientEnd = "#8b5cf6",
    className,
    idPrefix = "iconforge",
    ariaLabel,
  } = options;

  const nodes = icon.variants[variant] || icon.variants.outline;
  const viewBox = icon.viewBox || "0 0 24 24";
  const gradId = `${idPrefix}-grad-${icon.name}`;

  // Process nodes for colors and gradient ID replacements
  const processedNodes: IconSvgNode[] = nodes.map((node: IconSvgNode) => {
    const newAttrs: Record<string, string | number> = { ...node.attrs };

    if (newAttrs.stroke === "currentColor") {
      newAttrs.stroke = primaryColor || color;
    }
    if (newAttrs.fill === "currentColor") {
      if (variant === "duotone" && node.attrs.opacity) {
        newAttrs.fill = secondaryColor || primaryColor || color;
      } else {
        newAttrs.fill = primaryColor || color;
      }
    }
    if (newAttrs.fill === "url(#icon-grad)") {
      newAttrs.fill = `url(#${gradId})`;
    }
    if (newAttrs.stroke === "url(#icon-grad)") {
      newAttrs.stroke = `url(#${gradId})`;
    }
    if (newAttrs.strokeWidth && typeof strokeWidth === "number" && strokeWidth !== 2) {
      newAttrs.strokeWidth = strokeWidth;
    }

    return {
      ...node,
      attrs: newAttrs,
    };
  });

  const childrenXml = processedNodes.map((n: IconSvgNode) => nodeToXml(n, "  ")).join("\n");

  const safeGradId = escapeXmlAttr(gradId);
  const safeStart = escapeXmlAttr(gradientStart);
  const safeEnd = escapeXmlAttr(gradientEnd);
  const safeSize = escapeXmlAttr(size);
  const safeViewBox = escapeXmlAttr(viewBox);

  let defsXml = "";
  if (variant === "gradient") {
    defsXml = `  <defs>
    <linearGradient id="${safeGradId}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${safeStart}" />
      <stop offset="100%" stop-color="${safeEnd}" />
    </linearGradient>
  </defs>\n`;
  }

  const classAttr = className ? ` class="${escapeXmlAttr(className)}"` : "";
  const ariaAttr = ariaLabel
    ? ` aria-label="${escapeXmlAttr(ariaLabel)}" role="img"`
    : ` aria-hidden="true"`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${safeSize}" height="${safeSize}" viewBox="${safeViewBox}" fill="none"${classAttr}${ariaAttr}>
${defsXml}${childrenXml}
</svg>`;
}
