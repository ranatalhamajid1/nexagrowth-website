import sanitizeHtml from "sanitize-html";

/**
 * Server-only HTML sanitizer for static legacy blog articles in src/data/blogData.json.
 *
 * Uses the maintained `sanitize-html` (htmlparser2 DOM parser + PostCSS declaration parser)
 * with strict per-tag attribute allow-lists, strict URL scheme allow-lists, and fully
 * anchored CSS style value patterns. Never import this module in Client Components.
 */

const EXACT_LEGACY_BLOG_TAGS = [
  "a",
  "br",
  "code",
  "div",
  "em",
  "figcaption",
  "figure",
  "h2",
  "h3",
  "h4",
  "hr",
  "img",
  "li",
  "ol",
  "p",
  "path",
  "polyline",
  "pre",
  "section",
  "span",
  "strong",
  "svg",
  "table",
  "td",
  "th",
  "tr",
  "ul",
] as const;

const SAFE_RGBA_OR_VAR =
  /^(?:rgba\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*(?:0|1|0?\.\d+)\s*\)|var\(--[a-z0-9-]+\))$/i;
const SAFE_BORDER =
  /^\d{1,2}px\s+solid\s+(?:rgba\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*(?:0|1|0?\.\d+)\s*\)|var\(--[a-z0-9-]+\)|#[0-9a-f]{3,8})$/i;
const SAFE_BORDER_LEFT = /^\d{1,2}px\s+solid\s+(?:var\(--[a-z0-9-]+\)|#[0-9a-f]{3,8})$/i;
const SAFE_BORDER_RADIUS =
  /^(?:\d{1,3}(?:px|%)|0|var\(--[a-z0-9-]+\))(?:\s+(?:\d{1,3}(?:px|%)|0|var\(--[a-z0-9-]+\))){0,3}$/i;
const SAFE_SPACING = /^\d{1,3}(?:px)?(?:\s+\d{1,3}(?:px)?){0,3}$/i;
const SAFE_LENGTH = /^\d{1,4}(?:px|%)$/i;
const SAFE_PX = /^\d{1,3}px$/i;
const SAFE_FONT_SIZE = /^\d{1,2}(?:\.\d+)?(?:px|rem|em)$/i;
const SAFE_LINE_HEIGHT = /^\d(?:\.\d{1,2})?$/;

const SANITIZE_OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: [...EXACT_LEGACY_BLOG_TAGS],
  allowedAttributes: {
    a: ["aria-label", "class", "href", "rel", "target"],
    div: ["class", "style"],
    figure: ["class"],
    h2: ["class"],
    h3: ["style"],
    hr: ["class"],
    img: ["alt", "class", "height", "loading", "src", "width"],
    p: ["class", "id"],
    path: ["d"],
    polyline: ["points"],
    pre: ["style"],
    section: ["class", "id"],
    span: ["class"],
    svg: [
      "fill",
      "stroke",
      "stroke-linecap",
      "stroke-linejoin",
      "stroke-width",
      "style",
      "viewbox",
      "viewBox",
    ],
    table: ["style"],
    td: ["style"],
    th: ["style"],
    tr: ["style"],
    ul: ["class"],
  },
  allowedSchemes: ["http", "https", "mailto"],
  allowedSchemesByTag: {
    a: ["http", "https", "mailto"],
    img: ["http", "https"],
  },
  allowedSchemesAppliedToAttributes: ["href", "src"],
  allowProtocolRelative: false,
  disallowedTagsMode: "discard",
  nestingLimit: 32,
  allowedStyles: {
    div: {
      background: [SAFE_RGBA_OR_VAR],
      "border-left": [SAFE_BORDER_LEFT],
      "border-radius": [SAFE_BORDER_RADIUS],
      margin: [SAFE_SPACING],
      "margin-bottom": [SAFE_PX],
      padding: [SAFE_SPACING],
    },
    h3: {
      "margin-bottom": [SAFE_PX],
    },
    pre: {
      background: [SAFE_RGBA_OR_VAR],
      border: [SAFE_BORDER],
      "border-radius": [SAFE_BORDER_RADIUS],
      "font-size": [SAFE_FONT_SIZE],
      "line-height": [SAFE_LINE_HEIGHT],
      margin: [SAFE_SPACING],
      "overflow-x": [/^(?:auto|hidden|scroll)$/i],
      padding: [SAFE_SPACING],
    },
    svg: {
      height: [SAFE_PX],
      width: [SAFE_PX],
    },
    table: {
      "border-collapse": [/^collapse$/i],
      margin: [SAFE_SPACING],
      width: [SAFE_LENGTH],
    },
    tr: {
      background: [SAFE_RGBA_OR_VAR],
      border: [SAFE_BORDER],
    },
    th: {
      border: [SAFE_BORDER],
      padding: [SAFE_SPACING],
      "text-align": [/^(?:left|center|right)$/i],
    },
    td: {
      border: [SAFE_BORDER],
      padding: [SAFE_SPACING],
      "text-align": [/^(?:left|center|right)$/i],
    },
  },
  transformTags: {
    a: (tagName, attribs) => {
      const nextAttribs: Record<string, string> = { ...attribs };
      if (nextAttribs.target && nextAttribs.target.toLowerCase() === "_blank") {
        nextAttribs.target = "_blank";
        nextAttribs.rel = "noopener noreferrer";
      } else {
        delete nextAttribs.target;
      }
      return { tagName, attribs: nextAttribs };
    },
  },
};

export function sanitizeLegacyHtml(html: string): string {
  if (typeof window !== "undefined") {
    throw new Error("sanitizeLegacyHtml must only be called on the server.");
  }
  if (typeof html !== "string" || !html) return "";
  return sanitizeHtml(html, SANITIZE_OPTIONS);
}
