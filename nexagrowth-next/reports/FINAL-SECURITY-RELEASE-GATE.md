# NexaGrowth — Final Security Release Gate Report

- **Date:** 2026-11-28 (Post-Remediation Final Release Gate)
- **Project:** `D:\nexa\Marketing agency web\nexagrowth-next`
- **Target Scope:** Next.js `16.4.6` dependency upgrade, server-only `sanitize-html@2.18.2` parser-based HTML sanitization, full-repository ESLint (`0 errors`), custom redacted secret scan (`Gitleaks: NOT TESTED`), real Chrome `prefers-reduced-motion: reduce` QA, and full final security/functional regression.
- **Release Gate Verdict:** **CONDITIONAL PASS (Approved for Public Static Marketing, Editorial & Client-Side Tool Release)**
  - **Conditions Before Future Backend Expansion:**
    1. Do **not** activate automated server-side email/CRM delivery on `/api/confirm-lead` (currently returning HTTP `501`) without replacing the process-local rate limiter with Vercel WAF + a shared distributed store (e.g., Upstash Redis) and adding `Origin`/CSRF + bot verification.
    2. Run a full **Gitleaks** scan on `D:\nexa\Marketing agency web` before broadening repository access or storing production credentials.
    3. Re-verify `sanitizeLegacyHtml` allow-list policy (and add automated CI security tests) if external/CMS/user-authored HTML is ever introduced beyond the current static repository `blogData.json`.

---

## 1. Executive Classification Summary

Every verification area is classified strictly as `PASS`, `WARNING`, `FAIL`, `NOT TESTED`, or `NOT APPLICABLE`.

