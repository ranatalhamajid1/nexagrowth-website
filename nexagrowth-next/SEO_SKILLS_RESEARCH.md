# SEO, AEO & GEO SKILLS RESEARCH — SECURITY & METHODOLOGY REVIEW

**Date:** 2026-12-21  
**Audit Policy:** Read-only repository inspection via raw GitHub files and Atom commit feeds. Zero remote install scripts executed, zero global packages installed, zero paid API keys used, zero credentials transmitted externally.

---

## 1. Repository Security & Compatibility Matrix

| Repository | License | Latest Observed Commit | Runtime / Dependencies | Windows / Antigravity Compatibility | Decision |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **[AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo)** (v3.0.0) | **MIT** | `f599db7b` (2026-12-16) — *Follow the announced DataForSEO price changes by date (#611)* | Python >=3.11 (`beautifulsoup4`, `requests`, `lxml`, `playwright`, `trafilatura`, `htmldate`, `weasyprint`, optional Google/DataForSEO) | Core skill markdown files already adapted locally in `claude-seo-core` plugin; Python runtime & Claude-specific installer (`install.sh`/`install.ps1`) **not executed** per security policy | Adopted methodology (honest verified-facts gate, Google AI Optimization primary source framing, schema/CWV/GEO/agentic audit criteria); executed checks locally via Node.js + clean Chromium |
| **[TheSmokeDev/geo-skills](https://github.com/TheSmokeDev/geo-skills)** (`geoskills` v0.1.1) | **MIT** | `35810d3e` (2026-09-03) — *chore: prepare geo-skills v0.1.1 discovery release (#9)* | Python >=3.10 (`PyYAML>=6.0`, optional `requests`, `beautifulsoup4`, `lxml`, `reportlab`) | Portable Agent Skills (`geo`, `geo-audit`, `geo-citability`, `geo-crawlers`, Bing/IndexNow, entity clarity); CLI not installed globally per zero-unapproved-install rule | Adopted GEO scoring criteria (AI citability, crawler policy separation, brand entity consistency, Bing/IndexNow rollout protocol) |
| **[Spirizeon/agentic-aeo-skills](https://github.com/Spirizeon/agentic-aeo-skills)** | **MIT** | `f9c1d648` (2026-04-16) — *Create LICENSE* | Markdown skills (`aeo-audit`, `aeo-benchmark`, `ai-traffic-detector`, `llms-txt-checker`, `token-counter`) + Python helper scripts | README explicitly lists Google Gemini / Antigravity compatibility; **important distinction:** targets AI *coding agents* (`llms.txt`, `AGENTS.md`, `skill.md`, token efficiency), NOT a replacement for customer-facing answer engines (ChatGPT Search, Google AI Overviews, Perplexity) | Adopted `llms.txt` v1.1.1 formatting & clean semantic HTML parsability; separated coding-agent readiness from consumer answer-engine AEO |

---

## 2. Key Methodological Principles Applied to NexaGrowth

1. **Google Primary Source Priority (`claude-seo` `seo-geo`):** Generative search visibility builds on SEO fundamentals (crawlable server-rendered HTML, factual clarity, clean schema, E-E-A-T). `/llms.txt` is treated strictly as an optional AI-discovery directory—never misrepresented as a Google ranking signal.
2. **Verified-Facts Honesty Gate:** Never fabricate traffic numbers, keyword search volumes, competition scores, backlinks, domain authority, client reviews, `aggregateRating`, upload dates, or physical overseas offices.
3. **Crawler Role Separation (`geo-skills` + `claude-seo`):** Distinguish search-discovery bots (`OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`, `Googlebot`, `Bingbot`) from foundation-model training bots (`GPTBot`) and user-triggered fetchers (`ChatGPT-User`).
4. **Consumer AEO vs. Coding-Agent AEO (`agentic-aeo-skills`):** Pair human-readable, answer-first FAQs and definitions for ChatGPT Search / Google AI Overviews / Perplexity with clean machine-readable `/llms.txt`, `robots.txt`, and server-rendered markup for AI agents.
