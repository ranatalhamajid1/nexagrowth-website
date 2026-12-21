# SEO BASELINE AUDIT — LIVE PRODUCTION VS. STAGING

**Date:** 2026-12-21  
**Live Production Baseline Verified:** `https://www.nexagrowth.xyz/` (`origin/main` commit `c53a975`)  
**Preferred Host Redirect Check:** `https://nexagrowth.xyz/` → HTTP **308 Permanent Redirect** → **`https://www.nexagrowth.xyz/`**  
**Analytics / GSC Limitation:** Google Search Console, GA4, and Bing Webmaster Tools API credentials are not connected in this local workspace. All baseline metrics below are direct empirical HTTP/HTML/DOM measurements; zero traffic, CTR, ranking, or search-volume figures are invented.

---

## 1. Complete URL Inventory (109 Canonical Indexable Routes on Staging)

| Route Group | Live Count (`origin/main`) | Staging Count | Status |
| :--- | :---: | :---: | :--- |
| Core Agency Pages (`/`, `/services`, `/work`, `/industries`, `/pricing`, `/faq`, `/about`, `/contact`, `/blog`, `/tools`, `/resources`, `/careers`, `/partnership`, `/referral`, `/privacy`, `/terms`, `/disclaimer`) | 17 | 17 | Live + Staging |
| Dedicated Service Pillars (`/services/ai-automation`, `/ai-agents`, `/web-development`, `/software-development`, `/ecommerce`, `/seo-digital-marketing`, `/creative-content`) | 7 | 7 | Live + Staging |
| **Motion Studio (NEXAMOTION)** (`/motion-studio`, `/motion-studio/flowtask`, `/motion-studio/pulsesync`, `/motion-studio/brand-reveal`) | 0 (404 on live) | **4** | **New on Staging** |
| Verified Work Case Studies (`/work/spotter-ai-route-planner`, `/work/spectraops`, `/work/secure-banking-lab`) | 3 | 3 | Live + Staging |
| Editorial & Legacy Journal Articles (`/blog/[slug]`) | 28 | 28 | Live + Staging |
| Free Browser Utilities (`/tools/[slug]`) | 50 | 50 | Live + Staging |
| **Total Canonical Sitemap URLs** | **105** | **109** | Verified HTTP 200 |

*(Excluded correctly from sitemap: `/thank-you` `noindex`, `/portfolio` / `/case-studies` / `/project-request` legacy redirects, `/api/*`.)*

---

## 2. Critical & High-Impact Baseline Findings Discovered

| # | Severity | Area | Observed Baseline Defect | Impact |
| :---: | :---: | :--- | :--- | :--- |
| **1** | **CRITICAL** | `public/robots.txt` shadowing `src/app/robots.ts` | Legacy static `public/robots.txt` existed and contained `Disallow: /_next/` and `Disallow: /*.json$`. It completely shadowed Next.js `src/app/robots.ts`! | Blocked Googlebot/Bingbot from fetching `/_next/static/*` JS/CSS rendering bundles AND bypassed `robots.ts` preview-environment `Disallow: /` safety! |
| **2** | **HIGH** | All 50 `/tools/[slug]` titles | `tools/[slug]/page.tsx` appended `| NexaGrowth` inside a page inheriting `RootLayout`'s `template: "%s | NexaGrowth"`, creating double `| NexaGrowth | NexaGrowth` titles across 50 URLs. | Truncated SERP titles and brand repetition across 46% of indexed URLs. |
| **3** | **HIGH** | `services/layout.tsx` title template | `services/layout.tsx` exported a plain string `title`, overriding RootLayout's template so child `/services/*` pages lacked `| NexaGrowth` on live production. | Inconsistent SERP branding on all 7 commercial service landing pages. |
| **4** | **HIGH** | `sitemap.ts` `<lastmod>` | Used `const now = new Date().toISOString()` on every single URL (105+ identical runtime timestamps). | Search engines ignore uniformly fabricated `<lastmod>` timestamps. |
| **5** | **HIGH** | Duplicate Twitter Cards & Square OG Images | 29+ pages defined `openGraph` without `twitter`, inheriting RootLayout's homepage Twitter title; service/blog/tools/contact pages used 800×800 `/logo.png` instead of 1200×630 `/opengraph-image`. | Poor social sharing previews and duplicate Twitter titles across routes. |
| **6** | **HIGH** | Motion Studio Schema & OG Poster | `/motion-studio` lacked `VideoObject` JSON-LD for all 3 exported WebM films and referenced a non-existent `/motion-studio/flowtask_thumb.png` OG path (actual file: `/motion-studio/thumbnails/flowtask_thumb.png`). | Missed video rich-result eligibility and broken social preview image. |
| **7** | **MEDIUM** | Over-length Titles & Descriptions | Live `/blog` title was 86 chars, `/faq` 81 chars, `/tools` 79 chars; `/industries` meta description was 209 chars. | SERP truncation on key hub pages. |
| **8** | **MEDIUM** | AI Discovery & Entity Gaps | `/llms.txt` returned 404; `robots.txt` lacked explicit AI search crawler directives (`OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`); global `Organization` JSON-LD lacked NEXAMOTION Motion Studio, Pakistan address country (`PK`), and Australia remote coverage. | Incomplete AI-search and GEO entity representation. |
| **9** | **MEDIUM** | Internal Linking Isolation | 50 `/tools/[slug]` pages had only a "Back to Free Tools Hub" link—no contextual links to related guides, Technical SEO, Web Engineering, or Motion Studio; `/blog/[slug]` sidebar omitted Motion Studio and Free Tools. | Weak PageRank flow from high-utility browser tools to commercial services. |
