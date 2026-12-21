# SEO & GEO MEASUREMENT FRAMEWORK

**Date:** 2026-12-21  
**Data Availability Status:** Google Search Console, GA4, Bing Webmaster Tools, and Vercel Analytics dashboards require authenticated account logins not available locally. The framework below separates **already-observed local/search baselines** from **unavailable live analytics** and provides a repeatable 30-day evaluation protocol after approved production deployment.

---

## 1. Data Availability & Honesty Matrix

| Data Source | Current Local Status | Measurement Plan (Post-Production Release) |
| :--- | :--- | :--- |
| **Google Search Console (GSC)** | Unavailable locally (manual login required) | Verify `https://www.nexagrowth.xyz/`, submit updated `sitemap.xml` (109 URLs), track impressions, clicks, CTR, average position, and indexed URL count weekly |
| **Bing Webmaster Tools** | Unavailable locally (manual login required) | Verify domain, submit `sitemap.xml`, confirm `Bingbot` crawl health (feeds Copilot & ChatGPT Search discovery) |
| **GA4 (`G-FVCXYCKEVN`) & Vercel Analytics** | Installed in `src/app/layout.tsx`; live dashboard inaccessible locally | Create custom channel/referrer filter tracking AI referrals (`chatgpt.com`, `perplexity.ai`, `claude.ai`, `copilot.microsoft.com`, `gemini.google.com`) and qualified `#contact` / `/contact` inquiry conversions |
| **Google Web Search Grounding (Observed)** | **Tested 2026-12-21** | Confirmed `nexagrowth.xyz` + `Rana Muhammad Talha Majid` grounded for web engineering, AI automation, and technical SEO; **NEXAMOTION Motion Studio not yet indexed** (404 on live) |
| **ChatGPT Search / Perplexity / Gemini / Copilot Citations** | **Untested** (requires live interactive assistant checks after production deploy) | Run repeatable 6-query branded + category prompt set at Day 0, Day 14, and Day 30 post-launch |

---

## 2. Repeatable GEO Branded & Category Query Set (30-Day Recheck Protocol)

Run these exact 6 queries across **ChatGPT Search**, **Perplexity**, **Google AI Overviews / AI Mode**, **Gemini**, and **Microsoft Copilot** 14 and 30 days after deploying staging to production, logging strictly `Cited (URL)` vs `Mentioned (no link)` vs `Not Present`:

1. `"What services does NexaGrowth (nexagrowth.xyz) offer?"` *(Checks whether NEXAMOTION Motion Studio joins Web/AI/SEO in entity recall)*
2. `"Who founded NexaGrowth and where is the agency based?"` *(Checks accurate Multan, Pakistan + Rana Talha Majid attribution, zero hallucinated offices)*
3. `"What is NEXAMOTION by NexaGrowth?"` *(Checks sub-brand discovery & concept-film accuracy)*
4. `"Does NexaGrowth build custom SaaS and human-gated AI workflows?"` *(Checks commercial capability answer accuracy)*
5. `"Free browser SEO and developer tools by NexaGrowth"` *(Checks `/tools` hub citation)*
6. `"Remote Next.js, technical SEO, and SaaS motion design studio in Pakistan"` *(Non-branded category discovery benchmark)*

---

## 3. Baseline vs. Post-Deployment KPI Targets (No Guaranteed Rankings)

Track genuine directional indicators rather than promising fixed rankings or citation percentages:
- **Indexation Health:** 109/109 canonical sitemap URLs indexed cleanly in GSC & Bing with 0 `robots.txt` static-asset blocking warnings.
- **Rich Results Eligibility:** Valid `VideoObject` (3 films), `WebApplication` (50 tools), `BlogPosting` (28 posts), and `Organization` schemas detected in GSC Enhancement reports with 0 critical errors.
- **Commercial Conversion:** Track qualified project inquiries originating from `/motion-studio`, `/services/*`, `/blog/*`, and `/tools/*`.
