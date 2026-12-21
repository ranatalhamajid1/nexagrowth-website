import React from "react";
import type { Metadata } from "next";
import ServiceDetailLayout, {
  type ServiceDetailConfig,
} from "../../../components/services/ServiceDetailLayout";
import { PORTFOLIO_PROJECTS } from "../../../lib/portfolioProjects";
import { SITE_CONFIG } from "../../../lib/siteConfig";

export const metadata: Metadata = {
  title: "Custom Software Development — SaaS, Dashboards & Backend APIs",
  description:
    "Custom business applications, SaaS platforms, internal dashboards, management systems, REST APIs, database architecture, and security-first full-stack engineering.",
  alternates: {
    canonical: `${SITE_CONFIG.brand.domain}/services/software-development`,
  },
  openGraph: {
    title: "Custom Software & SaaS Development | NexaGrowth",
    description:
      "Full-stack custom software, SaaS platforms, operational dashboards, and secure API backends built with TypeScript, React, Node.js, and Python/Django.",
    url: `${SITE_CONFIG.brand.domain}/services/software-development`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "NexaGrowth Custom Software Development" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom Software & SaaS Development | NexaGrowth",
    description:
      "Full-stack custom software, SaaS platforms, operational dashboards, and secure API backends.",
    images: ["/opengraph-image"],
  },
};

const SOFTWARE_PROJECTS = PORTFOLIO_PROJECTS.filter((p) =>
  ["spotter-ai-route-planner", "secure-banking-lab", "ai-devsecops-security-hub"].includes(p.slug)
);

