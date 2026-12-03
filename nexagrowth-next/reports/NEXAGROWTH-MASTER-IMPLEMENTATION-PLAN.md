# NexaGrowth — Master Implementation Plan

**Audit date:** 2026-11-25
**Project root:** `D:\nexa\Marketing agency web\nexagrowth-next`
**Workspace root:** `D:\nexa` (contains `Marketing agency web/` → `nexagrowth-next/` + `Web Portfolio/`)
**Production:** https://www.nexagrowth.xyz/ (reference only; nothing is deployed from this work)

---

## 1. Existing architecture

| Area | Finding |
| --- | --- |
| Framework | Next.js **16.2.6** (App Router, Turbopack default), React **19.2.4**, TypeScript 5, Tailwind CSS **v4** (`@tailwindcss/postcss`), ESLint 9 flat config |
| Package manager | npm (`package-lock.json`) |
| Dependencies | `lucide-react`, `framer-motion`, `gsap`, `lenis`, `clsx`, `tailwind-merge`, `@vercel/analytics`, `@vercel/speed-insights` (gsap/lenis appear only in legacy, unused components) |
| Image tooling | `sharp 0.34.5` already present in `node_modules` (used by Next) — can generate AVIF/WebP without new packages |
| Build pipeline | `scripts/compile-assets.js` runs before `dev`/`build`: compiles `public/blog/*.html` (24 posts) → `src/data/blogData.json` and `public/tools/*.html` (50 tools) → `src/data/toolsData.json` |
| Hosting | Vercel project `nexagrowth-next` (`.vercel/project.json`). `public/CNAME` and `public/_headers` are leftovers from a static-host era (Vercel ignores `_headers`) |
| Git | `D:\nexa` is **not** a git repository — no version control safety net locally. Recommend initialising/cloning the real repo before large merges |
| Tests | No test script / test runner configured |
| Agent rule | `AGENTS.md`: Next 16 has breaking changes — consult `node_modules/next/dist/docs/` (done: async request APIs, `proxy` instead of `middleware`, image defaults) |

### Routes (src/app)

| Route | Type | State |
| --- | --- | --- |
| `/` | Server | Redesigned earlier (dark-only): Hero, Services accordion, Industries directory |
| `/services`, `/industries`, `/work`, `/about`, `/contact` | Server + `metadata` | Redesigned earlier; mixed hard-coded dark/light surfaces |
| `/portfolio`, `/portfolio/[id]`, `/case-studies` | **Client**, inline `<title>` | Legacy. **Contain fabricated case studies/metrics** (LuxeVibe +340% ROAS, PKR revenue, etc.) |
| `/pricing`, `/project-request`, `/careers`, `/partnership`, `/referral`, `/resources`, `/faq`, `/privacy`, `/terms`, `/disclaimer`, `/thank-you` | Client, inline `<title>` | Legacy styling; no `metadata` export |
| `/blog`, `/blog/[slug]` | Client / Server | Working, 24 posts (Pakistan marketing focus) |
| `/tools`, `/tools/[slug]` | Client / Server | Working, 50 free tools (iframe of `public/tools/*.html`) |
| `/design-preview` | Server | Internal Liquid Glass preview — should be `noindex` |
| `/api/confirm-lead` | Route handler | **Stub** — returns success without sending anything |
| `sitemap.ts`, `robots.ts` | Metadata routes | Use non-www `https://nexagrowth.xyz` |

### Components
- Current system: `Navigation`, `Footer`, `BrandMark` (serif wordmark “NexaGrowth®”), `PageHeader`, `CtaBanner`, `Reveal`, `ContactSection`, `home/*`, `work/WorkGallery`, `liquid-glass/*` + `styles/liquid-glass.css` (light-only glass primitives used by `/design-preview`).
- Theme: `ThemeProvider` (localStorage `ng-theme`, defaults dark, **no OS-preference detection, no pre-paint script**) and an unused `ThemeToggle`.
- Legacy/unused: `Navbar`, `Hero`, `Services`, `Portfolio`, `Testimonials` (fabricated), `Trust`, `PricingPreview`, `CustomCursor`, `CursorGlow`, `PageLoader`, `SmoothScroll`, `MagneticButton`, `FloatingContactWidget`, `ContactForm`, `AboutOrbit`, `AboutFounder`, `TechStack`, `ServiceMarquee`, `BlogToolsPreview`.
- ~600 hard-coded hex colour classes across components → the main obstacle to a real light/dark theme.

