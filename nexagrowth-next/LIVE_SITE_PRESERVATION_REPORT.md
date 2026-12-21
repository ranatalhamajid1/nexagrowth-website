# LIVE SITE PRESERVATION REPORT — NEXAGROWTH (`nexagrowth.xyz`)

**Date:** 2026-12-21  
**Active Staging Branch:** `staging/unified-agency-motion-studio`  
**Production Branches Untouched:** `origin/main` (`c53a975`), local `master` (`08ed566`)  
**Backup Snapshot:** `C:\Users\talha\.gemini\antigravity\brain\696e531b-114f-40b4-8958-2ff2a7b89bc3\scratch\staging_backup_pre_live_sync`

---

## 1. Live Production Source Discovery

Live browser inspection of `https://www.nexagrowth.xyz/` paired with `git fetch --all` established that the actual live production website is **not** local `master` (`08ed566`), but **`origin/main` commit `c53a975`**:

> `c53a975 — feat: unslop tri-style redesign, 60fps 3D motion & glassmorphism, dark/light parity, and technical SEO`

Prior to syncing `nexagrowth-next/` on `staging/unified-agency-motion-studio` to `origin/main` (`c53a975`), all staging source files were backed up to `staging_backup_pre_live_sync`. Obsolete `master`-only artifacts (`src/app/authors/talha-majid/page.tsx`, `src/lib/seo.tsx`, `scripts/compile-assets.js`, and earlier full-width banner components `Hero3DBannerSlot.tsx` / `NexaGrowth3DEcosystem.tsx`) were cleanly removed so the staging codebase mirrors live production with zero stale routes or conflicts.

---

## 2. Exact Live Elements Preserved

| Live Website Area | Preserved Verbatim From `origin/main` (`c53a975`) | Staging Enhancement Applied |
| :--- | :--- | :--- |
| **Primary Navigation** | `Services`, `Work`, `Industries`, `Pricing`, `Journal`, `Tools`, `About`, `Dark/Light` toggle, `Request audit` CTA | Added prominent **`Motion Studio`** (`/motion-studio`) link with Signal Vermilion indicator dot in desktop & mobile drawer |
| **Hero Left Column** | Eyebrow (`Web engineering · AI workflows · Technical SEO`), H1 (`Custom web software, guarded AI workflows, and technical SEO`), subheadline, `#contact` primary CTA, `/work` secondary CTA, 3 stat cards (`PageSpeed target 95+`, `Free tools hub 50+`, `Delivery regions 05`) | Upgraded magnetic spring physics (`MagneticAction strength={0.28} maxPull={16}`) & arrow translation on `Request diagnostic audit` while keeping exact `#contact` destination |
| **Hero Right Showcase** | `lg:col-span-5` `Tilt3DCard` container, `aspect-[16/11]` stage, floating frosted glass caption linking to `/services/*`, 4 bottom selector tabs (`Web & SaaS`, `AI Workflows`, `Creative & SEO`, `E-Commerce`) | Replaced static-only frame with lazy-loaded **interactive 4-mode 3D Digital Ecosystem** (`Hero3DEcosystemCanvas.tsx`), preserving live `/images/concepts/*.jpg` as instant SSR/no-canvas poster fallback |
| **Homepage Section Order (10 Bands)** | `01 Hero` → `02 Services` → `03 Portfolio (7-card 3D deck)` → `04 Trust` → `05 HomeInteractive (Markets + 50 Tools)` → `06 About (Founder, Cases, Journal, FAQ)` → `07 PricingPreview` → `08 Testimonials` → `09 TechStack` → `10 ContactForm` | 100% preserved in exact live order, copy, and tri-style material system (`band-avionics`, `band-notebook`, `band-field-guide`) |
| **Footer & Sitemap** | All 4 footer columns, legal links, scroll-to-top button, and all canonical live sitemap URLs | Added **`Motion Studio (NexaMotion)`** (`/motion-studio`) under Footer Services and added `/motion-studio` + 3 film URLs to `src/app/sitemap.ts` |
| **Existing Tools, Blog & Forms** | 50 free browser tools (`compile-assets.mjs` → `toolsData.json`), 24 journal posts (`blogData.json`), `/api/confirm-lead`, `CookieConsent`, `FloatingContactWidget`, `ThemeProvider`, Vercel Analytics | 100% preserved and verified HTTP 200 in production build |

---

## 3. Side-by-Side Visual Verification

- **Original Live Capture (`1440×900`):** `01_original_live_site_1440x900.png`
- **Updated Staging Capture (`1440×900`):** `02_staging_homepage_1440x900.png`

Visual comparison confirms that the left hero typography, spacing, magnetic CTA styling, 3 stat cards, and navigation hierarchy match the live production website while cleanly integrating **`Motion Studio`** in the header and the interactive 3D Digital Ecosystem inside the right-side showcase frame.
