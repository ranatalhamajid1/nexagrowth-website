# STRUCTURED DATA & KNOWLEDGE GRAPH REPORT

**Date:** 2026-12-21  
**Validation Result:** **306 / 306 JSON-LD `<script type="application/ld+json">` blocks parsed cleanly across all 109 canonical URLs (`0` JSON parse errors, `0` fake ratings/reviews, `0` fabricated or residential addresses).**

---

## 1. Schema Inventory Detected Across Staging (`109` URLs)

| Schema `@type` | Pages Present | Key Implementation Location | Entity Relationships & Factual Integrity |
| :--- | :---: | :--- | :--- |
| **`Organization`** | 109 | `src/app/layout.tsx` (`@id: #organization`) | Linked to `#founder`, verified `sameAs` profiles, `knowsAbout` (incl. Motion Studio / SaaS Launch Videos / UI Motion), reconciled 5-country remote `areaServed` (USA, UK, CA, UAE, PK); omits residential/unverified `PostalAddress` |
| **`ProfessionalService`** | 109 | `src/app/layout.tsx` (`@id: #service`) | Linked to `#organization`, `hasOfferCatalog` listing all 5 core agency pillars + **NEXAMOTION Motion Studio** (`/motion-studio`), reconciled 5-country `areaServed`, zero implied physical office |
| **`WebSite`** | 109 | `src/app/layout.tsx` (`@id: #website`) | Canonical URL `https://www.nexagrowth.xyz/`, `inLanguage: "en"`, publisher `#organization` |
| **`BreadcrumbList`** | 97 | `src/components/seo/JsonLd.tsx`, `/tools/[slug]`, `/blog/[slug]`, `/motion-studio/*`, `/services/*`, `/work/*`, `/about`, `/contact`, `/industries` | Exact canonical hierarchy (`Home → Division → Page`) |
| **`WebApplication`** | 50 | `src/app/tools/[slug]/page.tsx` | All 50 free browser utilities (`price: "0"`, `priceCurrency: "USD"`, `operatingSystem: "All"`, publisher `#organization`) |
| **`BlogPosting`** | 28 | `src/app/blog/[slug]/page.tsx` | Upgraded from generic `Article`; includes `mainEntityOfPage`, `image`, `articleSection`, `datePublished`/`dateModified` parsed from real article dates, and author `@id: #founder` |
| **`Service`** | 8 | 7 `/services/*` pages + `/motion-studio` | Distinct `serviceType`, `provider: #organization`, and reconciled 5-country remote `areaServed` |
| **`VideoObject`** | 6 (3 on `/motion-studio` + 1 per `/motion-studio/[slug]`) | `src/components/seo/JsonLd.tsx`, `src/app/motion-studio/page.tsx`, `[slug]/page.tsx` | Real exported WebM URLs, real 1920×1080 PNG posters, exact ISO 8601 durations (`PT20S`, `PT20S`, `PT15S`), `encodingFormat: "video/webm"`, verified export date `2026-12-21`, honest concept/agency film descriptions |
| **`FAQPage`** *(Legacy Semantic Only)* | 2 | `/` and `/faq` *(preserved from `origin/main`; omitted on `/motion-studio`)* | **Google discontinued FAQ rich results in May 2026.** Visible FAQs are kept for users; `FAQPage` JSON-LD is not claimed to generate Google FAQ rich results or special AI visibility |
| **`SoftwareApplication`** | 3 | `src/app/work/[slug]/page.tsx` | Verified full-stack builds (`Spotter AI`, `SpectraOps`, `Secure Banking Lab`) linked to `creator: #organization` |
| **`AboutPage`** & **`Person`** | 1 each | `src/app/about/page.tsx` | Links `AboutPage.mainEntity` → `#organization` and `#founder` (`Rana Muhammad Talha Majid`) → `worksFor: #organization` |
| **`Blog`** | 1 | `src/app/blog/page.tsx` | Preserved from live production |

---

## 2. Schema Integrity Guardrails Verified

- **Zero fake `AggregateRating` or `Review` schema:** No unverified star ratings or fabricated client reviews injected anywhere.
- **Zero fake or unverified physical addresses:** No personal residential address, street address, or unverified registered office (`PostalAddress`) is emitted in `Organization` or `ProfessionalService`; only the 5 genuinely supported remote countries appear under `areaServed`.
- **Safe JSON-LD escaping:** Every block passes through `safeJsonLd()` preventing `</script>` XSS injection.
- **Post-Deployment Check:** Validate live production URLs in Google Rich Results Test (`search.google.com/test/rich-results`) and Schema Markup Validator (`validator.schema.org`) after approved release.
