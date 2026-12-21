import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Info } from "lucide-react";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import PageHeader from "../../components/PageHeader";
import CtaBanner from "../../components/CtaBanner";
import { JsonLd, buildBreadcrumbSchema } from "../../components/seo/JsonLd";
import { SITE_CONFIG } from "../../lib/siteConfig";

export const metadata: Metadata = {
  title: "Industries — AI Automation, Web & SEO Solutions by Sector",
  description:
    "How NexaGrowth builds AI workflows, Next.js web platforms, Shopify storefronts, and technical SEO for healthcare, real estate, e-commerce, and B2B startups.",
  alternates: {
    canonical: `${SITE_CONFIG.brand.domain}/industries`,
  },
  openGraph: {
    title: "Industries We Serve — AI, Web & SEO Solutions | NexaGrowth",
    description:
      "Practical digital architecture, AI workflow automation, and search foundations tailored to seven core industries.",
    url: `${SITE_CONFIG.brand.domain}/industries`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "NexaGrowth Industries Served" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Industries We Serve — AI, Web & SEO Solutions | NexaGrowth",
    description:
      "Practical digital architecture, AI workflow automation, and search foundations tailored to seven core industries.",
    images: ["/opengraph-image"],
  },
};

const INDUSTRY_PROFILES = [
  {
    id: "healthcare",
    number: "01",
    name: "Healthcare",
    summary:
      "Clarity, accessibility, and trustworthy patient communication matter most. We design clean clinic and healthcare websites paired with structured appointment and enquiry workflows.",
    solutions: [
      { label: "Website development", detail: "Accessible, mobile-first service and practitioner directories." },
      { label: "Appointment workflows", detail: "Streamlined booking request and intake pathways." },
      { label: "Patient enquiry automation", detail: "Grounded FAQ assistants for clinic hours, services, and triage routing." },
      { label: "Information management", detail: "Organized content architecture and local search visibility." },
    ],
    serviceLinks: [
      { label: "Web Development", href: "/services/web-development" },
      { label: "AI Automation", href: "/services/ai-automation" },
      { label: "SEO & Marketing", href: "/services/seo-digital-marketing" },
    ],
  },
  {
    id: "real-estate",
    number: "02",
    name: "Real Estate",
    summary:
      "Property buyers expect fast browsing and prompt responses. We build structured listing platforms and AI-assisted lead qualification workflows connected to your CRM.",
    solutions: [
      { label: "Property listing websites", detail: "Fast search, neighborhood pages, and clear visual presentation." },
      { label: "Lead qualification", detail: "Capture budget, timeline, and area preferences before agent handoff." },
      { label: "CRM workflows", detail: "Automated routing, summaries, and follow-up scheduling." },
      { label: "Enquiry management", detail: "Centralized handling across web forms and supported messaging channels." },
    ],
    serviceLinks: [
      { label: "AI Automation", href: "/services/ai-automation" },
      { label: "Web Development", href: "/services/web-development" },
      { label: "Creative Production", href: "/services/creative-content" },
    ],
  },
  {
    id: "ecommerce",
    number: "03",
    name: "E-commerce",
    summary:
      "Online brands win on product clarity, mobile speed, and responsive support. We combine Shopify engineering with customer support automation and search visibility.",
    solutions: [
      { label: "Shopify development", detail: "Custom storefront structure, themes, and responsive product templates." },
      { label: "Customer support automation", detail: "Grounded AI help for shipping, returns, sizing, and order enquiries." },
      { label: "Store optimization", detail: "Lean scripts, clean checkout UX, and fast product imagery." },
      { label: "Product content workflows", detail: "Technical SEO metadata and short-form product video production." },
    ],
    serviceLinks: [
      { label: "E-commerce & Shopify", href: "/services/ecommerce" },
      { label: "AI Automation", href: "/services/ai-automation" },
      { label: "SEO & Marketing", href: "/services/seo-digital-marketing" },
    ],
  },
  {
    id: "professional-services",
    number: "04",
    name: "Professional Services",
    summary:
      "Consulting, legal, accounting, and advisory firms rely on authority and efficiency. We build editorial web platforms paired with client intake and document workflows.",
    solutions: [
      { label: "Authoritative web presence", detail: "Clear positioning, practice-area pages, and fast reading experience." },
      { label: "Intake & document automation", detail: "Structured onboarding forms, PDF summarization, and routing." },
      { label: "Internal knowledge assistants", detail: "RAG-powered retrieval over approved firm templates and SOPs." },
      { label: "Search visibility", detail: "Technical SEO and topic clusters around specialized services." },
    ],
    serviceLinks: [
      { label: "AI Agents", href: "/services/ai-agents" },
      { label: "Web Development", href: "/services/web-development" },
      { label: "SEO & Marketing", href: "/services/seo-digital-marketing" },
    ],
  },
  {
    id: "construction-home-services",
    number: "05",
    name: "Construction & Home Services",
    summary:
      "Contractors and trade firms need reliable local search discovery and fast quote capture on mobile. We engineer clean service-area sites and automated enquiry follow-ups.",
    solutions: [
      { label: "Service & quote websites", detail: "Clear project galleries, service descriptions, and fast estimate forms." },
      { label: "Local SEO foundations", detail: "Clean technical structure and honest regional search visibility." },
      { label: "Enquiry follow-up workflows", detail: "Immediate acknowledgement, scope capture, and calendar handoff." },
      { label: "Visual documentation", detail: "Short-form project walkthrough edits for social and web trust." },
    ],
    serviceLinks: [
      { label: "Web Development", href: "/services/web-development" },
      { label: "SEO & Marketing", href: "/services/seo-digital-marketing" },
      { label: "AI Automation", href: "/services/ai-automation" },
    ],
  },
  {
    id: "hospitality",
    number: "06",
    name: "Hospitality",
    summary:
      "Hotels, restaurants, and venues succeed when their digital presence matches their real-world atmosphere and makes enquiries effortless on mobile.",
    solutions: [
      { label: "Atmosphere-driven websites", detail: "Fast-loading photography, menus, room/venue details, and direct paths." },
      { label: "Guest enquiry automation", detail: "Instant answers on timings, events, and group bookings with human handoff." },
      { label: "Local discovery SEO", detail: "Structured site data and mobile performance for nearby searches." },
      { label: "Short-form visual content", detail: "Seasonal reels and storytelling edits tailored for social feeds." },
    ],
    serviceLinks: [
      { label: "Web Development", href: "/services/web-development" },
      { label: "Creative Production", href: "/services/creative-content" },
      { label: "SEO & Marketing", href: "/services/seo-digital-marketing" },
    ],
  },
  {
    id: "startups-technology",
    number: "07",
    name: "Startups & Technology",
    summary:
      "Founders need product-grade web sites, custom full-stack software, and practical AI tooling shipped without agency bloat.",
    solutions: [
      { label: "Custom web apps & MVPs", detail: "Next.js, React, Node.js, and Python/Django platforms built cleanly." },
      { label: "Product marketing sites", detail: "Fast technical positioning, documentation UX, and crisp design systems." },
      { label: "AI agents & internal tooling", detail: "Customer support assistants, RAG search, and workflow integrations." },
      { label: "Technical SEO from launch", detail: "Clean URL architecture, schema, and search-intent content clusters." },
    ],
    serviceLinks: [
      { label: "Software Development", href: "/services/software-development" },
      { label: "AI Agents", href: "/services/ai-agents" },
      { label: "Web Development", href: "/services/web-development" },
    ],
  },
];

