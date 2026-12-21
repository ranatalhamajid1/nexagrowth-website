/**
 * Central OWASP-aligned security utilities for NexaGrowth.
 * - Safe JSON-LD serialization (prevents </script> breakout XSS)
 * - Strict slug validation for tool/article routes
 * - Safe text sanitization & validation for form/API inputs
 *
 * Note: Legacy HTML sanitization lives in the server-only module
 * `src/lib/legacyHtmlSanitizer.ts` (backed by `sanitize-html`).
 */

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const EMAIL_REGEX = /^[^\s@]{1,64}@[^\s@]{1,253}\.[^\s@]{2,63}$/;

/**
 * Serialize JSON-LD safely for embedding inside <script type="application/ld+json">.
 * Escapes '<', '>', '&', and Unicode line separators to prevent script-tag breakout XSS.
 */
export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

/**
 * Validate a route/tool slug against a strict lowercase alphanumeric + hyphen allow-list.
 */
export function isValidSlug(slug: string): boolean {
  return typeof slug === "string" && slug.length >= 1 && slug.length <= 120 && SLUG_REGEX.test(slug);
}

/**
 * Validate email addresses without catastrophic regex backtracking (ReDoS-safe).
 */
export function isValidEmail(email: string): boolean {
  if (typeof email !== "string") return false;
  const trimmed = email.trim();
  if (trimmed.length < 5 || trimmed.length > 254) return false;
  return EMAIL_REGEX.test(trimmed);
}

/**
 * Validate optional website URLs safely using the native URL parser (ReDoS-safe).
 */
export function isValidOptionalUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true;
  if (trimmed.length > 2048) return false;
  try {
    const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const parsed = new URL(candidate);
    return (
      (parsed.protocol === "https:" || parsed.protocol === "http:") &&
      parsed.hostname.includes(".") &&
      !parsed.hostname.startsWith(".") &&
      !parsed.hostname.endsWith(".")
    );
  } catch {
    return false;
  }
}

/**
 * Strip control characters and clamp length on untrusted text inputs.
 */
export function sanitizePlainText(input: unknown, maxLength: number): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}
