import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Check,
  Eye,
  FileSearch,
  Layers,
  Lock,
  MessageSquare,
  Workflow,
} from "lucide-react";
import Navigation from "../../../components/Navigation";
import Footer from "../../../components/Footer";
import { GlassCtaSection } from "../../../components/glass";
import AiArchitectureDiagram from "../../../components/services/AiArchitectureDiagram";
import FaqAccordion, { type FaqItem } from "../../../components/services/FaqAccordion";
import { SplitDisplayText } from "../../../components/studio/SplitDisplayText";
import { JsonLd, buildBreadcrumbSchema, buildServiceSchema } from "../../../components/seo/JsonLd";
import { SITE_CONFIG } from "../../../lib/siteConfig";

export const metadata: Metadata = {
  title: "AI Automation Services & Custom AI Agents",
  description:
    "Design and build practical AI workflow automation, custom AI agents, CRM automation, document processing, and RAG knowledge assistants with human-in-the-loop guardrails.",
  alternates: {
    canonical: `${SITE_CONFIG.brand.domain}/services/ai-automation`,
  },
  openGraph: {
    title: "AI Automation Services & Custom AI Agents | NexaGrowth",
    description:
      "Turn repetitive work into intelligent workflows. Custom AI agents, business process automation, RAG knowledge systems, and API integrations.",
    url: `${SITE_CONFIG.brand.domain}/services/ai-automation`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "NexaGrowth AI Automation Services" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Automation Services & Custom AI Agents | NexaGrowth",
    description:
      "Human-gated AI workflow automation, custom AI agents, CRM routing, and RAG knowledge systems.",
    images: ["/opengraph-image"],
  },
};

const DELIVERABLES = [
  {
    title: "AI Workflow Automation",
    desc: "Automate multi-step operational routines across forms, email, spreadsheets, databases, and internal apps with deterministic checks.",
  },
  {
    title: "Custom AI Agent Development",
    desc: "Purpose-built agents scoped to specific operational roles with defined tool access, structured outputs, and human oversight.",
  },
  {
    title: "AI Chatbots",
    desc: "Grounded website and support assistants trained on approved company documentation with clean escalation paths to human teams.",
  },
  {
    title: "Conversational AI",
    desc: "Natural dialogue flows for enquiry triage, qualification, FAQs, and appointment assistance across web and supported messaging channels.",
  },
  {
    title: "Business Process Automation",
    desc: "Eliminate manual data entry, status syncing, approval handoffs, and repetitive reporting across back-office operations.",
  },
  {
    title: "CRM Automation",
    desc: "Enrich incoming enquiries, classify lead intent, summarize call/form notes, and route records cleanly into your CRM pipeline.",
  },
  {
    title: "AI-Powered Lead Qualification",
    desc: "Score and route inbound prospects based on clear business criteria, capturing context before your sales team steps in.",
  },
  {
    title: "Document Processing Automation",
    desc: "Extract structured fields from invoices, briefs, applications, and PDFs into validated records ready for review or export.",
  },
  {
    title: "Knowledge Base & RAG Systems",
    desc: "Retrieval-augmented generation assistants that answer internal questions strictly from your indexed SOPs, policies, and product docs.",
  },
  {
    title: "AI Integration with Existing Applications",
    desc: "Add summarization, classification, semantic search, or copilot drawers directly inside your existing web apps and dashboards.",
  },
  {
    title: "Multi-Agent Systems",
    desc: "Coordinated specialist agents handling staged pipelines—such as research, verification, formatting, and handoff—under explicit rules.",
  },
  {
    title: "Custom AI-Powered Business Tools",
    desc: "Tailored internal utilities and web interfaces built in React, Next.js, Node.js, or Python around your team's exact daily workflow.",
  },
];

