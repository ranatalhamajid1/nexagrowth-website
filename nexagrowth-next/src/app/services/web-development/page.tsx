import React from "react";
import type { Metadata } from "next";
import ServiceDetailLayout, {
  type ServiceDetailConfig,
} from "../../../components/services/ServiceDetailLayout";
import { PORTFOLIO_PROJECTS } from "../../../lib/portfolioProjects";
import { SITE_CONFIG } from "../../../lib/siteConfig";
import { ArchiveFrame } from "../../../components/studio/ArchiveFrame";

export const metadata: Metadata = {
  title: "Web Development Services — Next.js, React & Business Websites",
  description:
    "Custom business websites, Next.js and React applications, responsive website redesigns, performance optimization, accessibility, and technical SEO foundations.",
  alternates: {
    canonical: `${SITE_CONFIG.brand.domain}/services/web-development`,
  },
  openGraph: {
    title: "Web Development Services — Next.js & React | NexaGrowth",
    description:
      "Fast, maintainable Next.js and React websites engineered for clarity, accessibility, and technical SEO.",
    url: `${SITE_CONFIG.brand.domain}/services/web-development`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "NexaGrowth Web Development Services" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Development Services — Next.js & React | NexaGrowth",
    description:
      "Fast, maintainable Next.js and React websites engineered for clarity, accessibility, and technical SEO.",
    images: ["/opengraph-image"],
  },
};

const WEB_PROJECTS = PORTFOLIO_PROJECTS.filter((p) =>
  ["spectraops", "university-management-system", "personal-portfolio"].includes(p.slug)
);

