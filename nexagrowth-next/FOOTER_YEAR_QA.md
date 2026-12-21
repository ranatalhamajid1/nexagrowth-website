# NexaGrowth Dynamic Footer Copyright Year — QA Report

**Branch:** `fix/dynamic-footer-year` (based on verified production branch `origin/main` @ `c53a975d70167f5a8147d655d2ea580696b19c28`)  
**Verification Environment:** Production Next.js build (`npm run build` → `npx next start -p 3099`) tested in clean headless Chromium (`--headless=new --disable-extensions --incognito`) via Chrome DevTools Protocol (CDP).

---

## 1. Build & TypeScript Verification

- **Command:** `npm run build` (`node scripts/compile-assets.mjs && next build`)
- **Result:** **PASS** (exit code `0`)
  - Compiled `24` blog posts into `src/data/blogData.json`
  - Compiled `50` tools into `src/data/toolsData.json`
  - Turbopack production build compiled in `8.8s`
  - TypeScript validation passed in `8.4s` (`0` errors)
  - Static page generation: **`38/38` routes** generated cleanly
- **Whitespace / Patch Hygiene:** `git diff --check` exited `0`

---

## 2. Current Calendar Year Verification (`2026`)

| Test Suite | Scope | Result | Details |
|---|---|---|---|
| **Desktop Next.js Routes (`1440×900`)** | `/`, `/services`, `/services/ai-agents`, `/blog`, `/blog/digital-marketing-strategies-pakistan-2026`, `/tools`, `/tools/qr-code-generator`, `/tools/age-calculator`, `/tools/word-counter`, `/contact` | **10 / 10 PASS** | Every page renders exact `© 2026 NexaGrowth. All rights reserved.`, `0` duplicated years, `0` horizontal overflow |
| **Mobile Next.js Routes (`390×844`, 2x DPR)** | `/`, `/blog/digital-marketing-strategies-pakistan-2026`, `/tools/age-calculator` | **3 / 3 PASS** | Footer visible (`offsetHeight > 0`), exact `© 2026 NexaGrowth. All rights reserved.`, `overflowX = false` |
| **All Standalone Tools via `ToolIframe` (`/tools/<slug>`)** | All `50` tool wrapper routes | **50 / 50 PASS** | Every iframe loaded cleanly (`is-embedded` applied), iframe `.tool-footer` updated to `2026` (`0` showing `2025`), embedded `.tool-footer` remains hidden (`display: none`) so parent Next.js `<Footer />` is never duplicated |
| **All Standalone Tool HTMLs Direct (`/tools/<slug>.html`)** | All `50` static HTML files | **50 / 50 PASS** | Every file resolves to `2026` (`0` remaining `2025`, `0` duplicated years) |
| **Inline Link Preservation** | `age-calculator.html`, `bmi-calculator.html`, `emi-calculator.html` | **3 / 3 PASS** | `TreeWalker` text-node update preserves `<a href="../index.html">NexaGrowth</a>` intact |
| **Tool Interactivity** | `word-counter`, `slug-generator` inside `ToolIframe` | **2 / 2 PASS** | `word-counter` accurately counted `6` words on live input; `slug-generator` produced `dynamic-copyright-year-2027-test` |

---

## 3. Simulated January 1, 2027 Rollover Verification (`2027`)

To verify automatic rollover without manual file edits on January 1, 2027, a CDP `Page.addScriptToEvaluateOnNewDocument` hook mocked `window.Date` to `2027-01-01T12:00:00Z` before page script execution:

| Test Suite | Scope | Result | Details |
|---|---|---|---|
| **Next.js Shared `Footer.tsx`** | All `10` core, service, blog, tool-wrapper, and contact routes | **10 / 10 PASS** | SSR hydrated cleanly with `2026` (zero mismatch), then `useEffect` immediately updated footer to **`© 2027 NexaGrowth. All rights reserved.`** (`0` duplicated years) |
| **Embedded `ToolIframe` DOM** | `/tools/qr-code-generator`, `/tools/age-calculator`, `/tools/word-counter` | **3 / 3 PASS** | Iframe `.tool-footer` updated to **`© 2027 NexaGrowth. All rights reserved.`**; `age-calculator` preserved `link=true` |
| **All Standalone Tool HTMLs Direct (`/tools/<slug>.html`)** | All `50` static HTML files | **50 / 50 PASS** | **`50/50`** updated to `2027` (`0` remaining `2025` or `2026`, `0` duplicated years) |
| **Calculator Inline `<a>` Link in 2027** | `age-calculator.html`, `bmi-calculator.html`, `emi-calculator.html` | **3 / 3 PASS** | All 3 displayed `© 2027 NexaGrowth. All rights reserved.` with `<a href="../index.html">` intact |

---

## 4. Hydration & Console Health

- **React hydration warnings / mismatches:** **`0`** (verified across both `2026` and simulated `2027` rollover runs in clean extension-free Chromium)
- **Console errors (`console.error`):** **`0`**
- **Note on third-party script rejections in offline/localhost headless testing:** 23 generic `Uncaught (in promise) undefined` events from external AdSense/analytics scripts running on `127.0.0.1` were observed and confirmed unrelated to `Footer.tsx` or `tools.js` (zero application errors or React console errors).

---

## 5. Changed Files Scope Check

Only minimal, shared implementation files and documentation were added/modified on `fix/dynamic-footer-year`:
- `src/components/Footer.tsx` (+13/-2 lines)
- `public/tools/tools.js` (+39/-0 lines)
- `FOOTER_YEAR_AUDIT.md` (new)
- `FOOTER_YEAR_QA.md` (new)
- `0` tool HTML files modified individually; `0` retired legacy `public/blog/*.html` files modified.