const AGENT_TYPES = [
  {
    icon: Workflow,
    title: "Workflow & Process Agents",
    summary:
      "Execute repeatable operational sequences across business apps while escalating exceptions to your team.",
    examples: [
      "Lead routing & triage",
      "Task assignment",
      "Invoice & intake processing",
      "Internal approval handoffs",
      "Automated weekly reporting",
    ],
  },
  {
    icon: MessageSquare,
    title: "Conversational Agents",
    summary:
      "Respond promptly to customer and prospect questions using verified business context and clear handoff rules.",
    examples: [
      "Website AI assistants",
      "Customer support chatbots",
      "WhatsApp integration (where supported)",
      "Inbound lead qualification",
      "Appointment scheduling assistance",
    ],
  },
  {
    icon: FileSearch,
    title: "Knowledge & Document Agents",
    summary:
      "Search, summarize, and extract verified answers from internal manuals, contracts, PDFs, and SOP repositories.",
    examples: [
      "Internal knowledge assistants",
      "Semantic document search",
      "PDF & brief summarization",
      "Structured information extraction",
      "RAG-based knowledge retrieval",
    ],
  },
  {
    icon: BrainCircuit,
    title: "Predictive & Decision Support Agents",
    summary:
      "Synthesize operational data into structured summaries, classifications, and decision briefs for human review.",
    examples: [
      "Demand & trend forecasting support",
      "Ticket & enquiry classification",
      "Operational data analysis",
      "Executive decision support briefs",
      "Business intelligence assistance",
    ],
  },
  {
    icon: Eye,
    title: "Vision & Data Agents",
    summary:
      "Convert unstructured scans, forms, and visual documents into clean, validated database entries.",
    examples: [
      "Image & document field extraction",
      "OCR-based intake processing",
      "Form & receipt classification",
      "Structured JSON/CSV normalization",
    ],
  },
  {
    icon: Layers,
    title: "Multi-Agent Systems",
    summary:
      "Coordinate specialized agents across multi-stage workflows with strict schema contracts between each step.",
    examples: [
      "Coordinated research & analysis",
      "Sales-to-support handoff workflows",
      "Multi-step document processing pipelines",
      "Cross-functional workflow orchestration",
    ],
  },
];

const USE_CASES = [
  {
    title: "Lead Capture & Qualification",
    detail: "Structure raw enquiries, verify service fit, draft context notes, and route qualified leads to the right owner.",
  },
  {
    title: "Customer Support Triage",
    detail: "Answer recurring documentation questions accurately and escalate complex tickets with full conversation summaries.",
  },
  {
    title: "Sales Operations",
    detail: "Prepare prospect briefs, organize follow-up reminders, and keep CRM stages cleanly updated after enquiries.",
  },
  {
    title: "Email & Document Processing",
    detail: "Classify incoming attachments, extract structured fields from PDFs or forms, and flag missing details for review.",
  },
  {
    title: "Meeting Scheduling",
    detail: "Collect context, check availability windows, and prepare pre-call summaries without endless back-and-forth.",
  },
  {
    title: "Internal Knowledge Retrieval",
    detail: "Help staff query SOPs, onboarding policies, and technical references with source citations.",
  },
  {
    title: "Automated Reporting",
    detail: "Compile recurring operational digests from databases, spreadsheets, or APIs into readable summaries.",
  },
  {
    title: "E-commerce Support",
    detail: "Assist shoppers with product questions, sizing/policy lookups, and structured order-enquiry routing.",
  },
  {
    title: "CRM Updates & Hygiene",
    detail: "Normalize incoming contact records, detect duplicates, and sync structured notes across tools.",
  },
  {
    title: "Cross-Tool Workflow Orchestration",
    detail: "Connect web applications, webhooks, databases, and notification channels into one traceable pipeline.",
  },
];

const FOUR_STAGE_PROCESS = [
  {
    number: "01",
    title: "Discover",
    desc: "Map real business workflows, measure where manual bottlenecks happen, and prioritize high-leverage automation candidates with clear scope.",
  },
  {
    number: "02",
    title: "Design",
    desc: "Define system architecture, API integration points, permissions, human-approval gates, fallback paths, and measurable acceptance criteria.",
  },
  {
    number: "03",
    title: "Build & Integrate",
    desc: "Develop, evaluate on realistic edge cases, and integrate the automation cleanly into your existing web apps, CRM, or databases.",
  },
  {
    number: "04",
    title: "Monitor & Improve",
    desc: "Track task completion, error rates, latency, and API token costs—refining prompts, rules, and integrations as your workflows evolve.",
  },
];