const CONFIG: ServiceDetailConfig = {
  slug: "web-development",
  breadcrumb: "Web Development",
  badge: "Modern Web Engineering",
  serviceType: "Web Development",
  layoutVariant: "editorial-showcase",
  customVisual: (
    <div className="grid grid-cols-1 gap-8 border border-[var(--st-rule)] bg-[var(--st-surface)] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
      <div className="space-y-4 lg:col-span-5">
        <p className="font-mono text-[11.5px] text-[var(--st-accent)]">
          Web engineering benchmark
        </p>
        <h2 className="font-serif text-[30px] font-normal leading-[1.1] text-[var(--st-ink)]">
          Built as clean Next.js source—never locked inside a bloated page builder.
        </h2>
        <dl className="grid grid-cols-2 gap-4 border-t border-[var(--st-rule)] pt-5 font-mono text-[11.5px]">
          <div>
            <dt className="text-[var(--st-ink-subtle)]">Rendering</dt>
            <dd className="mt-1 text-[var(--st-ink)]">Server-first SSG / App Router</dd>
          </div>
          <div>
            <dt className="text-[var(--st-ink-subtle)]">Security</dt>
            <dd className="mt-1 text-[var(--st-ink)]">OWASP headers &amp; strict CSP</dd>
          </div>
          <div>
            <dt className="text-[var(--st-ink-subtle)]">Media</dt>
            <dd className="mt-1 text-[var(--st-ink)]">AVIF / WebP responsive pipeline</dd>
          </div>
          <div>
            <dt className="text-[var(--st-ink-subtle)]">Accessibility</dt>
            <dd className="mt-1 text-[var(--st-ink)]">Keyboard &amp; reduced-motion</dd>
          </div>
        </dl>
      </div>
      <div className="lg:col-span-7">
        <ArchiveFrame
          imageSrc="/assets/portfolio/spectraops.webp"
          imageAlt="SpectraOps editorial cybersecurity web platform built with React and TypeScript"
          aspectClass="aspect-[16/9]"
          captionLeft="SpectraOps · High-contrast typographic frontend"
          captionRight="React + TypeScript + Express"
        />
      </div>
    </div>
  ),
  headline: "Websites Engineered for Speed, Clarity, and",
  headlineItalic: "Long-Term Ownership.",
  supportingCopy:
    "We design and engineer business websites, corporate platforms, and React/Next.js applications with clean component architecture, responsive usability, accessibility, and technical SEO built in from day one.",
  primaryCtaLabel: "Discuss a Web Project",
  contactServiceParam: "Web & Software Development",
  secondaryCtaLabel: "See Verified Builds",
  secondaryCtaHref: "/work",
  principlesTitle: "Web Engineering Standards",
  principles: [
    "Server-first Next.js & React architecture with lean client JavaScript bundles",
    "Responsive layouts verified from 390px mobile screens up to 1920px desktop monitors",
    "Semantic HTML landmarks, keyboard navigation, and accessible color contrast",
    "Clean metadata, canonical URLs, sitemaps, and structured data wired natively",
  ],
  capabilitiesTitle: "Web Development Capabilities",
  capabilitiesSubtitle:
    "From new company websites to complete architectural redesigns, every build prioritizes maintainability and real user speed.",
  capabilities: [
    {
      title: "Business & Corporate Websites",
      description:
        "Clear positioning, structured service pages, and fast conversion pathways built to represent your company credibly in international markets.",
    },
    {
      title: "Next.js & React Development",
      description:
        "App Router architecture with Server Components, static generation, image optimization, and type-safe TypeScript codebases.",
    },
    {
      title: "Responsive Web Design",
      description:
        "Intentional typography and fluid layout systems engineered across phones, tablets, laptops, and large displays without horizontal overflow.",
    },
    {
      title: "Website Redesigns",
      description:
        "Modernize slow or template-bloated sites into clean, maintainable platforms while preserving URL equity and redirects.",
    },
    {
      title: "Performance & Accessibility",
      description:
        "AVIF/WebP image pipelines, optimized font loading, reduced-motion support, and clean keyboard focus states.",
    },
    {
      title: "Technical SEO & API Integration",
      description:
        "Search-ready metadata, JSON-LD structured data, dynamic sitemaps, CMS integrations, and reliable contact/CRM APIs.",
    },
  ],
  sectionsTitle: "What Makes a Commercial Website Perform",
  sectionsSubtitle:
    "Visual craft only matters when paired with fast rendering, legible content hierarchy, and clean technical foundations.",
  deepSections: [
    {
      title: "Information Architecture & UX",
      summary: "Organize services, proof, and calls to action so visitors find answers immediately.",
      points: [
        "Clear navigation and logical service-page hierarchy",
        "Scannable typography and balanced line lengths",
        "Honest inquiry flows without dark patterns",
      ],
    },
    {
      title: "Core Web Vitals Discipline",
      summary: "Keep initial payloads lean so pages feel responsive on real mobile connections.",
      points: [
        "Optimized AVIF/WebP imagery and explicit sizing",
        "Zero heavy background videos or render-blocking loaders",
        "Minimal third-party script overhead",
      ],
    },
    {
      title: "Maintainable Codebase Handoff",
      summary: "Clean TypeScript and component structure your internal team can extend easily.",
      points: [
        "Modular design tokens and reusable UI primitives",
        "Clean Git-ready structure and documentation",
        "Deployment readiness for Vercel or modern cloud hosts",
      ],
    },
  ],
  relatedProjects: WEB_PROJECTS,
  stackCategories: [
    {
      label: "Frontend Frameworks",
      items: ["Next.js (App Router)", "React", "TypeScript", "Tailwind CSS"],
    },
    {
      label: "Performance & SEO",
      items: ["AVIF/WebP image optimization", "Semantic HTML & WCAG contrast", "Metadata & JSON-LD", "XML Sitemaps & Robots"],
    },
    {
      label: "Integrations",
      items: ["REST APIs & Webhooks", "Headless CMS options", "Contact & CRM routing", "Analytics instrumentation"],
    },
  ],
  relatedLinks: [
    { label: "Software Development Services", href: "/services/software-development" },
    { label: "Read: Next.js vs Traditional Website Development", href: "/blog/nextjs-vs-traditional-website-development" },
    { label: "Read: Technical SEO Fundamentals", href: "/blog/technical-seo-fundamentals" },
  ],
  faqs: [
    {
      question: "Why do you often recommend Next.js for business websites?",
      answer:
        "Next.js combines fast server-rendered HTML (ideal for technical SEO and initial load speed) with React's reusable component model, built-in image and font optimization, and straightforward scaling when you later add web app features or APIs.",
    },
    {
      question: "Can you redesign our existing site without breaking our search URLs?",
      answer:
        "Yes. We audit existing high-value URLs before redesigning and map permanent 301 redirects for any changed slugs so existing backlinks and indexed pages transfer cleanly.",
    },
    {
      question: "Do you guarantee a 95+ or 100 Google PageSpeed score?",
      answer:
        "No agency can honestly guarantee a permanent third-party score because scores depend on third-party tags, analytics, ads, and client-supplied media. Instead, we engineer lean Core Web Vitals foundations and verify performance transparently.",
    },
    {
      question: "Will we own the source code after delivery?",
      answer:
        "Yes. Upon completion and final payment, you receive full ownership of the custom codebase, assets created for your project, and deployment configuration.",
    },
  ],
  ctaTitle: "Need a Fast, Credible Website Built Right?",
  ctaDescription:
    "Tell us about your current site or new build goals. We will outline scope, structure, and milestones clearly.",
  ctaLabel: "Start Your Web Project",
};

export default function WebDevelopmentPage() {
  return <ServiceDetailLayout config={CONFIG} />;
}
