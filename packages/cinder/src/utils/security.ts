const SAFE_PROTOCOL_RE = /^(https?:|mailto:|tel:)/i;
const CONTROL_OR_SPACE_RE = /[\u0000-\u0020\u007F]+/g;

const ALLOWED_HTML_TAGS = new Set<string>([
  "p",
  "br",
  "div",
  "span",
  "b",
  "strong",
  "i",
  "em",
  "u",
  "s",
  "strike",
  "del",
  "code",
  "pre",
  "blockquote",
  "ul",
  "ol",
  "li",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "a",
  "mark",
  "sub",
  "sup",
  "hr",
]);

const STRIP_TREE_TAGS = new Set<string>([
  "script",
  "style",
  "iframe",
  "object",
  "embed",
  "form",
  "input",
  "button",
  "textarea",
  "select",
  "svg",
  "math",
  "link",
  "meta",
  "base",
  "noscript",
  "template",
]);

const ALLOWED_HTML_ATTRS = new Set<string>([
  "class",
  "href",
  "target",
  "rel",
  "title",
  "style",
  "contenteditable",
  "data-mention-id",
  "data-mention-handle",
  "data-comment-id",
  "data-comment-text",
]);

const UNSAFE_STYLE_RE = /url\s*\(|expression\s*\(|@import|behavior\s*:/i;

/**
 * Validates and sanitizes navigation URLs to neutralize `javascript:`, `vbscript:`,
 * `data:`, and other active protocol injection schemes.
 */
export function sanitizeHref(href: string | undefined): string | undefined {
  if (typeof href !== "string") {
    return undefined;
  }

  const trimmed: string = href.trim();
  if (!trimmed) {
    return undefined;
  }

  const normalized: string = trimmed.replace(CONTROL_OR_SPACE_RE, "");
  let decoded: string = normalized;
  try {
    decoded = decodeURIComponent(normalized).replace(CONTROL_OR_SPACE_RE, "");
  } catch {
    // Keep normalized string when URL contains incomplete percent-encoding
  }

  const schemeMatch: RegExpMatchArray | null = decoded.match(/^([a-zA-Z][a-zA-Z0-9+.-]*):/);
  if (schemeMatch) {
    return SAFE_PROTOCOL_RE.test(decoded) ? trimmed : undefined;
  }

  if (decoded.startsWith("//")) {
    return undefined;
  }

  return trimmed;
}

function sanitizeDomNode(node: Node, targetDoc: Document): Node | null {
  if (node.nodeType === Node.TEXT_NODE) {
    return targetDoc.createTextNode(node.textContent || "");
  }

  if (node.nodeType !== Node.ELEMENT_NODE) {
    return null;
  }

  const el: Element = node as Element;
  const tag: string = el.tagName.toLowerCase();

  if (STRIP_TREE_TAGS.has(tag)) {
    return null;
  }

  if (!ALLOWED_HTML_TAGS.has(tag)) {
    const fragment: DocumentFragment = targetDoc.createDocumentFragment();
    for (const child of Array.from(el.childNodes)) {
      const cleanChild: Node | null = sanitizeDomNode(child, targetDoc);
      if (cleanChild) {
        fragment.appendChild(cleanChild);
      }
    }
    return fragment;
  }

  const cleanEl: Element = targetDoc.createElement(tag);
  for (const attr of Array.from(el.attributes)) {
    const attrName: string = attr.name.toLowerCase();
    if (attrName.startsWith("on") || !ALLOWED_HTML_ATTRS.has(attrName)) {
      continue;
    }

    if (attrName === "href") {
      const safeUrl: string | undefined = sanitizeHref(attr.value);
      if (safeUrl) {
        cleanEl.setAttribute("href", safeUrl);
      }
      continue;
    }

    if (attrName === "style") {
      if (!UNSAFE_STYLE_RE.test(attr.value)) {
        cleanEl.setAttribute("style", attr.value);
      }
      continue;
    }

    cleanEl.setAttribute(attrName, attr.value);
  }

  if (tag === "a" && cleanEl.getAttribute("target") === "_blank") {
    cleanEl.setAttribute("rel", "noopener noreferrer");
  }

  for (const child of Array.from(el.childNodes)) {
    const cleanChild: Node | null = sanitizeDomNode(child, targetDoc);
    if (cleanChild) {
      cleanEl.appendChild(cleanChild);
    }
  }

  return cleanEl;
}

/**
 * Sanitizes rich-text HTML strings prior to DOM insertion to prevent XSS payloads
 * while preserving safe formatting tags, mention pills, and annotation marks.
 */
export function sanitizeHtml(html: string): string {
  if (!html) {
    return "";
  }

  if (typeof DOMParser !== "undefined" && typeof document !== "undefined") {
    const parser: DOMParser = new DOMParser();
    const parsed: Document = parser.parseFromString(html, "text/html");
    const container: HTMLDivElement = document.createElement("div");

    for (const child of Array.from(parsed.body.childNodes)) {
      const cleanChild: Node | null = sanitizeDomNode(child, document);
      if (cleanChild) {
        container.appendChild(cleanChild);
      }
    }
    return container.innerHTML;
  }

  return html
    .replace(/<(script|style|iframe|object|embed|svg|math)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/(href|src)\s*=\s*["']\s*(?:javascript|vbscript|data):[^"']*["']/gi, "");
}