const GUARDRAILS = [
  {
    title: "Human Approval for Sensitive Actions",
    desc: "Financial writes, outbound commitments, and irreversible updates pause for explicit human sign-off before execution.",
  },
  {
    title: "Least-Privilege Access Controls",
    desc: "Agents only receive scoped API permissions for the exact records and actions required by their workflow.",
  },
  {
    title: "Data Privacy & Minimization",
    desc: "Only necessary fields are sent to external model APIs, with clear data-handling boundaries discussed during scoping.",
  },
  {
    title: "Logging & Auditability",
    desc: "Every trigger, tool call, prompt version, and decision path is logged so your team can inspect why an action occurred.",
  },
  {
    title: "Structured Error Handling",
    desc: "Strict schema validation catches malformed outputs before they ever touch your database or customer channels.",
  },
  {
    title: "Predictable Fallback Behavior",
    desc: "When confidence is low or an external API times out, workflows gracefully route to a human queue instead of guessing.",
  },
  {
    title: "Testing & Evaluation",
    desc: "Workflows are tested against representative inputs, edge cases, and adversarial prompts prior to launch.",
  },
  {
    title: "Cost & Usage Controls",
    desc: "Token budgets, rate limits, caching, and deterministic code paths prevent runaway model bills.",
  },
];

const TECH_STACK = [
  {
    category: "Backend & APIs",
    items: ["Python / Django & DRF", "Node.js & Express", "TypeScript", "REST APIs & Webhooks"],
  },
  {
    category: "Frontend & Internal Tools",
    items: ["Next.js", "React", "Tailwind CSS", "Role-Based Admin UIs"],
  },
  {
    category: "Data & Retrieval",
    items: ["PostgreSQL", "MongoDB", "SQLite", "Vector Search & RAG Pipelines (scoped per project)"],
  },
  {
    category: "AI & Workflow Integration",
    items: [
      "LLM Provider APIs (OpenAI / Anthropic / Gemini evaluated per use case)",
      "Structured Tool Calling & JSON Schemas",
      "Workflow Automation & Queue Workers",
      "Cloud & Container Deployment (Vercel, Docker, VPS)",
    ],
  },
];

const AI_FAQS: FaqItem[] = [
  {
    question: "What is AI automation?",
    answer:
      "AI automation combines traditional software integrations (APIs, webhooks, databases) with language or vision models so systems can handle tasks that involve unstructured text, emails, documents, or natural language—not just rigid if-this-then-that rules.",
  },
  {
    question: "What is the difference between traditional automation and AI agents?",
    answer:
      "Traditional automation follows fixed, deterministic steps (for example, copying a form submission into a spreadsheet). AI agents add reasoning over unstructured inputs and can select among approved tools—such as searching documentation, classifying an enquiry, or drafting a response—within defined guardrails.",
  },
  {
    question: "Can AI agents connect to existing business tools?",
    answer:
      "Yes, provided the tool offers an API, webhook, or database interface. During discovery we verify your exact CRM, helpdesk, email, or custom application endpoints before committing to an integration plan.",
  },
  {
    question: "Can AI automation work with WhatsApp?",
    answer:
      "Yes, where supported through the official WhatsApp Business Platform API or an approved messaging provider. We scope messaging automations around Meta's template and opt-in policies rather than fragile unofficial workarounds.",
  },
  {
    question: "How long does an AI automation project take?",
    answer:
      "A focused single-workflow automation (such as structured lead qualification or document extraction with human review) typically takes 2 to 4 weeks from discovery to tested deployment. Multi-system custom tools or multi-agent pipelines take longer depending on integration complexity and evaluation requirements.",
  },
  {
    question: "Is human approval possible before actions run?",
    answer:
      "Yes—and for sensitive workflows we strongly recommend it. We design human-in-the-loop checkpoints so the AI drafts, extracts, or classifies work, while your team reviews and approves before emails are sent or records are finalized.",
  },
  {
    question: "How is customer data protected?",
    answer:
      "We apply data minimization (sending only required fields), encrypted transport, scoped credentials, and strict access boundaries. We also review model provider data-retention policies during discovery. Note: we do not claim formal SOC 2, HIPAA, or ISO certifications—regulated organizations should review compliance needs with legal counsel during scoping.",
  },
  {
    question: "What does an AI automation project cost?",
    answer:
      "Cost depends on the number of tool integrations, data complexity, custom UI requirements, and ongoing model API usage. After a discovery call we provide a clear fixed-scope or milestone proposal along with estimated third-party API costs so there are no surprises.",
  },
  {
    question: "Can a small business benefit from AI automation?",
    answer:
      "Often small and mid-sized teams see the clearest operational relief because one well-scoped workflow—like enquiry qualification, FAQ triage, or invoice/document sorting—can save hours of repetitive admin work every week without requiring an enterprise budget.",
  },
  {
    question: "How do we begin?",
    answer:
      "Start with a short discovery conversation. Bring 1 to 3 repetitive workflows that slow your team down today; we will assess whether simple software automation or an AI agent is the right fit and outline a practical first milestone.",
  },
];

