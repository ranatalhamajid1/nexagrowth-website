import React from "react";
import type { Metadata } from "next";
import ServiceDetailLayout, {
  type ServiceDetailConfig,
} from "../../../components/services/ServiceDetailLayout";
import { SITE_CONFIG } from "../../../lib/siteConfig";

export const metadata: Metadata = {
  title: "SEO & Digital Marketing Services — Technical SEO & Search Strategy",
  description:
    "Technical SEO, on-page optimization, keyword research, content strategy, local SEO, and accountable digital marketing without unrealistic ranking guarantees.",
  alternates: {
    canonical: `${SITE_CONFIG.brand.domain}/services/seo-digital-marketing`,
  },
  openGraph: {
    title: "Technical SEO & Digital Marketing Services | NexaGrowth",
    description:
      "Sustainable technical SEO, search-intent content architecture, local visibility, and disciplined digital growth strategy.",
    url: `${SITE_CONFIG.brand.domain}/services/seo-digital-marketing`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "NexaGrowth Technical SEO Services" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Technical SEO & Digital Marketing Services | NexaGrowth",
    description:
      "Sustainable technical SEO, search-intent content architecture, local visibility, and disciplined digital growth strategy.",
    images: ["/opengraph-image"],
  },
};

const CONFIG: ServiceDetailConfig = {
  slug: "seo-digital-marketing",
  breadcrumb: "SEO & Digital Marketing",
  badge: "Organic Visibility & Growth Strategy",
  serviceType: "SEO & Digital Marketing",
  layoutVariant: "editorial-ledger",
  customVisual: (
    <div className="border border-[var(--st-rule)] bg-[var(--st-surface)] p-6 sm:p-8 lg:p-10">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--st-rule)] pb-5">
        <div>
          <p className="font-mono text-[11.5px] text-[var(--st-accent)]">
            Honest accountability matrix
          </p>
          <h2 className="mt-1.5 text-[24px] font-semibold tracking-[-0.025em] text-[var(--st-ink)]">
            What we directly engineer vs. what search engines decide.
          </h2>
        </div>
        <span className="font-mono text-[11px] text-[var(--st-ink-subtle)]">
          Zero guaranteed-ranking hype
        </span>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="border border-[var(--st-rule)] bg-[var(--st-elevated)] p-6">
          <h3 className="font-mono text-[12px] text-[var(--st-ok)]">
            Directly controlled &amp; verifiable
          </h3>
          <ul className="mt-4 flex list-none flex-col gap-2.5 text-[14px] text-[var(--st-ink)]">
            <li>— Clean canonical URLs, sitemaps, robots.txt &amp; HTTP status hygiene</li>
            <li>— Valid JSON-LD structured data &amp; semantic heading hierarchy</li>
            <li>— Search-intent mapping preventing keyword cannibalization</li>
            <li>— Core Web Vitals speed, image pipelines &amp; clean internal links</li>
          </ul>
        </div>
        <div className="border border-[var(--st-rule)] bg-[var(--st-ground)] p-6">
          <h3 className="font-mono text-[12px] text-[var(--st-brass)]">
            Measured transparently over time
          </h3>
          <ul className="mt-4 flex list-none flex-col gap-2.5 text-[14px] text-[var(--st-ink-muted)]">
            <li>— Search Console impressions and qualified non-brand clicks</li>
            <li>— Crawl coverage and indexation stability across service pages</li>
            <li>— Conversion rates on landing pages and enquiry relevance</li>
            <li>— Compounding authority across commercial &amp; technical guides</li>
          </ul>
        </div>
      </div>
    </div>
  ),
  headline: "Technical SEO and Search Strategy Built on",
  headlineItalic: "Honest Execution.",
  supportingCopy:
    "We help businesses improve how search engines crawl, understand, and surface their websites—combining technical SEO, search-intent content architecture, local visibility, and disciplined digital marketing.",
  primaryCtaLabel: "Plan Your SEO Strategy",
  contactServiceParam: "SEO & Digital Marketing",
  secondaryCtaLabel: "Read Technical SEO Guide",
  secondaryCtaHref: "/blog/technical-seo-fundamentals",
  principlesTitle: "How We Approach Search & Growth",
  principles: [
    "Fix crawlability, indexing, site speed, and URL structure before chasing content volume",
    "Map real search intent to dedicated landing pages to avoid keyword cannibalization",
    "Write original, useful content for real buyers—never thin keyword-stuffed pages",
    "Report clearly on completed work, search impressions, clicks, and inquiry quality",
  ],
  honestNote:
    "Activities vs. outcomes: We control technical implementation, site architecture, content quality, and optimization rigor. No agency controls Google's ranking algorithm—so we never promise guaranteed first-page rankings.",
  capabilitiesTitle: "SEO & Digital Marketing Capabilities",
  capabilitiesSubtitle:
    "Structured work spanning technical site health, search-intent pages, local discovery, and supporting marketing channels.",
  capabilities: [
    {
      title: "Technical SEO",
      description:
        "Crawlability audits, canonical hygiene, XML sitemaps, robots directives, clean HTTP status codes, and valid structured data.",
    },
    {
      title: "On-Page SEO",
      description:
        "Intent-aligned title tags, meta descriptions, semantic H1–H3 hierarchies, descriptive alt text, and internal linking.",
    },
    {
      title: "Keyword & Search-Intent Research",
      description:
        "Realistic opportunity analysis across commercial, service, and informational queries prioritized by business value.",
    },
    {
      title: "Content Strategy & Clusters",
      description:
        "Editorial roadmaps that pair core service pages with technically accurate articles supporting buyer research.",
    },
    {
      title: "Local SEO Visibility",
      description:
        "Consistent entity details, Google Business Profile guidance, and honest regional visibility without misleading fake-office pages.",
    },
    {
      title: "Digital & Social Marketing",
      description:
        "Focused social presence, landing page alignment, and campaign planning tailored to your real audience and budget.",
    },
  ],
  sectionsTitle: "Understanding SEO Activities vs. Search Outcomes",
  sectionsSubtitle:
    "Sustainable organic visibility compounds when technical health, useful content, and site credibility align over time.",
  deepSections: [
    {
      title: "What We Directly Execute",
      summary: "Concrete engineering and editorial deliverables you can inspect and verify.",
      points: [
        "Technical crawl, indexation, and Core Web Vitals fixes",
        "Service-page architecture and keyword-to-page mapping",
        "Schema markup, internal link hubs, and analytics verification",
      ],
    },
    {
      title: "What Influences Rankings Over Time",
      summary: "Search visibility reflects competition, domain history, and external trust signals.",
      points: [
        "Competition strength in your specific niche and region",
        "Consistency of useful content and brand mentions",
        "User engagement and page experience after visitors click",
      ],
    },
    {
      title: "Measurement & Search Console",
      summary: "Decisions grounded in real Search Console and analytics data—not vanity charts.",
      points: [
        "Google Search Console & Bing Webmaster setup support",
        "Query, impression, CTR, and landing-page monitoring",
        "Iterative refinement based on observed search demand",
      ],
    },
  ],
  stackCategories: [
    {
      label: "Technical SEO",
      items: ["Next.js Metadata & Sitemaps", "Canonical & Redirect Audits", "JSON-LD Structured Data", "Core Web Vitals Audits"],
    },
    {
      label: "Research & Editorial",
      items: ["Search-Intent Keyword Mapping", "Topic Cluster Planning", "On-Page Optimization", "Internal Linking Architecture"],
    },
    {
      label: "Analytics & Channels",
      items: ["Google Search Console setup", "GA4 & Consent-Aware Instrumentation", "Social Media & Campaign Planning"],
    },
  ],
  relatedLinks: [
    { label: "Read: Technical SEO Fundamentals", href: "/blog/technical-seo-fundamentals" },
    { label: "Web Development Services", href: "/services/web-development" },
    { label: "Free SEO & Web Tools", href: "/tools" },
  ],
  faqs: [
    {
      question: "Why don't you guarantee #1 or first-page Google rankings?",
      answer:
        "Search rankings depend on Google's evolving algorithms, competitor investment, and domain authority—none of which any agency controls. Guarantees are a red flag. Instead, we guarantee thorough technical execution, clean architecture, and transparent reporting.",
    },
    {
      question: "How long does SEO typically take to show measurable movement?",
      answer:
        "Technical fixes can improve indexing within weeks, while competitive commercial keywords typically take 3 to 6+ months of consistent technical hygiene, content publishing, and authority building to show meaningful organic traction.",
    },
    {
      question: "Can you optimize our website for international markets like the US, UK, or Canada?",
      answer:
        "Yes—we focus on clean English commercial positioning, international service intent, and realistic keyword targeting without creating misleading doorway pages claiming physical offices where none exist.",
    },
  ],
  ctaTitle: "Want a Realistic Technical SEO & Growth Audit?",
  ctaDescription:
    "Share your website URL and target services. We will identify the highest-impact technical and content fixes first.",
  ctaLabel: "Request an SEO Conversation",
};

export default function SeoDigitalMarketingPage() {
  return <ServiceDetailLayout config={CONFIG} />;
}
