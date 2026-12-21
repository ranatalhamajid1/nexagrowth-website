# AI CRAWLER ACCESS & INDEXNOW REPORT

**Date:** 2026-12-21  
**Active Policy File:** [src/app/robots.ts](file:///D:/Marketing%20agency%20web/nexagrowth-next/src/app/robots.ts) (legacy shadowing `public/robots.txt` backed up & removed)  
**Optional AI Directory:** [public/llms.txt](file:///D:/Marketing%20agency%20web/nexagrowth-next/public/llms.txt)

---

## 1. Critical Fix: Removed Shadowing `public/robots.txt` & Unblocked `/_next/static/`

Previously, a static `public/robots.txt` file overrode Next.js's `src/app/robots.ts` and contained `Disallow: /_next/` and `Disallow: /*.json$`. Blocking `/_next/` prevented Googlebot, Bingbot, and AI search crawlers from fetching `/_next/static/*` CSS, font, and JS bundles needed to render pages accurately. Removing `public/robots.txt` enabled `src/app/robots.ts` cleanly and unblocked static rendering assets while keeping `/api/`, `/admin/`, `/private/`, `/design-preview`, and `/thank-you` disallowed.

---

## 2. Crawler Policy Matrix (Purpose-Separated)

| User-Agent | Crawler Role | NexaGrowth Policy | Notes |
| :--- | :--- | :---: | :--- |
| **`Googlebot`** | Google Search & AI Overviews indexing | **Allow `/`** (excl. private paths) | `/_next/static/` unblocked for full rendering |
| **`Bingbot`** | Bing Search & Copilot discovery | **Allow `/`** (excl. private paths) | Feeds Bing + ChatGPT/Copilot index |
| **`OAI-SearchBot`** | ChatGPT Search discovery & citations | **Allow `/`** (excl. private paths) | Distinct from `GPTBot`; explicitly enabled for search discoverability |
| **`PerplexityBot`** | Perplexity search indexing & citations | **Allow `/`** (excl. private paths) | Explicitly enabled |
| **`Claude-SearchBot`** | Claude search discovery | **Allow `/`** (excl. private paths) | Explicitly enabled |
| **`ChatGPT-User`** | User-initiated live browsing fetches | Allowed via `*` default | User-triggered fetch, not automated index crawler |
| **`GPTBot`** | OpenAI foundation-model training | **Explicit independent `Allow /`** (excl. private paths) | Configured in its own `User-Agent: GPTBot` block independently from `OAI-SearchBot`, preserving existing allow preference so training access can be toggled independently without affecting ChatGPT Search |
| **`Mediapartners-Google`** | Google AdSense crawler | **Allow `/`** | Preserved from live production |
| **Preview / Staging (`VERCEL_ENV !== "production"`)** | All crawlers (`*`) | **`Disallow: /`** + `X-Robots-Tag: noindex, nofollow` + `<meta name="robots" content="noindex, nofollow">` | Triple-layered staging protection |

---

## 3. Bing Webmaster Tools & IndexNow Rollout Protocol (Post-Production Only)

- **Why not active yet:** IndexNow must NEVER be triggered on staging URLs or before an approved production deployment.
- **Post-Release Setup Steps (Free, Zero Paid APIs):**
  1. Verify `https://www.nexagrowth.xyz/` in **Bing Webmaster Tools** (using DNS TXT or Google Search Console import) and submit `https://www.nexagrowth.xyz/sitemap.xml`.
  2. Generate a clean 32-char hexadecimal IndexNow key and place `<key>.txt` in `public/` (no secret tokens or env vars required—IndexNow keys are intentionally public domain-ownership proofs).
  3. After approved production releases, submit ONLY newly published or updated canonical `https://www.nexagrowth.xyz/...` URLs (such as `/motion-studio` and new journal articles) to `https://api.indexnow.org/indexnow`.

---

## 4. `/llms.txt` Role Clarification

Published at `https://www.nexagrowth.xyz/llms.txt` (HTTP `200`). Treated strictly as an **optional factual AI-readable directory**—it does **not** improve Google Search rankings, does **not** guarantee AI citations, and never replaces `robots.txt`, XML sitemaps, canonical URLs, or semantic HTML.
