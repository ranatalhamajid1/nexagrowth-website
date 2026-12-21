import React from "react";
import type { Metadata } from "next";
import ServiceDetailLayout, {
  type ServiceDetailConfig,
} from "../../../components/services/ServiceDetailLayout";
import AiArchitectureDiagram from "../../../components/services/AiArchitectureDiagram";
import { SITE_CONFIG } from "../../../lib/siteConfig";

export const metadata: Metadata = {
  title: "Custom AI Agent Development Services",
  description:
    "Custom conversational, knowledge, document, workflow, and multi-agent AI systems engineered with tool integrations, human-in-the-loop approvals, and clear monitoring.",
  alternates: {
    canonical: `${SITE_CONFIG.brand.domain}/services/ai-agents`,
  },
  openGraph: {
    title: "Custom AI Agent Development Services | NexaGrowth",
    description:
      "Scope and build custom AI agents with bounded permissions, tool integrations, and human-in-the-loop guardrails.",
    url: `${SITE_CONFIG.brand.domain}/services/ai-agents`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "NexaGrowth Custom AI Agents" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom AI Agent Development Services | NexaGrowth",
    description:
      "Scope and build custom AI agents with bounded permissions, tool integrations, and human-in-the-loop guardrails.",
    images: ["/opengraph-image"],
  },
};

const CONFIG: ServiceDetailConfig = {
  slug: "ai-agents",
  breadcrumb: "AI Agents",
  badge: "Custom AI Agent Engineering",
  serviceType: "Custom AI Agent Development",
  layoutVariant: "architecture-publication",
  headline: "Task-Focused AI Agents Built With",
  headlineItalic: "Explicit Guardrails.",
  supportingCopy:
    "We scope and develop custom conversational, knowledge, document, and multi-agent systems that integrate cleanly with your APIs—while keeping human review over sensitive actions.",
  primaryCtaLabel: "Scope a Custom AI Agent",
  contactServiceParam: "AI Automation & AI Agents",
  secondaryCtaLabel: "Explore AI Automation",
  secondaryCtaHref: "/services/ai-automation",
  principlesTitle: "How We Engineer Safe Agents",
  principles: [
    "Bounded tool definitions—agents can only invoke explicitly approved read/write actions",
    "Human-in-the-loop confirmation required before external sends or sensitive mutations",
    "Structured output validation and deterministic fallbacks when model confidence drops",
    "Trace logging of inputs, retrieved sources, tool calls, and token usage",
  ],
  honestNote:
    "Important guardrail stance: autonomous systems should never perform unrestricted actions across financial, legal, or production customer systems. We build supervised, permission-scoped agents.",
  capabilitiesTitle: "Agent Capabilities We Architect",
  capabilitiesSubtitle:
    "Each agent architecture is tailored around your exact workflows, documentation sources, and security boundaries.",
  capabilities: [
    {
      title: "Conversational Agents",
      description:
        "Website and customer-facing assistants grounded in verified documentation with smooth escalation to human staff.",
    },
    {
      title: "Knowledge & RAG Agents",
      description:
        "Internal Q&A assistants that cite approved SOPs, wikis, and PDF manuals instead of hallucinating answers.",
    },
    {
      title: "Document Processing Agents",
      description:
        "Parse structured fields from invoices, briefs, forms, and attachments into validated payloads for review.",
    },
    {
      title: "Workflow Execution Agents",
      description:
        "Route inbound leads, assign internal tasks, draft summaries, and sync structured updates across connected tools.",
    },
    {
      title: "Multi-Agent Orchestration",
      description:
        "Decompose complex tasks across specialist stages—such as extraction, verification, and formatting—under strict schemas.",
    },
    {
      title: "Evaluation & Monitoring Harness",
      description:
        "Test suites for edge cases, latency tracking, prompt versioning, and cost/rate limit safeguards.",
    },
  ],
  sectionsTitle: "Core Architectural Building Blocks",
  sectionsSubtitle:
    "Every agent relies on three layers working together: grounded context, bounded tools, and human oversight.",
  deepSections: [
    {
      title: "Tool & API Integrations",
      summary: "Connect agents cleanly to the software your team already operates.",
      points: [
        "Typed REST API and webhook tool wrappers",
        "Scoped credentials and role-based access rules",
        "CRM, helpdesk, database, and internal dashboard connectors",
      ],
    },
    {
      title: "Human-in-the-Loop Controls",
      summary: "Keep operators in charge of high-impact decisions and approvals.",
      points: [
        "Draft-and-approve queues for customer replies and updates",
        "Escalation routing on low confidence or missing context",
        "Full audit trail of retrieved sources and proposed actions",
      ],
    },
    {
      title: "Testing & Operational Monitoring",
      summary: "Evaluate reliability before launch and keep quality steady after.",
      points: [
        "Representative golden-set test scenarios prior to rollout",
        "Structured logging of failures, retries, and fallbacks",
        "Token budget alerts and caching for recurring lookups",
      ],
    },
  ],
  stackCategories: [
    {
      label: "Runtime & Backend",
      items: ["Python / Django & FastAPI patterns", "Node.js & TypeScript", "REST APIs & Webhooks"],
    },
    {
      label: "Knowledge & Data",
      items: ["PostgreSQL", "MongoDB", "Document parsing & chunking pipelines", "Vector retrieval options"],
    },
    {
      label: "Interface & Control",
      items: ["Next.js / React operator dashboards", "Approval review queues", "Role-based access control"],
    },
  ],
  relatedLinks: [
    { label: "AI Automation Overview", href: "/services/ai-automation" },
    { label: "Read: AI Agents vs Traditional Automation", href: "/blog/ai-agents-vs-traditional-automation" },
    { label: "Software Development Services", href: "/services/software-development" },
  ],
  faqs: [
    {
      question: "When should we build a custom AI agent instead of using standard automation?",
      answer:
        "Use standard deterministic code or webhooks whenever rules are rigid and predictable. Build an AI agent when inputs are unstructured—such as customer emails, PDFs, or multi-step enquiries—and still wrap its actions in deterministic validation.",
    },
    {
      question: "Can an agent safely send emails or update our CRM automatically?",
      answer:
        "We recommend starting in draft-and-approve mode where the agent prepares the update or message for one-click human approval. Once accuracy is verified over real traffic, low-risk updates can be selectively automated with logging.",
    },
    {
      question: "How do you reduce hallucinations in knowledge agents?",
      answer:
        "We ground responses in Retrieval-Augmented Generation (RAG) over your curated documents, instruct the agent to cite sources, and require it to say when information is not found rather than guessing.",
    },
    {
      question: "Do you lock us into one LLM provider?",
      answer:
        "No. We structure model calls behind clean service adapters so you can evaluate or switch providers based on accuracy, latency, privacy terms, and cost.",
    },
  ],
  ctaTitle: "Ready to Scope a Reliable, Guarded AI Agent?",
  ctaDescription:
    "Share the operational role you want an AI agent to assist with. We will map the required tools, approval boundaries, and a realistic first build.",
  ctaLabel: "Discuss Your AI Agent",
  customVisual: <AiArchitectureDiagram />,
};

export default function AiAgentsPage() {
  return <ServiceDetailLayout config={CONFIG} />;
}