## 2. Existing features (preserve)
- 50 client-side tools, 24 blog posts, legal pages, FAQ, pricing, careers/partnership/referral pages.
- Google Analytics `G-FVCXYCKEVN`, Google AdSense `ca-pub-6061397831292993`, `public/ads.txt`, Google site verification file `public/googleac40a7a5d16706a9.html`, Vercel Analytics + Speed Insights.
- Contact form with validation + honest “pending backend” notice + mailto / WhatsApp / copy-brief handoff.
- Redirects for legacy `.html` URLs in `next.config.ts`.
- Cookie notice (stores choice, but analytics load regardless of choice — see risks).

## 3. Existing SEO status

| Check | Local codebase | Production (live fetch) |
| --- | --- | --- |
| Canonical host | `https://nexagrowth.xyz` (non-www) | `nexagrowth.xyz` **301 → `www.nexagrowth.xyz`**, so **www is the canonical host**. Live canonical/OG still point at non-www → mismatch |
| Title / description | Unique on 6 redesigned routes only | “NexaGrowth — Premium Web, SaaS, AI Automation & SEO Agency”; **two** meta descriptions emitted |
| Structured data | Organization + WebSite | Organization (sameAs to unverified `linkedin.com/company/nexagrowth` and `twitter.com/nexagrowth`) + **LocalBusiness with Lahore address/geo/opening hours** while copy says Multan — unverified |
| Sitemap | Dynamic, includes legacy fabricated `/portfolio/*` | 99 URLs incl. fabricated portfolio pages |
| robots | Allows all, blocks `/api/`, `/_next/` | same |
| Headings | Single H1 on redesigned pages | Multiple claims: “95+ PageSpeed guarantee”, “Shopify Partner”, “OpenAI Partner”, “Top-3 Google maps ranking” |
| Legacy pages | inline `<title>` in client components, no canonical | — |

**Conclusion:** production currently publishes unverifiable claims (partner badges, guarantees, case-study metrics, a street-level LocalBusiness). The local codebase has already removed most of these on the redesigned routes; legacy routes still carry them.

## 4. Verified brand & contact information

| Item | Value | Source |
| --- | --- | --- |
| Brand | NexaGrowth (serif wordmark with ®) | Existing code + live site |
| Email | contact@nexagrowth.xyz | Existing code + live site |
| WhatsApp | +92 339 0061165 | Existing code + live site |
| Founder | Rana Muhammad Talha Majid — BS Computer Science (UET Taxila), MERN full-stack developer & AI video editor; Capxa (2024, Shopify storefronts), StreamEdge Digital (2025, web + AI video) | talhamajid.me (founder’s own site) |
| Founder LinkedIn | linkedin.com/in/rana-muhammad-talha-majid-25233228b | Existing code |
| Base | Pakistan (live site names Multan as home base; JSON-LD says Lahore — **conflict, needs confirmation**) | Live site |
| Facebook | facebook.com/share/1CTV6SufHQ/ → resolves to page **“NexaGrwoth”** (typo in the Facebook page name) | Live fetch |
| Instagram | instagram.com/nexa_growthagency/ → HTTP 200 | Live fetch |
| LinkedIn company | linkedin.com/company/112776796/ → HTTP 403 to automated requests (LinkedIn blocks bots; needs manual check in a browser) | Live fetch |

## 5. Portfolio assets (`D:\nexa\Marketing agency web\Web Portfolio`)

| File | Matches | Notes |
| --- | --- | --- |
| `spotter ai.png` (1254², 1.6 MB) | **Spotter AI Route Planner** | Promotional composite (FleetPlanner UI mock + stack strip). Stack shown matches repo |
| `spectraops.png` (1916×988) | **SpectraOps** | Real hero screenshot |
| `UMS Improve (full stack).png` (1919×947) | **University Management System** | Real screenshot of the GitHub Pages site |
| `securebank.png` (1536×1024) | **Secure Banking Lab** | Promotional composite; itself labelled “Educational project — not a real bank” |
| `nexagrowth.png` | NexaGrowth (current production hero) | Not one of the five projects; useful for the About page / internal reference only |
| `AiDevSecops.png` | AI DevSecOps Security Hub | Not in the five requested projects; no live URL. Candidate “additional internal project” |
| `Quiz app.png` | Web Dev QuizMaster | Not requested; small academic build |
| `3d portfolio.mp4`, `To Do list.mp4`, `Weather App.mp4` | Personal portfolio / small apps | Videos (28–42 MB) — **will not be used as page media** (performance rule). A still frame may be extracted if needed |
| — | **Personal Portfolio (talhamajid.me)** | **No screenshot exists.** Plan: capture a real screenshot of the live site with local headless Edge/Chrome; otherwise clean placeholder |

