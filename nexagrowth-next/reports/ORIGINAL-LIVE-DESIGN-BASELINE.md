# NexaGrowth — Original Live Design Baseline & Safe Rollback Audit

- **Date:** 2026-12-03
- **Authoritative Live Reference:** `https://www.nexagrowth.xyz/`
- **Matched Git Production Commit:** `3b15f88` (`HEAD -> main, origin/main, master` — *"feat: default to dark theme, add adaptive light/dark colors across all pages, remove unused floating WhatsApp button, and add marquee loops to tech stack and partner logos"*)
- **Live Screenshots Captured:** `scratch/live_baseline/` (`01_live_home_hero.png` through `08_live_home_band_7.png`, `live_services.png`, `live_portfolio.png`)

---

## 1. Original Live Design Characteristics (`https://www.nexagrowth.xyz/`)

1. **Brand Identity & Visual Atmosphere:**
   - **Dark Default Theme:** Deep midnight navy-obsidian (`#030712` ground, `#07111F` mid-surface), crisp off-white foreground (`#f9fafb`), luminous cyan-teal primary accent (`#06b6d4` / `#0891b2`), warm amber-gold secondary accent (`#f59e0b`), frosted translucent dark glass cards (`rgba(11, 18, 32, 0.6)` with `rgba(255, 255, 255, 0.08)` borders and subtle 135° gradient glass border sheen).
   - **Light Theme:** Crisp light slate (`#F8FAFC` ground, `#FFFFFF` mid-surface), deep navy ink (`#0F172A`), sky-cerulean accent (`#0ea5e9` / `#0284c7`), warm amber accent (`#d97706`), frosted white glass (`rgba(255, 255, 255, 0.75)`).
   - **Atmospheric Backdrop:** Full-bleed night-cityscape ambient video/image backdrop (`<Background />` + `.video-bg`) behind the hero and atmospheric sections.
2. **Original Typography:**
   - **Display / Headings:** `Instrument Serif` (regular + italic emphasis in headlines, e.g., *"We build software."* / *"We scale your growth."*).
   - **Body / UI:** `Inter` (`font-sans`), crisp uppercase tracked eyebrows inside pill badges (`PAKISTAN'S TECHNOLOGY & GROWTH PARTNER`, `VERIFIED TRUST LAYER`, `OUR SERVICE ARCHITECTURE`).
3. **Original Navigation (`Navigation.tsx` at `3b15f88`):**
   - Left: `NexaGrowth.` serif brand mark.
   - Center: 8 links (`Services`, `Work`, `Case Studies`, `Pricing`, `Resources`, `Tools`, `About`, `Contact`).
   - Right: Circular Dark/Light theme toggle + pill outline `Get Free Audit` CTA.
4. **Original Homepage Structure (`src/app/page.tsx` at `3b15f88`):**
   - Centered Hero with night-city backdrop, teal pill eyebrow, 2-line `Instrument Serif` headline, lead paragraph, dual pill CTAs (`Get Free Growth Audit →` solid white pill + `See Selected Works` dark glass pill), and 3 subtle bottom feature cards (`50+ Free Tools`, `Nationwide Reach`, `95+ PageSpeed`).
   - `Trust` section (Verified Trust Layer, partner/tech ecosystem marquee, 3 commitment cards, 4-stage process).
   - Nationwide Reach interactive city showcase (`Multan`, `Lahore`, `Karachi`, `Islamabad`).
   - `Services` section (`Core capabilities designed to scale modern growth companies.` — 2×2 glass cards: Web Development, SaaS Development, AI Automation, SEO Growth).
   - `Portfolio` section (filterable wide rounded-3xl glass case study cards with target deliverables box).
   - `TechStack`, `PricingPreview`, `Testimonials`, `AboutFounder` + `AboutOrbit`, `BlogToolsPreview`, `ContactForm`, `FloatingContactWidget`, `CookieConsent`, and `Footer`.

---

## 2. Visual Differences Introduced by Recent Redesign Experiments

| Area | Original Live (`3b15f88`) | Recent Experimental Redesign (To Revert) |
|---|---|---|
| Visual Theme | Deep midnight `#030712` + cyan-teal `#06b6d4` + warm gold `#f59e0b` + frosted glass + night-city `<Background />` | Carbon Drafting Room `#0E0E0D` / Noir Graphite `#07080A` + Signal Terracotta / Champagne Gold + flat hairline boxes |
| Hero Layout | Centered full-bleed night-cityscape hero with 2-line `Instrument Serif` headline, dual pill CTAs, and 3 highlight cards | Asymmetric 5/7 editorial spread with static screenshot card |
| Navigation | 8 centered links (`Services`, `Work`, `Case Studies`, `Pricing`, `Resources`, `Tools`, `About`, `Contact`) + `Get Free Audit` | 6 links + `Engineering Studio` subtitle + `Start a Project` |
| Homepage Sections | `Hero` + `Trust` + Nationwide Cities + `Services` + `Portfolio` + `TechStack` + `PricingPreview` + `Testimonials` + `AboutFounder` + `BlogToolsPreview` + `ContactForm` | Replaced entirely by `src/components/home/*` editorial sections |
| Secondary Pages | Original glass cards + `<Background />` on `/services`, `/about`, `/blog`, `/faq`, `/tools`, `/tools/[slug]` | Replaced with flat hairline layouts and removed `<Background />` |
| Private Route | None | Added `src/app/design-preview/` and `src/styles/studio-preview.css` |