export default function IndustriesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--st-ground)] text-[var(--st-ink)]">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
        ])}
      />
      <Navigation activeRoute="industries" />

      <main id="main-content" className="flex-1 w-full">
        <PageHeader
          breadcrumb="Industries"
          title="Digital Systems Shaped Around Real Industry Workflows."
          description="How NexaGrowth applies AI automation, custom web and software engineering, e-commerce, and technical SEO across seven key sectors."
        />

        {/* Quick-Jump Architectural Sector Index */}
        <section className="w-full border-b border-[var(--st-rule)] bg-[var(--st-surface)]">
          <div className="mx-auto w-full max-w-[1360px] px-6 sm:px-10 lg:px-12 py-5">
            <div className="flex flex-col gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--st-ink-subtle)]">
                SECTOR INDEX // 07 VERTICAL CAPABILITY FRAMEWORKS
              </span>
              <nav aria-label="Jump to industry" className="flex flex-wrap gap-2">
                {INDUSTRY_PROFILES.map((ind) => (
                  <a
                    key={ind.id}
                    href={`#${ind.id}`}
                    className="inline-flex items-center gap-2 border border-[var(--st-rule)] bg-[var(--st-ground)] px-3.5 py-2 text-[13px] font-medium text-[var(--st-ink-muted)] hover:border-[var(--st-accent)] hover:text-[var(--st-ink)] transition-colors"
                  >
                    <span className="font-mono text-[11px] text-[var(--st-accent)]">
                      {ind.number}
                    </span>
                    <span>{ind.name}</span>
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </section>

        {/* Honest Capability Note */}
        <section className="w-full pt-10 pb-4">
          <div className="mx-auto w-full max-w-[1360px] px-6 sm:px-10 lg:px-12">
            <div className="border border-[var(--st-rule)] border-l-2 border-l-[var(--st-accent)] bg-[var(--st-surface)] px-5 py-4 flex items-start gap-3 text-[13.5px] leading-relaxed text-[var(--st-ink-muted)]">
              <Info
                size={16}
                className="mt-0.5 shrink-0 text-[var(--st-accent)]"
                aria-hidden="true"
              />
              <p>
                These sections outline the digital workflows, architectures, and services NexaGrowth
                can scope and build for businesses in each sector. They represent capability
                frameworks rather than claims of existing named clients in every vertical.
              </p>
            </div>
          </div>
        </section>

        {/* Sector Breakdown Bands */}
        <section className="w-full py-10 sm:py-16">
          <div className="mx-auto w-full max-w-[1360px] px-6 sm:px-10 lg:px-12 flex flex-col divide-y divide-[var(--st-rule)] border-t border-b border-[var(--st-rule)]">
            {INDUSTRY_PROFILES.map((ind) => (
              <article
                key={ind.id}
                id={ind.id}
                className="py-12 sm:py-16 scroll-mt-24"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  <div className="lg:col-span-5 flex flex-col gap-4">
                    <span className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-[var(--st-accent)]">
                      SECTOR {ind.number} / 07
                    </span>
                    <h2 className="font-sans font-semibold text-[32px] sm:text-[40px] leading-[1.06] tracking-[-0.035em] text-[var(--st-ink)]">
                      {ind.name}
                    </h2>
                    <p className="text-[15.5px] leading-[1.7] text-[var(--st-ink-muted)] max-w-[48ch]">
                      {ind.summary}
                    </p>

                    <div className="pt-3 flex flex-col gap-2">
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--st-ink-subtle)]">
                        APPLICABLE PRACTICES
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        {ind.serviceLinks.map((sl) => (
                          <Link
                            key={sl.href}
                            href={sl.href}
                            className="inline-flex items-center gap-1.5 border border-[var(--st-rule-strong)] bg-[var(--st-surface)] px-3 py-1.5 font-mono text-[11.5px] text-[var(--st-ink-muted)] hover:border-[var(--st-accent)] hover:text-[var(--st-ink)] transition-colors"
                          >
                            <span>{sl.label}</span>
                            <ArrowUpRight size={12} aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4">
                      <Link
                        href="/contact"
                        className="group inline-flex items-center gap-2 text-[14px] font-medium text-[var(--st-accent)] hover:text-[var(--st-ink)] transition-colors"
                      >
                        <span>Discuss a {ind.name.toLowerCase()} project</span>
                        <ArrowRight
                          size={14}
                          className="transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[var(--st-rule)] bg-[var(--st-surface)]">
                    {ind.solutions.map((sol, idx) => (
                      <div
                        key={sol.label}
                        className="border-r border-b border-[var(--st-rule)] p-6 flex flex-col gap-2 hover:bg-[var(--st-elevated)] transition-colors"
                      >
                        <span className="font-mono text-[11px] text-[var(--st-ink-subtle)]">
                          {ind.number}.{idx + 1}
                        </span>
                        <h3 className="font-serif font-normal text-[23px] leading-[1.2] text-[var(--st-ink)]">
                          {sol.label}
                        </h3>
                        <p className="text-[14px] leading-[1.65] text-[var(--st-ink-muted)]">
                          {sol.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <CtaBanner ctaHref="/contact" />
      </main>

      <Footer />
    </div>
  );
}