## 6. Project verification (live check 2026-11-25)

| Project | Live URL status | Verified stack (GitHub repo + README) | Honest label |
| --- | --- | --- | --- |
| Spotter AI Route Planner | **200 OK** (Vite SPA on Vercel) | Django + Django REST Framework, React 18 + Vite, Tailwind, Leaflet, React Query; FMCSA HOS engine, route API fallback (OpenRouteService → OSRM → geodesic), log-sheet canvas, PDF/PNG export | Independent full-stack build (internal project) |
| SpectraOps | **503 “Service Suspended”** (Render) | React + TypeScript + Vite frontend, Express (Node.js) backend, admin gateway | Concept website for a fictional cybersecurity brand. Founder’s portfolio lists it as PHP/MySQL; **repo shows TypeScript/Express — repo used as source of truth** |
| University Management System | **200 OK** (GitHub Pages) | HTML, CSS, JavaScript (repo languages). Portfolio mentions PHP/MySQL RBAC, but the public repo/live page contain no PHP | Academic project (front-end on GitHub Pages) |
| Secure Banking Lab | **503 “Service Suspended”** (Render) | MERN: React 19 + Vite, Node.js 20 + Express, MongoDB, JWT + httpOnly cookies, TOTP 2FA, Docker, Playwright tests | Educational project — not a real bank |
| Personal Portfolio | **200 OK** | Next.js, React 19, TypeScript, Tailwind CSS v4 | Founder’s personal site |

> [!] Two of five live links are currently suspended on Render. They will be shown with a visible “Live demo currently offline” state and a link to the public GitHub repository instead of a dead link — until the user restores them.

## 7. Missing integrations
1. **Form delivery backend** — none. `api/confirm-lead` is a stub. Needs a provider (Resend/Postmark/etc.) + API key → requires user approval.
2. **Analytics consent** — GA4 and AdSense load before/independent of the cookie choice. Consent-aware loading (Consent Mode v2) needed for UK/Canada visitors.
3. **Search Console / Bing** — a Google verification file exists; Bing not set up. Sitemap on production points to non-www.
4. **Instagram QR image** — mentioned in the brief but **not found** anywhere in the workspace.
5. **Founder photo** exists (`public/founder-talha.jpg`).
6. Render-hosted demos (SpectraOps, SecureBank) suspended.

## 8. Proposed design system — “Liquid Glass 2.0”

**Concept:** a calm technology studio. Editorial serif headlines carry the personality; glass is used as *instrument panels* that show real work (workflows, product screenshots) — not as wallpaper on every section.

### Colour tokens

| Token | Dark (midnight) | Light (pearl) |
| --- | --- | --- |
| `--bg` canvas | `#070B14` obsidian navy | `#F4F7FB` pearl |
| `--bg-elev` section | `#0B1220` | `#FFFFFF` |
| `--ink` primary text | `#EEF2F8` | `#0B1424` |
| `--ink-2` secondary | `#C3CCDA` | `#2C3A52` |
| `--muted` | `#8E9BB0` | `#56647C` |
| `--line` hairline | `rgba(196,208,228,.12)` silver | `rgba(17,32,60,.10)` |
| `--accent` | `#5B9BFF` restrained electric blue | `#1D5FE0` refined blue |
| atmosphere | navy → blue-grey radial light | icy blue `#DCEAFB`, lavender `#ECE8FA`, silver `#E4E9F1` |
| glass fill | `rgba(16,24,40,.55)` + 1px silver edge | `rgba(255,255,255,.62)` + white inner highlight |

Contrast targets: body text ≥ 7:1, muted ≥ 4.5:1 in both themes (checked during Milestone 5).

### Type
- **Instrument Serif** (400, regular + italic) — display/H1–H3, the wordmark.
- **Inter** (400/500/600) — UI and body. Fluid `clamp()` scale: H1 48→104px, H2 36→64px, body 16–17px, line length ≤ 68ch.

### Components (Milestone 1–2)
`GlassPanel`, `GlassButton` (primary / glass / quiet), `ThemeToggle`, `SiteHeader` (glass nav), `Atmosphere` background, portfolio preview panel, CTA band. `backdrop-filter` only on the nav, hero instrument and small panels; solid fallbacks via `@supports`.

### Background
Fixed, pure-CSS layer: 3 controlled radial lights + faint architectural grid masked to the top of the page + optional static SVG grain at ~3% opacity. No video, no canvas, no animation.

### Motion
One orchestrated hero entrance; theme cross-fade ≤ 250 ms; hover/press feedback only. Everything disabled under `prefers-reduced-motion`.

## 9. Proposed service architecture