---

## 3. Safe Restoration & Preservation Plan (Phase 7 Compliance)

### A. Strictly Preserved (Security, Dependencies, Tools, Blogs, SEO — NOT Reverted)
- `package.json`, `package-lock.json` (`next@16.4.6`, `eslint-config-next@16.4.6`, `react@19.2.4`, `sanitize-html@2.18.2`, `@types/sanitize-html@2.16.2`, `0` npm vulnerabilities)
- `next.config.ts` (OWASP HTTP headers, strict CSP + 4-CDN scoped tool CSP)
- `scripts/compile-assets.mjs` (ESM compiler for 24 blog posts + 50 tools)
- `src/lib/legacyHtmlSanitizer.ts`, `src/lib/security.ts`, `src/lib/rateLimit.ts`, `src/lib/siteConfig.ts`, `src/lib/portfolioProjects.ts`, `src/lib/editorialArticles.ts`
- `src/app/api/confirm-lead/route.ts` (hardened `415`/`413`/`400`/`501`/`429` + `no-store` + rightmost IP extraction)
- `public/tools/qr-code-generator.html` & `src/components/ToolIframe.tsx` (instant Dark/Light `postMessage` sync + slug validation + sandbox)
- `src/app/robots.ts`, `public/robots.txt`, `src/app/sitemap.ts`, `src/components/seo/JsonLd.tsx`, route `layout.tsx` metadata files
- `src/components/ScrollProgress.tsx` (reduced-motion hydration-safe)
- `src/app/blog/[slug]/page.tsx` (`sanitizeLegacyHtml` parser-based XSS protection + `Article` JSON-LD)
- All SEO service & work routes (`/services/ai-automation`, `/services/ai-agents`, `/services/web-development`, `/services/software-development`, `/services/ecommerce`, `/services/seo-digital-marketing`, `/services/creative-content`, `/industries`, `/work`, `/work/[slug]`, `/contact`) — retained and visually harmonized to the restored NexaGrowth midnight-glass identity.

### B. Restored to Original Live Identity (`3b15f88`) & Professionally Enhanced
- `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`
- `src/components/Navigation.tsx`, `src/components/Footer.tsx`, `src/components/Background.tsx`, `src/components/CookieConsent.tsx`, `src/components/FloatingContactWidget.tsx`, `src/components/ThemeToggle.tsx`, `src/components/ContactForm.tsx`, `src/components/Hero.tsx`, `src/components/Trust.tsx`, `src/components/Services.tsx`, `src/components/Portfolio.tsx`, `src/components/AboutFounder.tsx`, `src/components/BlogToolsPreview.tsx`
- `src/app/services/page.tsx`, `src/app/about/page.tsx`, `src/app/blog/page.tsx`, `src/app/faq/page.tsx`, `src/app/tools/page.tsx`, `src/app/tools/[slug]/page.tsx`, `src/components/AddressBar.tsx`
- Removed experimental `src/app/design-preview/` and `src/styles/studio-preview.css`.

---

## 4. Proposed Phase 3A Premium Palette Refinement (Building on Original Brand)

Rather than replacing NexaGrowth's recognizable midnight + cyan-teal + warm gold identity, we refine its exact shades for executive contrast, richer depth, and WCAG AA/AAA readability in both themes:

- **Dark Mode (Refined Midnight Sapphire & Luminous Teal-Cyan + Champagne Gold):**
  - Ground `#040814` (deeper sapphire-obsidian, richer than flat `#030712`)
  - Mid Surface `#0A1224` · Elevated `#111C35`
  - Foreground `#F8FAFC` · Secondary `#CBD5E1` · Muted `#94A3B8` (improved from `#9ca3af` / `#4b5563` for crisp AA contrast)
  - Primary Accent `#14B8A6` / `#22D3EE` (refined luminous cyan-teal — stays unmistakably NexaGrowth, less harsh neon)
  - Secondary Accent `#E5B567` (refined brushed champagne gold replacing harsh `#f59e0b`)
  - Glass Surface `rgba(10, 18, 36, 0.72)` with crisp top specular edge `rgba(255, 255, 255, 0.10)`
- **Light Mode (Refined Architectural Ice & Deep Ocean Teal + Burnished Amber):**
  - Ground `#F7FAFC` · Surface `#FFFFFF` · Elevated `#EEF3F8`
  - Foreground `#0B1324` · Secondary `#334155` · Muted `#475569`
  - Primary Accent `#0284C7` / `#0D9488` (`>= 4.5:1` contrast on white/alabaster)
  - Secondary Accent `#B45309` (refined burnished amber)
  - Glass Surface `rgba(255, 255, 255, 0.86)` with crisp slate borders `rgba(15, 23, 42, 0.10)`
