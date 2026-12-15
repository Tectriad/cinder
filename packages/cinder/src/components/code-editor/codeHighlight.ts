import type { CDCodeEditorLanguage } from "./types";

interface TokenRule {
  type: string;
  regex: RegExp;
}

const JS_TS_RULES: TokenRule[] = [
  { type: "comment", regex: /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)/ },
  { type: "string", regex: /(`[\s\S]*?`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/ },
  {
    type: "keyword",
    regex:
      /\b(import|export|from|as|default|const|let|var|function|return|if|else|switch|case|break|for|while|do|try|catch|finally|throw|new|class|extends|interface|type|enum|implements|async|await|typeof|instanceof|void|yield)\b/,
  },
  { type: "boolean", regex: /\b(true|false|null|undefined)\b/ },
  { type: "number", regex: /\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b/ },
  {
    type: "type",
    regex: /\b(string|number|boolean|any|unknown|never|void|Record|Array|Promise|Set|Map|ReactNode|ReactElement)\b/,
  },
  { type: "function", regex: /\b([a-zA-Z_$][a-zA-Z0-9_$]*)(?=\s*\()/ },
  { type: "operator", regex: /(=>|===|!==|==|!=|<=|>=|\+\+|--|\+=|-=|\*=|\/=|&&|\|\||[+\-*/%&|^!~?:=<>])/ },
];

const PYTHON_RULES: TokenRule[] = [
  { type: "comment", regex: /(#[^\n]*)/ },
  { type: "string", regex: /("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/ },
  {
    type: "keyword",
    regex:
      /\b(def|class|import|from|as|return|if|elif|else|for|while|try|except|finally|raise|with|pass|break|continue|lambda|yield|async|await|is|in|not|and|or)\b/,
  },
  { type: "boolean", regex: /\b(True|False|None)\b/ },
  { type: "number", regex: /\b\d+(?:\.\d+)?\b/ },
  { type: "function", regex: /\b([a-zA-Z_][a-zA-Z0-9_]*)(?=\s*\()/ },
];

const SQL_RULES: TokenRule[] = [
  { type: "comment", regex: /(--[^\n]*|\/\*[\s\S]*?\*\/)/ },
  { type: "string", regex: /('(?:''|[^'])*')/ },
  {
    type: "keyword",
    regex:
      /\b(?:SELECT|FROM|WHERE|INSERT|INTO|UPDATE|DELETE|JOIN|LEFT|RIGHT|INNER|OUTER|GROUP|BY|ORDER|HAVING|LIMIT|OFFSET|CREATE|TABLE|DROP|ALTER|INDEX|PRIMARY|KEY|FOREIGN|REFERENCES|AND|OR|NOT|IN|LIKE|IS|NULL|AS|UNION|ALL|DISTINCT|CASE|WHEN|THEN|ELSE|END)\b/i,
  },
  { type: "number", regex: /\b\d+(?:\.\d+)?\b/ },
];

const CSS_RULES: TokenRule[] = [
  { type: "comment", regex: /(\/\*[\s\S]*?\*\/)/ },
  { type: "string", regex: /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/ },
  { type: "keyword", regex: /(@[a-zA-Z-]+|!important)/ },
  { type: "number", regex: /\b\d+(?:\.\d+)?(?:px|rem|em|%|vh|vw|s|ms|deg)?\b/ },
  { type: "type", regex: /([a-zA-Z-]+)(?=\s*:)/ },
];

const HTML_RULES: TokenRule[] = [
  { type: "comment", regex: /(<!--[\s\S]*?-->)/ },
  { type: "string", regex: /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/ },
  { type: "tag", regex: /(<\/?[a-zA-Z0-9-]+|\/?>)/ },
  { type: "keyword", regex: /\b([a-zA-Z-]+)(?=\s*=)/ },
];

const JSON_RULES: TokenRule[] = [
  { type: "key", regex: /("(?:\\.|[^"\\])*")(?=\s*:)/ },
  { type: "string", regex: /("(?:\\.|[^"\\])*")/ },
  { type: "boolean", regex: /\b(true|false|null)\b/ },
  { type: "number", regex: /-?\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b/ },
];

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getRulesForLanguage(language: CDCodeEditorLanguage): TokenRule[] {
  if (language === "python") return PYTHON_RULES;
  if (language === "sql") return SQL_RULES;
  if (language === "css") return CSS_RULES;
  if (language === "html") return HTML_RULES;
  if (language === "json") return JSON_RULES;
  return JS_TS_RULES;
}

/**
 * Single-pass tokenizer that escapes HTML entities strictly per token without
 * re-scanning previously inserted `<span>` markup.
 */
export function highlightCode(code: string, language: CDCodeEditorLanguage): string {
  if (language === "plaintext" || !code) {
    return escapeHtml(code);
  }

  const rules: TokenRule[] = getRulesForLanguage(language);
  const parts: string[] = [];
  let cursor: number = 0;

  while (cursor < code.length) {
    const slice: string = code.slice(cursor);
    let earliestIdx: number = slice.length;
    let bestMatchText: string = "";
    let bestType: string = "";

    for (const rule of rules) {
      const m: RegExpExecArray | null = rule.regex.exec(slice);
      if (m && m[0].length > 0 && m.index < earliestIdx) {
        earliestIdx = m.index;
        bestMatchText = m[0];
        bestType = rule.type;
        if (earliestIdx === 0) break;
      }
    }

    if (!bestType) {
      parts.push(escapeHtml(slice));
      break;
    }

    if (earliestIdx > 0) {
      parts.push(escapeHtml(slice.slice(0, earliestIdx)));
    }

    parts.push(`<span class="cinder-tok-${bestType}">${escapeHtml(bestMatchText)}</span>`);
    cursor += earliestIdx + bestMatchText.length;
  }

  return parts.join("");
}
