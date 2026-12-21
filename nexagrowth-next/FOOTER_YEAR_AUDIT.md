# NexaGrowth Footer Copyright Year Audit

**Repository:** `ranatalhamajid1/nexagrowth-website`  
**Verified Production Baseline:** `origin/main` @ `c53a975d70167f5a8147d655d2ea580696b19c28` (confirmed via Vercel deployment `dpl_8asx5NWkW5N8PeLsvRM45a1epZRG`, `target: "production"`, `state: "READY"`)  
**Fix Branch:** `fix/dynamic-footer-year`  
**Related Open PR (Left Untouched):** [PR #4 (`fix/tools-footer-year` → `main`)](https://github.com/ranatalhamajid1/nexagrowth-website/pull/4)

---

## 1. Executive Summary

An audit of all source files (`src/`) and static public files (`public/`) on the deployed production branch (`main`) found **75 files** containing hardcoded copyright years (`2025` or `2026`):

| Category | Count | Current Footer Status | Active on Live Site? | Recommended Action |
|---|---:|---|---|---|
| Shared Next.js Footer (`src/components/Footer.tsx`) | 1 | Hardcoded `&copy; 2026` (line 146) | **Yes** — rendered by every active Next.js page (core, services, work, pricing, blog, tools wrappers, legal) | Replace with hydration-safe dynamic calendar year (`useState(2026)` + `useEffect` `new Date().getFullYear()`) |
| Standalone Tool HTML (`public/tools/*.html`) | 50 | 47 hardcoded `2025`, 3 hardcoded `2026` | **Yes** — actively loaded via `src/components/ToolIframe.tsx` (`src="/tools/${slug}.html?theme=...&embed=true"`) and directly reachable at `/tools/<slug>.html` | Update dynamically via the **single shared script** `public/tools/tools.js` (already loaded by **50 / 50** tool pages) |
| Legacy Blog Input HTML (`public/blog/*.html`) | 24 | Hardcoded `© 2026` | **Retired standalone / Build-input only** — `scripts/compile-assets.mjs` strips `<footer>` (line 67) into `src/data/blogData.json`; live `/blog/[slug]` renders React `<Footer />`; excluded from `sitemap.ts` and unreferenced by internal links/iframes | **Excluded** — do not touch retired legacy files unnecessarily |
| Other `public/*.html` (`404.html`, `og-image-generator.html`, `googleac40a7a5d16706a9.html`) | 3 | No copyright string | Retired / internal / verification | **Excluded** (never modify Search Console verification file) |

---

## 2. Detailed Route & File Audit

### 2.1 Active Next.js Routes (100% Served by `src/components/Footer.tsx`)
- **Direct `<Footer />` consumers (26 page files):** `/`, `/about`, `/blog`, `/blog/[slug]` (4 editorial + 24 compiled legacy posts), `/careers`, `/contact`, `/disclaimer`, `/faq`, `/industries`, `/partnership`, `/pricing`, `/privacy`, `/referral`, `/resources`, `/services`, `/services/ai-automation`, `/terms`, `/thank-you`, `/tools`, `/tools/[slug]` (50 tool wrapper pages), `/work`, `/work/[slug]` (case studies), plus legacy redirect stubs (`/portfolio`, `/portfolio/[id]`, `/case-studies`, `/project-request` which 308-redirect in `next.config.ts`).
- **Layout-wrapped `<Footer />` consumers (6 service detail pages):** `/services/ai-agents`, `/services/creative-content`, `/services/ecommerce`, `/services/seo-digital-marketing`, `/services/software-development`, `/services/web-development` — all rendered through `src/components/services/ServiceDetailLayout.tsx`, which imports and renders `<Footer />`.
- **Single copyright occurrence in `src/`:** `src/components/Footer.tsx:146`:
  ```tsx
  <p className="m-0 font-mono">&copy; 2026 NexaGrowth. All rights reserved.</p>
  ```
- **Component boundary:** `src/components/Footer.tsx` is already a `"use client"` component (`line 1`), allowing a clean hydration-safe `useState` + `useEffect` calendar year update without altering the SSR/client boundary or visual markup.

### 2.2 Active Standalone Tool HTML Pages (`public/tools/*.html` — 50 Files)
- **Active integration:** `src/app/tools/[slug]/page.tsx` renders `<ToolIframe slug={slug} title={meta.title} />` for all 50 slugs listed in `src/data/toolsData.json` and `src/app/sitemap.ts`.
- **Iframe loading:** `src/components/ToolIframe.tsx` loads `/tools/${slug}.html?theme=${initialTheme}&embed=true`.
- **Embedded vs. Direct Display:**
  - When embedded via `ToolIframe` (`?embed=true`), `public/tools/tools.js` adds `html.is-embedded`, and `public/tools/tools.css` hides `.tool-footer` (`display: none !important`) so only the parent Next.js `<Footer />` is displayed while `.tool-footer` remains in the iframe DOM.
  - When visited directly at `/tools/<slug>.html` (HTTP 200), `.tool-footer` is fully visible.
- **Shared script verification:** **50 / 50** tool HTML files already load `<script src="tools.js"></script>` at the bottom of `<body>` (`0` missing).
- **Observed footer markup variants across the 50 tool HTML files:**
  1. **30 files** (`&copy; 2025`, compact single-line without links):
     `<footer class="tool-footer"><div class="container"><p>&copy; 2025 NexaGrowth. All rights reserved.</p></div></footer>`
  2. **8 files** (`&copy; 2025`, compact with `.footer-links` — `english-to-roman-urdu.html`, `english-to-urdu.html`, `image-to-pdf.html`, `pdf-merger.html`, `roman-urdu-to-english.html`, `text-translator.html`, `urdu-keyboard.html`, `urdu-to-english.html`)
  3. **6 files** (`&copy; 2025`, multi-line with `.footer-links` — `case-converter.html`, `color-picker.html`, `css-gradient-generator.html`, `meta-tag-generator.html`, `password-generator.html`, `word-counter.html`)
  4. **3 files** (`&copy; 2025` with inline anchor inside `<p>` — `age-calculator.html`, `bmi-calculator.html`, `emi-calculator.html`):
     `<p>&copy; 2025 <a href="../index.html">NexaGrowth</a>. All rights reserved.</p>`
  5. **3 files** (`© 2026`, compact with `.footer-links` — `ai-caption-generator.html`, `qr-code-generator.html`, `slug-generator.html`)
- **Key implementation constraint:** Because 3 calculator tools contain an inline `<a href="../index.html">NexaGrowth</a>` element inside the copyright `<p>`, the shared updater in `public/tools/tools.js` **must update only matching text nodes** (via `TreeWalker`) rather than replacing `p.textContent` or `p.innerHTML`, preserving all child links, classes, and layout intact.

### 2.3 Retired / Unreferenced Legacy HTML Files (Excluded)
- **`public/blog/*.html` (24 files):**
  - Used only at build time by `scripts/compile-assets.mjs` (`compileBlogs()`), which extracts `<main class="blog-content">`, explicitly strips `<footer[\s\S]*?<\/footer>` (line 67), and outputs `src/data/blogData.json`.
  - Live canonical blog routes are Next.js `/blog/[slug]` (`src/app/blog/[slug]/page.tsx`), which render the shared React `<Footer />`.
  - None of `/blog/*.html` are included in `src/app/sitemap.ts`, none are loaded in iframes, and none load a shared site JS file (they load only Google AdSense and gtag.js).
  - **Decision:** Excluded as retired legacy build-input files to avoid modifying 24 unused static HTML files unnecessarily.
- **`public/404.html`, `public/og-image-generator.html`, `public/googleac40a7a5d16706a9.html`:** Contain no copyright year; excluded.

---

## 3. Why PR #4 Is Not Future-Proof

Existing [PR #4](https://github.com/ranatalhamajid1/nexagrowth-website/pull/4) (`fix/tools-footer-year` → `main`) manually replaces `2025` with hardcoded `2026` across 47 individual tool HTML files. While it accurately identified the stale `2025` year in tool files, it has three limitations:
1. **Hardcoded again:** On January 1, 2027, all 50 tool HTML files plus `src/components/Footer.tsx` would become stale again and require another 51-file manual sweep.
2. **Misses the shared Next.js footer:** `src/components/Footer.tsx` remains hardcoded at `2026`.
3. **Unnecessary 47-file churn:** Because 50/50 tool HTML files already load `public/tools/tools.js`, a single shared DOM text-node updater solves all 50 tool pages permanently with zero per-file duplication.

---

## 4. Planned Dynamic Shared Solution

1. **`src/components/Footer.tsx`:** Initialize state with `BASE_COPYRIGHT_YEAR = 2026` so SSR and initial client hydration produce identical markup (zero hydration mismatch even across UTC/local midnight on Dec 31/Jan 1), then synchronize to `new Date().getFullYear()` in `useEffect` (guarded with `>= BASE_COPYRIGHT_YEAR`).
2. **`public/tools/tools.js`:** Add a lightweight, idempotent `DynamicCopyrightYear()` IIFE using `document.createTreeWalker` over `footer` text nodes to replace `/(\u00A9\s*)\d{4}(?!\s*[-–—]\s*\d{4})\b/` with the current calendar year (`Math.max(2026, new Date().getFullYear())`). Preserves all child `<a>` links, prevents year duplication, and handles both immediate execution and `DOMContentLoaded`.