```
/services                         overview + decision guide
├── /services/ai-automation       FLAGSHIP (deepest page)
├── /services/ai-agents           agent types, orchestration, guardrails
├── /services/web-development     Next.js / React / redesign / performance
├── /services/software-development  custom apps, dashboards, APIs, SaaS
├── /services/ecommerce           Shopify & storefronts (no partner claims)
├── /services/seo-digital-marketing  technical SEO, content, local SEO (no ranking guarantees)
└── /services/creative-content    video editing, short-form, social creative
/industries                       7 sectors (sections + anchors; no client claims)
/work                             5 verified projects (+ optional AI DevSecOps)
/work/[slug]                      case pages only where repo/README gives enough real detail (Spotter, SecureBank likely)
/about  /contact  /blog (resources hub, content clusters)
```
Search-intent split: *ai-automation* targets “AI automation services / workflow automation / business process automation”; *ai-agents* targets “AI agent development company / custom AI agents”. Legacy `/portfolio` → `/work` and `/project-request` → `/contact` redirects proposed (needs approval because it changes live URLs).

Capability honesty: AI pages describe what *can be scoped and built* (Python/Django, Node/Express, REST APIs, React/Next.js, MongoDB/PostgreSQL/SQLite, LLM provider APIs, workflow tools). Specific agent frameworks/vector DBs are presented as options evaluated per project, not as past production deliveries.

## 10. SEO implementation plan
1. Switch canonical base to **`https://www.nexagrowth.xyz`** in `siteConfig`, `sitemap.ts`, `robots.ts`, metadata (matches the live 301). No DNS/redirect changes.
2. Per-page `metadata` (title, description, canonical, OG/Twitter) for every important route; convert legacy client pages to server wrappers so they can export metadata.
3. JSON-LD: `Organization` (truthful sameAs: Facebook, Instagram, LinkedIn company once verified), `WebSite`, `Service` per service page, `BreadcrumbList`, `Person` (founder), `Article` for blog posts. Remove `LocalBusiness` street/geo/hours unless confirmed. No ratings/reviews/FAQ rich-result markup.
4. Sitemap: remove fabricated `/portfolio/*`, add service/industry/work pages; `noindex` `/design-preview` and `/thank-you`.
5. Prevent preview indexing: `robots: noindex` when `VERCEL_ENV !== "production"`.
6. Keyword map + content clusters → `reports/SEO-KEYWORD-MAP.md`.
7. Performance: AVIF/WebP via `sharp`, `next/image` sizes, lazy below the fold, trim client components, drop unused gsap/lenis code paths.

## 11. Milestones

| # | Scope | Status |
| --- | --- | --- |
| 1 | Audit, tokens, dark/light theme (no flash, OS preference, persistence), glass nav, atmosphere background, new hero | **in progress** |
| 2 | “What We Build” portfolio (optimised screenshots), services overview, AI Automation flagship | pending review of M1 |
| 3 | Remaining service pages, industries, work + case studies | pending |
| 4 | About, contact, socials, footer | pending |
| 5 | SEO, performance, accessibility, regression + responsive QA, delivery report | pending |

## 12. Risks & dependencies

| Risk | Impact | Mitigation |
| --- | --- | --- |
| No git repo locally | Hard to review/revert changes | Ask user to place project under version control before Milestone 3 |
| Two project demos suspended | Broken links / credibility | Offline state + GitHub links; user to restore Render services |
| Conflicting stack claims (SpectraOps, UMS) | Inaccurate portfolio | Use repo evidence; flag for user confirmation |
| City conflict (Multan vs Lahore) | Wrong entity data | Omit city from structured data until confirmed |
| Facebook page named “NexaGrwoth” | Brand-entity inconsistency | User should rename the Facebook page |
| LinkedIn company page unverifiable by bot | sameAs accuracy | Manual browser check by user |
| Legacy pages with fabricated metrics remain live | Credibility/legal | Propose removal/redirect in M3 (needs approval) |
| Analytics without consent gating | UK/CA privacy compliance | Consent-aware loading in M5 (no new IDs) |
| Google Fonts fetched at build | Offline builds fail | Acceptable on Vercel; note in report |
| ~600 hard-coded colours | Theme gaps on legacy pages | Token migration page-by-page across M1–M4; legacy pages map to `--bg/--fg` variables |

## 13. Requires user approval
- Installing any package (none planned).
- Form delivery provider + credentials.
- Redirecting/removing legacy fabricated pages (`/portfolio/*`, `/case-studies`).
- Consent Mode changes to existing GA/AdSense.
- Any deployment, DNS, Git commit/push.