export default function AiAutomationPage() {
  return (
    <div className="min-h-screen flex flex-col text-[var(--fg)]">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "AI Automation", path: "/services/ai-automation" },
        ])}
      />
      <JsonLd
        data={buildServiceSchema({
          name: "AI Automation & Custom AI Agent Development",
          serviceType: "AI Automation & Workflow Engineering",
          description:
            "Design and build AI-powered agents and workflow automation systems connecting business tools, CRMs, documents, and internal applications with human oversight.",
          path: "/services/ai-automation",
        })}
      />
      <Navigation activeRoute="services" />

      <main id="main-content" className="flex-1 w-full">
        {/* Flagship Publication Hero */}
        <section className="relative w-full border-b border-[var(--st-rule)]">
          <div
            aria-hidden="true"
            className="ng-studio-grid-bg pointer-events-none absolute inset-0 opacity-55"
          />
          <div className="relative mx-auto w-full max-w-[1360px] px-5 pb-16 pt-10 sm:px-10 sm:pb-24 sm:pt-14">
            <nav
              aria-label="Breadcrumb"
              className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--st-rule)] pb-4 font-mono text-[12px] text-[var(--st-ink-subtle)]"
            >
              <div className="flex flex-wrap items-center gap-2">
                <Link href="/" className="transition-colors hover:text-[var(--st-ink)]">
                  Home
                </Link>
                <span aria-hidden="true">/</span>
                <Link href="/services" className="transition-colors hover:text-[var(--st-ink)]">
                  Services
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-[var(--st-ink)]" aria-current="page">
                  AI Automation
                </span>
              </div>
              <span className="text-[var(--st-accent)]">
                Engineering Publication · Flagship Practice 01
              </span>
            </nav>

            <div className="max-w-[1120px]">
              <h1 className="text-[clamp(2.5rem,6vw,5.25rem)] font-semibold leading-[0.96] tracking-[-0.04em] text-[var(--st-ink)]">
                <SplitDisplayText text="Turn repetitive operations into" />{" "}
                <span className="font-serif font-normal italic tracking-[-0.015em] text-[var(--st-accent)]">
                  guarded AI workflows.
                </span>
              </h1>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-10 border-t border-[var(--st-rule)] pt-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-between gap-8 lg:col-span-6">
                <p className="max-w-[52ch] text-[16.5px] leading-[1.7] text-[var(--st-ink-muted)]">
                  We design and build AI-powered agents and deterministic workflow pipelines that
                  connect your CRM, documents, and internal tools—with human approval checkpoints
                  and strict schema boundaries built in from day one.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact?service=AI+Automation+%26+AI+Agents"
                    className="inline-flex items-center gap-2 bg-[var(--st-accent)] px-5 py-3 text-[14px] font-medium text-[var(--st-accent-ink)] transition-opacity hover:opacity-90"
                  >
                    <span>Discuss your AI workflow</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                  <a
                    href="#ai-architecture"
                    className="inline-flex items-center gap-2 border border-[var(--st-rule-strong)] bg-[var(--st-surface)] px-5 py-3 text-[14px] font-medium text-[var(--st-ink)] transition-colors hover:border-[var(--st-ink)]"
                  >
                    <span>Inspect 5-stage diagram</span>
                  </a>
                </div>
              </div>

              <div className="border border-[var(--st-rule)] bg-[var(--st-surface)] p-6 sm:p-8 lg:col-span-6">
                <div className="flex items-center justify-between border-b border-[var(--st-rule)] pb-4 font-mono text-[11.5px]">
                  <span className="text-[var(--st-accent)]">Practical AI delivery principles</span>
                  <Link
                    href="/services/ai-agents"
                    className="ng-studio-link text-[var(--st-ink-muted)] hover:text-[var(--st-ink)]"
                  >
                    <span>Dedicated AI Agents page</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                </div>
                <ul className="mt-5 flex list-none flex-col gap-3.5">
                  {[
                    "Scoped to concrete operational bottlenecks—not vague AI hype",
                    "Deterministic validation paired with LLM reasoning where it adds value",
                    "Human-in-the-loop approvals and scoped permissions by default",
                    "Transparent API usage, fallback logic, and maintainable documentation",
                  ].map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.6] text-[var(--st-ink)]"
                    >
                      <Check
                        size={14}
                        className="mt-1 shrink-0 text-[var(--st-accent)]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive 5-Stage Reference Architecture Diagram */}
        <section id="ai-architecture" className="w-full py-16 sm:py-24">
          <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-10">
            <AiArchitectureDiagram />
          </div>
        </section>

        {/* What We Deliver (12 Scoped Capabilities) */}
        <section className="w-full border-t border-[var(--st-rule)] bg-[var(--st-surface)] py-20 sm:py-28">
          <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-10">
            <div className="mb-14 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="mb-2 font-mono text-[12px] text-[var(--st-accent)]">What we deliver</p>
                <h2 className="text-[clamp(2rem,3.8vw,3.15rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-[var(--st-ink)]">
                  Twelve AI automation capabilities we scope &amp; engineer.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[14.5px] leading-[1.7] text-[var(--st-ink-muted)]">
                  Every capability below is scoped, architected, and developed to match your
                  specific tools, data privacy rules, and budget—rather than sold as an off-the-shelf
                  promise.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 border-l border-t border-[var(--st-rule)] sm:grid-cols-2 lg:grid-cols-3">
              {DELIVERABLES.map((item, idx) => (
                <div
                  key={item.title}
                  className="flex flex-col gap-2.5 border-b border-r border-[var(--st-rule)] bg-[var(--st-ground)]/45 p-6 transition-colors hover:bg-[var(--st-elevated)] sm:p-7"
                >
                  <span className="font-mono text-[11.5px] tabular-nums text-[var(--st-accent)]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-serif text-[23px] leading-[1.16] text-[var(--st-ink)]">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-[1.68] text-[var(--st-ink-muted)]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Agent Taxonomy (6 Editorial Plates) */}
        <section className="w-full border-t border-[var(--st-rule)] py-20 sm:py-28">
          <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-10">
            <div className="mb-14 max-w-[680px]">
              <p className="mb-2 font-mono text-[12px] text-[var(--st-accent)]">Agent taxonomy</p>
              <h2 className="text-[clamp(2rem,3.8vw,3.15rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-[var(--st-ink)]">
                Six types of AI agents we architect.
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.7] text-[var(--st-ink-muted)]">
                Different workflows require different autonomy levels, retrieval methods, and review
                checkpoints.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {AGENT_TYPES.map((agent, idx) => {
                const Icon = agent.icon;
                return (
                  <article
                    key={agent.title}
                    className="flex flex-col justify-between gap-6 border border-[var(--st-rule)] bg-[var(--st-surface)] p-6 sm:p-7"
                  >
                    <div>
                      <div className="mb-5 flex items-center justify-between border-b border-[var(--st-rule)] pb-4">
                        <span className="font-mono text-[11.5px] text-[var(--st-ink-subtle)]">
                          Pattern 0{idx + 1}
                        </span>
                        <Icon
                          size={17}
                          strokeWidth={1.7}
                          className="text-[var(--st-accent)]"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="font-serif text-[26px] leading-[1.14] text-[var(--st-ink)]">
                        {agent.title}
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-[1.68] text-[var(--st-ink-muted)]">
                        {agent.summary}
                      </p>
                    </div>

                    <ul className="flex list-none flex-col gap-2 border-t border-[var(--st-rule)] pt-4">
                      {agent.examples.map((ex) => (
                        <li
                          key={ex}
                          className="flex items-start gap-2 text-[13.5px] text-[var(--st-ink)]"
                        >
                          <span
                            className="mt-2 h-[1.5px] w-2.5 shrink-0 bg-[var(--st-accent)]"
                            aria-hidden="true"
                          />
                          <span>{ex}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Business Use Cases (10 Practical Applications) */}
        <section
          id="ai-use-cases"
          className="w-full border-t border-[var(--st-rule)] bg-[var(--st-surface)] py-20 sm:py-28"
        >
          <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-10">
            <div className="mb-14 max-w-[680px]">
              <p className="mb-2 font-mono text-[12px] text-[var(--st-accent)]">
                Real-world applications
              </p>
              <h2 className="text-[clamp(2rem,3.8vw,3.15rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-[var(--st-ink)]">
                Where AI automation delivers practical operational value.
              </h2>
            </div>

            <div className="grid grid-cols-1 border-t border-[var(--st-rule)] md:grid-cols-2 md:gap-x-10">
              {USE_CASES.map((uc, idx) => (
                <div
                  key={uc.title}
                  className="flex items-start gap-5 border-b border-[var(--st-rule)] py-6"
                >
                  <span className="mt-1 shrink-0 font-mono text-[12px] tabular-nums text-[var(--st-accent)]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-[var(--st-ink)]">
                      {uc.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-[1.65] text-[var(--st-ink-muted)]">
                      {uc.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4-Stage AI Automation Process */}
        <section className="w-full border-t border-[var(--st-rule)] py-20 sm:py-28">
          <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-10">
            <div className="mb-14 max-w-[680px]">
              <p className="mb-2 font-mono text-[12px] text-[var(--st-ink-subtle)]">
                Delivery cadence
              </p>
              <h2 className="text-[clamp(2rem,3.8vw,3.15rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-[var(--st-ink)]">
                How we take an automation from idea to daily operations.
              </h2>
            </div>

            <ol className="grid list-none grid-cols-1 divide-y divide-[var(--st-rule)] border-y border-[var(--st-rule)] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
              {FOUR_STAGE_PROCESS.map((stage) => (
                <li key={stage.number} className="flex flex-col gap-3 p-6 sm:p-8">
                  <span className="font-serif text-[40px] leading-none text-[var(--st-accent)]">
                    {stage.number}
                  </span>
                  <h3 className="mt-2 text-[20px] font-semibold tracking-[-0.02em] text-[var(--st-ink)]">
                    {stage.title}
                  </h3>
                  <p className="text-[14px] leading-[1.68] text-[var(--st-ink-muted)]">
                    {stage.desc}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Responsible AI & Guardrails */}
        <section className="w-full border-t border-[var(--st-rule)] bg-[var(--st-surface)] py-20 sm:py-28">
          <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-10">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
              <div className="lg:sticky lg:top-24 lg:col-span-4">
                <span className="mb-3 inline-flex items-center gap-2 font-mono text-[12px] text-[var(--st-accent)]">
                  <Lock size={14} aria-hidden="true" />
                  <span>Responsible AI &amp; guardrails</span>
                </span>
                <h2 className="text-[clamp(1.85rem,3.2vw,2.75rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[var(--st-ink)]">
                  Control, auditability, and safe failure modes.
                </h2>
                <p className="mt-4 text-[14.5px] leading-[1.7] text-[var(--st-ink-muted)]">
                  AI systems should never operate as black boxes with unrestricted access to your
                  business tools. We engineer clear oversight boundaries into every workflow.
                </p>
                <p className="mt-5 border-l-2 border-[var(--st-warn)] bg-[var(--st-elevated)] p-4 text-[12.5px] leading-relaxed text-[var(--st-ink-muted)]">
                  Honest note: We implement practical security engineering and privacy controls, but
                  we do not claim formal regulatory certifications (such as SOC 2 or HIPAA).
                  Regulated teams should align compliance review during project scoping.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
                {GUARDRAILS.map((g) => (
                  <div
                    key={g.title}
                    className="border border-[var(--st-rule)] bg-[var(--st-ground)] p-5 sm:p-6"
                  >
                    <h3 className="text-[17px] font-semibold tracking-[-0.015em] text-[var(--st-ink)]">
                      {g.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.65] text-[var(--st-ink-muted)]">
                      {g.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Honest AI Technology Stack */}
        <section className="w-full border-t border-[var(--st-rule)] py-20 sm:py-24">
          <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-10">
            <div className="mb-12 max-w-[680px]">
              <p className="mb-2 font-mono text-[12px] text-[var(--st-ink-subtle)]">
                Technology stack
              </p>
              <h2 className="text-[clamp(1.85rem,3.4vw,2.85rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[var(--st-ink)]">
                Grounded in engineering stacks we actually deliver.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-[var(--st-ink-muted)]">
                We choose proven languages, APIs, and databases matched to your existing systems—no
                decorative vendor badges or unnecessary lock-in.
              </p>
            </div>

            <div className="grid grid-cols-1 border-l border-t border-[var(--st-rule)] sm:grid-cols-2 lg:grid-cols-4">
              {TECH_STACK.map((group) => (
                <div
                  key={group.category}
                  className="border-b border-r border-[var(--st-rule)] bg-[var(--st-surface)] p-6"
                >
                  <h3 className="mb-4 font-mono text-[12px] text-[var(--st-accent)]">
                    {group.category}
                  </h3>
                  <ul className="flex list-none flex-col gap-2.5 text-[14px] text-[var(--st-ink)]">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 leading-snug">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--st-accent)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* AI Automation FAQ */}
        <section className="w-full border-t border-[var(--st-rule)] bg-[var(--st-surface)] py-20 sm:py-28">
          <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-10">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
              <div className="lg:sticky lg:top-24 lg:col-span-4">
                <p className="mb-2 font-mono text-[12px] text-[var(--st-accent)]">
                  Frequently asked questions
                </p>
                <h2 className="text-[clamp(1.85rem,3.2vw,2.65rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--st-ink)]">
                  Practical answers before you scope.
                </h2>
                <p className="mt-4 text-[14.5px] leading-[1.7] text-[var(--st-ink-muted)]">
                  Straightforward details on timelines, tool integrations, data handling, and where
                  AI makes sense.
                </p>
                <div className="mt-6 flex flex-col gap-2.5 border-t border-[var(--st-rule)] pt-5 text-[13.5px]">
                  <Link
                    href="/blog/ai-agents-vs-traditional-automation"
                    className="ng-studio-link w-fit text-[var(--st-accent)]"
                  >
                    <span>Read: AI Agents vs Traditional Automation</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                  <Link
                    href="/blog/what-is-business-process-automation"
                    className="ng-studio-link w-fit text-[var(--st-accent)]"
                  >
                    <span>Read: What Is Business Process Automation?</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-8">
                <FaqAccordion items={AI_FAQS} idPrefix="ai-automation-faq" />
              </div>
            </div>
          </div>
        </section>

        {/* Flagship CTA */}
        <GlassCtaSection
          title="Find the work your business should stop doing manually."
          description="Walk us through the repetitive tasks, enquiry bottlenecks, or document handoffs slowing your team down. We will outline a realistic, guarded first milestone."
          primaryLabel="Book an AI Discovery Call"
          primaryHref="/contact?service=AI+Automation+%26+AI+Agents"
          secondaryLabel="Explore Custom AI Agents"
          secondaryHref="/services/ai-agents"
        />
      </main>

      <Footer />
    </div>
  );
}