| Gate Area | Classification | Verified Evidence |
|---|---|---|
| **Next.js & Dependency Security** | **PASS** | `next@16.4.6`, `eslint-config-next@16.4.6`, `sanitize-html@2.18.2`, `@types/sanitize-html@2.16.2`; `react@19.2.4`, `react-dom@19.2.4`, `eslint@9.39.4`, `tailwindcss@4.3.0` unchanged. Resolved `postcss@8.5.34` (under `sanitize-html`) and `postcss@8.5.23` (under `next` / `@tailwindcss/postcss`), `htmlparser2@12.0.0`. `npm audit`: **`0` vulnerabilities**; `npm audit --omit=dev`: **`0` vulnerabilities**. |
| **Legacy HTML Sanitization (Server-Only `sanitize-html`)** | **PASS** *(First-Party Static Content)* | Migrated to server-only `src/lib/legacyHtmlSanitizer.ts` backed by `sanitize-html@2.18.2` with exact 27-tag inventory, strict per-tag attribute allow-lists, strict URL scheme allow-lists (`http`/`https`/`mailto`, no `data:`/protocol-relative), fully anchored `allowedStyles` regexes, and `rel="noopener noreferrer"` on `target="_blank"`. **25/25** XSS & formatting tests passed (all 6 prior bypasses blocked); **24/24** existing blog articles preserved with **0** lost tags, **0** lost attributes, and **0** lost styles. Only input is static build-time `blogData.json`. |
| **JSON-LD Output Encoding (`safeJsonLd`)** | **PASS** | Escapes `<`, `>`, `&`, `\u2028`, `\u2029`; all breakout tests passed; **24/24** live legacy blog routes emit valid parsed JSON-LD. |
| **Full Repository ESLint** | **PASS** *(with 3 Documented Warnings)* | Converted `scripts/compile-assets.js` → ESM `scripts/compile-assets.mjs` (SHA-256 identical outputs) and cleaned 37 safe warnings with **zero** `eslint-disable` comments and **zero** disabled rules. Full `npm run lint` exits **`0`** (`0 errors`, `3 warnings`). |
| **Gitleaks Secret Scan** | **NOT TESTED** | Gitleaks kept uninstalled per explicit approval boundary. Never claimed as passed. |
| **Custom Redacted Secret Scan** | **PASS** *(Limited)* | `0` findings across 215 working-tree files (`2.53 MB`), `0` `.env*` files, non-secret `.vercel/project.json` keys only, and `0` findings across all 18 Git commits touching `nexagrowth-next/`. **Not equivalent to Gitleaks.** |
| **HTTP Security Headers & Scoped CSP** | **WARNING** | Live-verified `HSTS`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`, `Cache-Control: no-store` on `/api/*`, `X-Powered-By` stripped, and scoped `/tools/:slug.html` CSP pinning 4 exact CDN prefixes. `'unsafe-inline'` remains for GA4, AdSense, and inline theme init (`sha256-/jfy8PBnpvslFbMvf7UUsd7iYihkkM0J0EBb/bZWME4=`). |
| **API Validation & Rate Limiting (`/api/confirm-lead`)** | **WARNING** | Live-verified `415`, `413`, `400` (bad JSON/honeypot/bad email), `501` (`no-store`), and `429` (`Retry-After: 60`) including resistance to spoofed leftmost `X-Forwarded-For` (`x-vercel-forwarded-for` → `x-real-ip` → rightmost `x-forwarded-for`). In-memory `Map` is **not distributed** across Vercel serverless instances. |
| **Reduced-Motion Browser QA (`prefers-reduced-motion: reduce`)** | **PASS** | Verified in real local Google Chrome (`--force-prefers-reduced-motion` + CDP `Emulation.setEmulatedMedia`): `matchMedia` true, `scrollBehavior: "auto"`, `0.01ms` (`1e-05s`) durations, `7/7` sections visible (`opacity: 1`, `0` stuck invisible), interactive tabs functional, theme toggle switches without `.theme-transitioning`, `.ng-spotlight::before` is `display: none`, and `0` custom cursor DOM nodes mounted. |
| **Multi-Viewport Responsive & Functional Browser QA** | **PASS** | Verified zero horizontal overflow (`scrollWidth <= innerWidth`) across all 5 viewports (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `390×844`), dark/light persistence across reload, mobile drawer + Escape, keyboard Tab navigation, contact validation + brief handoff, QR canvas (`348×348`), SHA-256 tool (`CryptoJS` 200), `/tools` category bar fix (`"All"` button visible at `x=201px`), **50/50** tool routes + HTML embeds (`200`), and **24/24** legacy blog routes (`200`). |
| **TypeScript & Production Build** | **PASS** | `npx tsc --noEmit` exited `0`; `npm run build` exited `0` (Next.js `16.4.6` Turbopack, 38/38 routes, 24 blogs, 50 tools). |
| **Existing Automated Test Suite** | **NOT APPLICABLE** | No unit/integration/E2E test runner or `*.test.*`/`*.spec.*` files exist in the repository. |

---

## 2. Dependency Inventory & Audit Results

### 2.1 Exact Installed Versions (Verified via `npm ls`)

| Package | Initial Baseline | Final Verified | Placement |
|---|---|---|---|
| `next` | `16.2.6` | **`16.4.6`** *(stable `latest`)* | `dependencies` |
| `eslint-config-next` | `16.2.6` | **`16.4.6`** | `devDependencies` |
| `sanitize-html` | *(not installed)* | **`2.18.2`** *(exact)* | `dependencies` |
| `@types/sanitize-html` | *(not installed)* | **`2.16.2`** *(exact)* | `devDependencies` |
| `react` / `react-dom` | `19.2.4` | `19.2.4` *(unchanged)* | `dependencies` |
| `eslint` | `9.39.4` | `9.39.4` *(unchanged)* | `devDependencies` |
| `tailwindcss` | `4.3.0` | `4.3.0` *(unchanged)* | `devDependencies` |
| `htmlparser2` *(transitive)* | *(not installed)* | `12.0.0` *(deduped)* | transitive (`sanitize-html`) |
| `postcss` *(transitive)* | `8.4.31` / `8.5.15` | **`8.5.34`** (`sanitize-html`), **`8.5.23`** (`next`, `@tailwindcss/postcss`) | transitive (both patched `>8.5.22`) |

### 2.2 `npm audit` Progression

| Stage | `npm audit` (All) | `npm audit --omit=dev` (Production) | Classification |
|---|---|---|---|
| Initial (`next@16.2.6`) | 17 (8 moderate, 8 high, 1 critical) | 6 (1 moderate, 4 high, 1 critical) | **FAIL** |
| After `next@16.4.6` + `eslint-config-next@16.4.6` | 13 (8 moderate, 5 high, 0 critical) | 2 (1 moderate, 1 high, 0 critical) | **WARNING** |
| After safe `npm audit fix` (no `--force`) | **0 vulnerabilities** | **0 vulnerabilities** | **PASS** |
| After installing `sanitize-html@2.18.2` + `@types/sanitize-html@2.16.2` | **0 vulnerabilities** | **0 vulnerabilities** | **PASS** |

---

## 3. Priority 1 — Legacy HTML Sanitization (`src/lib/legacyHtmlSanitizer.ts`)

### 3.1 Input Trust Boundary Verification
- **Only caller:** `src/app/blog/[slug]/page.tsx:191` (Next.js Server Component).
- **Only input:** Static `src/data/blogData.json` compiled at build time from repository-controlled `public/blog/*.html` by `scripts/compile-assets.mjs`.
- **Untrusted/external HTML inputs:** **None.** No API route, CMS integration, query parameter, or user input feeds `sanitizeLegacyHtml`.
- **Client bundle isolation:** `sanitizeLegacyHtml` resides exclusively in server-only `src/lib/legacyHtmlSanitizer.ts` (with runtime `typeof window !== "undefined"` guard) and was removed from shared `src/lib/security.ts`.
- **Distinction:** While `sanitize-html` now enforces strict parser-based allow-listing and passes all 25 tested adversarial payloads, the application currently only sanitizes **first-party static repository content**. If untrusted/CMS/user HTML is introduced later, enforce automated CI XSS tests and review SVG/inline-style allowance before enabling untrusted input.

### 3.2 Exact Source Inventory & Allow-List Policy
- **Verified source tag count across all 24 articles:** **27 tags** (confirmed against `src/data/blogData.json`; no `thead`/`tbody` present):
  `a`, `br`, `code`, `div`, `em`, `figcaption`, `figure`, `h2`, `h3`, `h4`, `hr`, `img`, `li`, `ol`, `p`, `path`, `polyline`, `pre`, `section`, `span`, `strong`, `svg`, `table`, `td`, `th`, `tr`, `ul`.
- **Per-tag attributes:** Strictly scoped per tag (e.g., `path: ["d"]`, `polyline: ["points"]`, `img: ["alt","class","height","loading","src","width"]`, `a: ["aria-label","class","href","rel","target"]`, `svg: ["fill","stroke","stroke-linecap","stroke-linejoin","stroke-width","style","viewbox","viewBox"]`).
- **Explicitly excluded:** All `on*` event handlers, `javascript:` / `vbscript:` / `data:` URLs, protocol-relative URLs (`allowProtocolRelative: false`), `xlink:href`, `<script>`, `<style>`, `<iframe>`, `<object>`, `<embed>`, `<form>`, `<foreignObject>`, `<animate>`, `<set>`, `<use>`, `<meta>`, `<base>`, `<link>`.
- **Narrowly scoped, fully anchored `allowedStyles`:** Only the 14 layout properties used by existing articles on their exact tags (`div`, `h3`, `pre`, `svg`, `table`, `tr`, `th`, `td`), each validated against a fully anchored `^...$` pattern blocking `url()`, `expression()`, `@import`, `-moz-binding`, and CSS escape payloads.
- **Link hardening:** `transformTags.a` enforces `rel="noopener noreferrer"` on all `target="_blank"` anchors and strips other `target` values.
- **Nesting bound:** `nestingLimit: 32`.

### 3.3 Security Payload Verification (**25/25 PASS**) & 24-Article Fidelity

| Test Group | Payloads Tested | Result |
|---|---|---|
| Script tags (paired, unclosed, nested `<scr<script>ipt>`) | 3 | **PASS** (all discarded) |
| Event handlers (quoted, unquoted, slash-separated `<img/src="x"/onerror="alert(1)">`, unquoted `<img/src=x/onerror=alert(1)>` parsed as literal `src` with 0 event attrs, mixed-case `OnErRoR`) | 5 | **PASS** (0 event attributes in parsed DOM) |
| Dangerous URLs (`javascript:` quoted/unquoted, decimal `&#106;` & hex `&#x6a;` entities, tab-obfuscated `java\tscript:`, protocol-relative `//evil.example`, `data:` on `<a>`/`<img>`) | 7 | **PASS** (all stripped/neutralized) |
| SVG attacks (`onload`, `<animate onbegin=...>`, `<foreignObject><iframe>`, `<use xlink:href=...>`) | 3 | **PASS** (all handlers & dangerous SVG elements removed) |
| CSS & Tag injection (`style="background:url(javascript:...)"`, `expression(...)`, `\75\72\6c(...)`, `-moz-binding`, `@import`, `<style>`, `<object>`, `<embed>`, `<IfRaMe>`) | 4 | **PASS** (all dangerous styles & tags stripped) |
| Deeply nested markup (`1200` nested `<div>` tags) | 1 | **PASS** (bounded to `nestingLimit: 32`, inner text preserved) |
| Legitimate formatting & `target="_blank"` hardening | 2 | **PASS** (`rel="noopener noreferrer"` added; tables/headings/inline styles preserved) |
| **All 24 real articles (`blogData.json` before vs. after)** | **24 articles** | **PASS** — **24/24** articles preserved with **0** lost tags, **0** lost attributes, and **0** lost layout styles. |

---

## 4. Priority 2 — Full Repository ESLint (`PASS` — `0 errors`)

- **Before (initial redesign):** `60 problems (19 errors, 41 warnings)`
- **After (Phase 1 cleanup):** `42 problems (2 errors, 40 warnings)`
- **Final (Post-Remediation):** **`3 problems (0 errors, 3 warnings)` — `npm run lint` exits `0`!**
- **Zero `eslint-disable` comments added; zero lint rules disabled.**
- **Fixes Applied:**
  1. Converted `scripts/compile-assets.js` → ESM `scripts/compile-assets.mjs` (`node:fs`, `node:path`, `node:url`) and updated `package.json` `"dev"` and `"build"` scripts; SHA-256 verified byte-for-byte identical outputs for `src/data/blogData.json` and `src/data/toolsData.json`. Eliminated the last 2 `@typescript-eslint/no-require-imports` errors.
  2. Cleaned **37 safe warnings** across 17 files: unused icon/Link/`motion` imports, unused `.map` `idx` params, Lucide `Image as ImageIcon` alias in `src/app/tools/page.tsx` (eliminating 4 false-positive `jsx-a11y/alt-text` warnings), and `useMemo` wrapper on the static `tools` array (eliminating 3 `react-hooks/exhaustive-deps` warnings).
- **3 Remaining Documented Warnings (Intentionally Preserved):**
  - `public/tools/tools.js:111` & `:124` (`@typescript-eslint/no-unused-vars` on `shareTool`, `downloadText`): Global browser functions invoked via inline `onclick="..."` handlers inside the 50 static `/tools/*.html` files. Removing them would break tool UI actions. **Risk: None.**
  - `src/components/AboutOrbit.tsx:47` (`@next/next/no-img-element`): Legacy `<img>` element; kept untouched to avoid unnecessary asset layout changes. **Risk: Low (performance hint only).**

---

## 5. Priority 3 — Repository Secret Scanning

- **Gitleaks Status:** **`NOT TESTED`** — Gitleaks is not installed and was kept uninstalled per instruction. Never claimed as passed.
- **Custom Redacted Scan (`PASS` — Limited Scope):**
  - Scanned **215 files / 2,534,363 bytes** across `src/` (106), `scripts/` (1), `public/` (89), `reports/` (6), config/dotfiles (10), other (3).
  - `.env*` files present: **0**. `.vercel/project.json`: non-secret identifiers only (`projectId`, `orgId`, `projectName`).
  - Parent Git repository (`D:/nexa/Marketing agency web`): Scanned all **18 commits** touching `nexagrowth-next/` diffs against 14 secret/key/URI patterns.
  - **Findings:** **0** working-tree matches, **0** Git-history matches.
- **Limitation:** Custom regex scanning is not equivalent to Gitleaks and does not prove secrets were never exposed.
- **Recommended Gitleaks Commands (once approved/installed):**
  ```powershell
  gitleaks detect --source "D:\nexa\Marketing agency web\nexagrowth-next" --no-git --redact --verbose
  gitleaks detect --source "D:\nexa\Marketing agency web" --redact --report-format json --report-path gitleaks-report.json
  ```

---

## 6. Priority 4 — Real-Browser `prefers-reduced-motion: reduce` QA (`PASS`)

Verified in real local Google Chrome (`chrome.exe --headless=new --force-prefers-reduced-motion` + CDP `Emulation.setEmulatedMedia`) against live production build on `http://127.0.0.1:3095`:

| Reduced-Motion Check | Result | Verified Evidence |
|---|---|---|
| Media query active | **PASS** | `window.matchMedia('(prefers-reduced-motion: reduce)').matches === true` |
| Navigation & scroll behavior | **PASS** | `scrollBehavior: "auto"`, `header` `transitionDuration: "1e-05s"` (`0.01ms`), active indicator respects `useReducedMotion()` |
| Scroll animations & MotionPrimitives | **PASS** | `h1` `animationDuration: "1e-05s"`, `h1Opacity: 1`; all **7/7** main homepage sections rendered visible (`stuckInvisibleSections: 0`) |
| Interactive sections | **PASS** | Clicked `HeroPracticeConsole` tab under reduced motion → immediate state update (`aria-selected="true"`) with zero animation dependency |
| Theme transitions (`ThemeProvider.tsx`) | **PASS** | Toggled `dark` → `light` under reduced motion; `html.classList.contains('theme-transitioning') === false` (theme transition class skipped) |
| Custom cursor & spotlight behavior | **PASS** | `.ng-spotlight::before` computed `display: "none"`; `0` custom cursor DOM nodes mounted; `CustomCursor.tsx` and `CursorGlow.tsx` both explicitly check `prefers-reduced-motion: reduce` |

---

## 7. CSP, HTTP Security Headers & Rate Limiting Review

### 7.1 Live-Verified HTTP Security Headers (`next.config.ts`)
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload` (**PASS**)
- `X-Content-Type-Options: nosniff` (**PASS**)
- `X-Frame-Options: SAMEORIGIN` (**PASS**)
- `Referrer-Policy: strict-origin-when-cross-origin` (**PASS**)
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), browsing-topics=()` (**PASS**)
- `X-Powered-By`: stripped (`poweredByHeader: false`) (**PASS**)
- `Cache-Control` on `/api/confirm-lead`: `no-store, max-age=0` (**PASS**)
- `Content-Security-Policy` (**WARNING**): Strict `default-src 'self'`, `object-src 'none'`, `frame-ancestors 'self'`, `base-uri 'self'`, `form-action 'self'`, `upgrade-insecure-requests`. Main site keeps CDN origins out; scoped `/tools/:slug.html` CSP pins only the exact 4 CDN prefixes needed by the 9 legacy PDF/crypto tools (`html2canvas/1.4.1/`, `jspdf/2.5.1/`, `crypto-js/4.1.1/`, `pdf-lib@1.17.1/dist/`). `'unsafe-inline'` remains for GA4, AdSense, Next.js static hydration scripts, and inline theme init (`sha256-/jfy8PBnpvslFbMvf7UUsd7iYihkkM0J0EBb/bZWME4=`).

### 7.2 Rate Limiting Review (`src/lib/rateLimit.ts`, `src/app/api/confirm-lead/route.ts`)
- **Classification:** **`WARNING`** *(Acceptable while `/api/confirm-lead` returns `501`; not distributed for future multi-instance delivery)*
- Hardened IP extraction (`x-vercel-forwarded-for` → `x-real-ip` → rightmost `x-forwarded-for`, capped at 64 chars), live-verified resistant to leftmost `X-Forwarded-For` spoofing (`501` × 10 → `429` × 2 with `Retry-After: 60`).
- Bounded in-memory `Map` (`MAX_TRACKED_CLIENTS = 1000`) with expired-entry sweeping and FIFO eviction. Not shared across Vercel serverless cold starts/instances.

---

## 8. OWASP ASVS & Cheat Sheet Coverage Matrix

*Complete OWASP ASVS compliance is **not** claimed; non-existent features are marked `NOT APPLICABLE`.*

| OWASP Domain | Classification | Evidence & Scope |
|---|---|---|
| Authentication & Authorization | **NOT APPLICABLE** | Public marketing/content website; no accounts, login, roles, or admin routes. |
| Access Control | **PASS** | `/design-preview` gated to `404` in production; `/tools/[slug]` validates strict slug allow-list + registry (`404` on traversal/invalid slugs). |
| Input Validation | **PASS** | `application/json` (`415`), `16 KB` body cap (`413`), honeypot (`400`), ReDoS-safe `isValidEmail`/`isValidOptionalUrl`/`isValidSlug`/`sanitizePlainText`. |
| Output Encoding | **PASS** | React JSX auto-escaping; `safeJsonLd()` escapes `<`, `>`, `&`, U+2028/U+2029 on all 5 JSON-LD blocks (24/24 live blog routes validated). |
| Cross-Site Scripting (XSS) | **PASS** *(Static Scope)* | Parser-based server-only `sanitize-html@2.18.2` passes 25/25 payload tests and preserves 24/24 static blog articles; JSON-LD & React surfaces verified clean. |
| Cross-Site Request Forgery (CSRF) | **NOT APPLICABLE** *(Current)* / **WARNING** *(Future)* | Stateless site with no auth cookies; `/api/confirm-lead` returns `501`. Add Origin/CSRF checks before enabling live submission. |
| Injection (SQL / Command / Template) | **NOT APPLICABLE** | No database, ORM, or shell execution from web requests. |
| File Upload Handling | **NOT APPLICABLE** | No server-side uploads; image/PDF tools run locally in browser. |
| API Rate Limiting | **WARNING** | Hardened IP extraction + `10/60s` sliding window verified live (`429`); in-memory store is not distributed across serverless instances. |
| CORS | **PASS** | No wildcard `Access-Control-Allow-Origin`; same-origin browser default enforced. |
| Session & Cookie Security | **NOT APPLICABLE** | No auth/session cookies issued by application. |
| Secrets Management | **WARNING** | `0` secrets found in custom scan (215 files + 18 Git commits + 0 `.env*`); Gitleaks is **`NOT TESTED`**. |
| Dependency Security | **PASS** | `next@16.4.6`, `eslint-config-next@16.4.6`, `sanitize-html@2.18.2`, patched `postcss` (`8.5.34`/`8.5.23`); `0` vulnerabilities in `npm audit` and `npm audit --omit=dev`. |
| Error Handling | **PASS** | Clean JSON error payloads (`400`/`413`/`415`/`429`/`501`) with no stack traces; `X-Powered-By` stripped. |
| Logging | **WARNING** | No PII logged; structured security audit logging/alerting recommended once backend APIs are enabled. |
| Database Security | **NOT APPLICABLE** | No database in this application. |
| Iframe Sandboxing | **PASS** | `ToolIframe.tsx` enforces `isValidSlug(slug)`, `referrerPolicy="no-referrer"`, same-origin `postMessage`, and tightened `sandbox` (`allow-scripts allow-same-origin allow-downloads allow-forms`; `allow-popups`/`allow-modals` removed). |

---

## 9. Priority 5 — Final Regression Verification Summary

| Regression Check | Classification | Verified Result |
|---|---|---|
| TypeScript (`npx tsc --noEmit`) | **PASS** | `exit 0` |
| Full Repository ESLint (`npm run lint`) | **PASS** | `exit 0` (`0 errors`, `3` documented warnings) |
| `npm audit` / `npm audit --omit=dev` | **PASS** | `0 vulnerabilities` / `0 vulnerabilities` |
| Production Build (`npm run build`) | **PASS** | `exit 0` (Next.js `16.4.6` Turbopack, 38/38 routes, 24 blogs, 50 tools) |
| Live Security Headers & `/design-preview` | **PASS** | All headers + scoped tool CSP verified live; `/design-preview` → `404` |
| Live `/api/confirm-lead` Validation & Rate Limit | **PASS** | `415`, `413`, `400` (bad JSON/honeypot/bad email), `501` (`no-store`), spoofed leftmost XFF burst → `429` (`Retry-After: 60`) |
| XSS & JSON-LD Validation | **PASS** | 25/25 `sanitize-html` payload tests passed; 24/24 live blogs clean & valid JSON-LD |
| All 50 Tool Routes & Static HTML Embeds | **PASS** | **50/50** `/tools/<slug>` → `200`, **50/50** `/tools/<slug>.html` → `200`, invalid/traversal slugs → `404` |
| Responsive Browser & Reduced-Motion QA | **PASS** | **5/5** viewports (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `390×844`) zero horizontal overflow; `/tools` category bar `"All"` button verified visible (`x=201px`); reduced-motion QA passed in real Chrome |

---

## 10. Remaining Risks & Production Recommendations

1. **Run Gitleaks Across Full Enclosing Git History (`MEDIUM`):** Execute Gitleaks on `D:\nexa\Marketing agency web` before sharing repository access or adding secrets.
2. **Distributed Rate Limiting + Bot/CSRF Protection (`MEDIUM` when activating contact backend):** Add Vercel Firewall/WAF rate limits + Upstash Redis + Origin check + Turnstile before replacing `/api/confirm-lead`'s `501`.
3. **CSP Telemetry & Nonce Roadmap (`LOW`):** Decide whether to add `https://analytics.google.com` to `connect-src` for full GA4 beacon delivery on deployed domains; long-term, self-host the 4 pinned CDN scripts used by legacy PDF/hash tools.
4. **Next.js Edge Runtime Deprecation Warning (`LOW`):** Migrate `src/app/tools/[slug]/page.tsx` off `export const runtime = 'edge'` to default `nodejs` runtime in a future maintenance pass.
5. **Minor Legacy Tool Iframe Visual Polish (`LOW`):** Left-edge `"NPUT TEXT"` label clipping inside legacy `public/tools/sha256-hash-generator.html` remains as cosmetic polish for a future pass.