const CONFIG: ServiceDetailConfig = {
  slug: "software-development",
  breadcrumb: "Software Development",
  badge: "Full-Stack Software Engineering",
  serviceType: "Custom Software Development",
  layoutVariant: "systems-spec",
  customVisual: (
    <div className="border border-[var(--st-rule)] bg-[var(--st-surface)] p-6 sm:p-8 lg:p-10">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--st-rule)] pb-5">
        <div>
          <p className="font-mono text-[11.5px] text-[var(--st-accent)]">
            Full-stack systems blueprint
          </p>
          <h2 className="mt-1.5 text-[24px] font-semibold tracking-[-0.025em] text-[var(--st-ink)] sm:text-[28px]">
            Three decoupled layers for predictable maintenance.
          </h2>
        </div>
        <span className="font-mono text-[11px] text-[var(--st-ink-subtle)]">
          TypeScript · Python/Django · Node.js · SQL/MongoDB
        </span>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {[
          {
            tier: "Layer 01 · Client",
            title: "Typed React / Next.js UI",
            specs: ["Role-gated views & dashboards", "Optimistic state & form validation", "Responsive desktop & mobile workflows"],
          },
          {
            tier: "Layer 02 · API",
            title: "Validated REST & Auth Boundary",
            specs: ["Django REST / Express typed contracts", "JWT/session cookies, RBAC & rate limits", "Automated unit & integration checks"],
          },
          {
            tier: "Layer 03 · Persistence",
            title: "Auditable Data & Deployment",
            specs: ["Normalized SQL or structured MongoDB", "Idempotent writes & audit timestamps", "Dockerized or cloud-ready CI handoff"],
          },
        ].map((box) => (
          <div
            key={box.tier}
            className="border border-[var(--st-rule)] bg-[var(--st-elevated)] p-5"
          >
            <p className="font-mono text-[11px] text-[var(--st-brass)]">{box.tier}</p>
            <h3 className="mt-2 font-serif text-[22px] text-[var(--st-ink)]">{box.title}</h3>
            <ul className="mt-4 flex list-none flex-col gap-2 border-t border-[var(--st-rule)] pt-4 text-[13px] text-[var(--st-ink-muted)]">
              {box.specs.map((s) => (
                <li key={s}>— {s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  ),
  headline: "Custom Applications and Backend Systems Built for",
  headlineItalic: "Real Operations.",
  supportingCopy:
    "We engineer custom business web applications, SaaS foundations, internal dashboards, REST APIs, and relational/document databases with clean data modeling and defensive security practices.",
  primaryCtaLabel: "Discuss a Software Build",
  contactServiceParam: "Web & Software Development",
  secondaryCtaLabel: "Inspect Architecture Builds",
  secondaryCtaHref: "/work",
  principlesTitle: "Software Architecture Standards",
  principles: [
    "Clean separation between client UI, typed API contracts, and database layers",
    "Role-based access control, input validation, and defensive auth patterns",
    "Automated test coverage for critical business logic and workflows",
    "Dockerized or cloud-ready deployments built for predictable maintenance",
  ],
  capabilitiesTitle: "Custom Software Capabilities",
  capabilitiesSubtitle:
    "Scoped around real operational workflows—whether replacing brittle spreadsheets or shipping a focused SaaS MVP.",
  capabilities: [
    {
      title: "Custom Business Applications",
      description:
        "Tailored web software built around your exact operational rules, roles, approvals, and reporting needs.",
    },
    {
      title: "SaaS Platforms & MVPs",
      description:
        "Multi-view React/Next.js products backed by clean APIs, authentication, and modular schemas ready to iterate.",
    },
    {
      title: "Internal Dashboards",
      description:
        "Operational control panels for dispatch, inventory, finance tracking, analytics, and team administration.",
    },
    {
      title: "Management Systems",
      description:
        "Role-based portals for admin, staff, and customer/student workflows with clear permissions and auditability.",
    },
    {
      title: "API & Backend Engineering",
      description:
        "Node.js/Express and Python/Django REST Framework backends with clean serializers, rate limiting, and documentation.",
    },
    {
      title: "Database & Security Architecture",
      description:
        "Normalized SQL or structured MongoDB data models paired with secure authentication, validation, and sanitization.",
    },
  ],
  sectionsTitle: "Engineering Focus Areas",
  sectionsSubtitle:
    "Grounded in verified full-stack experience across logistics routing, defensive auth labs, and portal engineering.",
  deepSections: [
    {
      title: "Backend & Data Integrity",
      summary: "Design schemas and API contracts that remain reliable under edge cases.",
      points: [
        "Input validation, structured error handling, and idempotent write patterns",
        "PostgreSQL, MongoDB, and SQLite data modeling",
        "REST API documentation and test collections",
      ],
    },
    {
      title: "Security-Conscious Delivery",
      summary: "Apply defensive coding practices throughout authentication and API routes.",
      points: [
        "Session/JWT httpOnly cookie patterns and role-based access control",
        "Protection against common injection, XSS, and brute-force abuse",
        "Environment-based secret management—never hardcoded keys",
      ],
    },
    {
      title: "AI-Ready Software Foundations",
      summary: "Pair traditional deterministic business logic with optional AI workflows.",
      points: [
        "Clean API hooks for summarization, extraction, or agent triggers",
        "Operator review screens for human-in-the-loop workflows",
        "Modular services that keep core operations reliable",
      ],
    },
  ],
  relatedProjects: SOFTWARE_PROJECTS,
  stackCategories: [
    {
      label: "Backend & APIs",
      items: ["Python / Django & DRF", "Node.js & Express", "TypeScript", "REST APIs"],
    },
    {
      label: "Frontend & UI",
      items: ["Next.js", "React & Vite", "Tailwind CSS", "Interactive Maps & Dashboards"],
    },
    {
      label: "Data & DevOps",
      items: ["PostgreSQL", "MongoDB", "SQLite", "Docker & CI/CD Workflows"],
    },
  ],
  relatedLinks: [
    { label: "Case Study: Spotter AI Route Planner", href: "/work/spotter-ai-route-planner" },
    { label: "Case Study: Secure Banking Lab", href: "/work/secure-banking-lab" },
    { label: "AI Automation Services", href: "/services/ai-automation" },
  ],
  faqs: [
    {
      question: "How do you scope a custom software project before coding?",
      answer:
        "We start with user roles, core workflows, data entities, and external integrations, then break the build into reviewable milestones so you see working software early rather than waiting months for a single handoff.",
    },
    {
      question: "Can you integrate with our existing database or third-party APIs?",
      answer:
        "Yes. We review API documentation, authentication requirements, and rate limits during discovery to confirm feasibility before quoting.",
    },
    {
      question: "Do you build both frontend dashboards and backend APIs?",
      answer:
        "Yes—we deliver full-stack applications combining React/Next.js interfaces with Node.js/Express or Python/Django REST backends and relational or document databases.",
    },
  ],
  ctaTitle: "Have a Custom Application or Internal Tool to Build?",
  ctaDescription:
    "Share your workflow requirements and target users. We will review technical feasibility and outline a practical milestone roadmap.",
  ctaLabel: "Discuss Your Software Project",
};

export default function SoftwareDevelopmentPage() {
  return <ServiceDetailLayout config={CONFIG} />;
}
