"use client";
import React, { useRef, useState } from "react";
import { Cpu, Database, ShieldCheck, UserCheck, Webhook } from "lucide-react";
import { ArchitectureBeam } from "../studio/ArchitectureBeam";
import { StudioTabs } from "../studio/StudioPrimitives";

interface AiScenario {
  id: string;
  label: string;
  meta: string;
  summary: string;
  stages: {
    trigger: { title: string; detail: string };
    guard: { title: string; detail: string };
    agent: { title: string; detail: string };
    approval: { title: string; detail: string };
    output: { title: string; detail: string };
  };
  specs: {
    approvalRule: string;
    securityControl: string;
    reliabilityFallback: string;
  };
}

const SCENARIOS: AiScenario[] = [
  {
    id: "lead-ops",
    label: "Lead qualification & CRM",
    meta: "01",
    summary:
      "Classifies inbound enquiries, structures project scope context, drafts a tailored response brief, and pauses for human approval before any outbound email or CRM write.",
    stages: {
      trigger: {
        title: "Inbound trigger",
        detail: "Website brief, email thread, or webhook payload",
      },
      guard: {
        title: "Policy & schema guard",
        detail: "Payload cap, rate limit, PII filter, schema parse",
      },
      agent: {
        title: "Qualification agent",
        detail: "Intent score + service match + typed JSON brief",
      },
      approval: {
        title: "Human approval gate",
        detail: "Operator reviews draft & confirms or edits",
      },
      output: {
        title: "Verified CRM write",
        detail: "Idempotent record update + immutable audit log",
      },
    },
    specs: {
      approvalRule:
        "Zero autonomous external sending. Outbound messages stay queued until an authorized team member explicitly approves.",
      securityControl:
        "Strict JSON schema validation, prompt-injection boundary separation, and per-IP rate controls before model invocation.",
      reliabilityFallback:
        "If a model provider times out or returns malformed output, deterministic rules route the raw enquiry so zero leads are lost.",
    },
  },
  {
    id: "doc-pipeline",
    label: "Document & invoice pipeline",
    meta: "02",
    summary:
      "Extracts line items from PDFs, briefs, and receipts into typed schemas, flags low-confidence totals, and routes exceptions to human reviewers before export.",
    stages: {
      trigger: {
        title: "Document ingest",
        detail: "Verified PDF upload or watched inbox folder",
      },
      guard: {
        title: "File & MIME gate",
        detail: "Type allow-list, size bound, page-count cap",
      },
      agent: {
        title: "Structured extractor",
        detail: "OCR + typed JSON line items + confidence score",
      },
      approval: {
        title: "Exception sign-off",
        detail: "Human verifies flagged totals & vendor matches",
      },
      output: {
        title: "Accounting ledger",
        detail: "Deduplicated entry + source SHA-256 reference",
      },
    },
    specs: {
      approvalRule:
        "Any document below 0.95 field confidence or above spend threshold halts automatically for manual sign-off.",
      securityControl:
        "Read-only source mounts, SHA-256 deduplication, and minimal field transmission to external model endpoints.",
      reliabilityFallback:
        "Deterministic arithmetic cross-checks (subtotal + tax = total) catch extraction drift before ledger sync.",
    },
  },
  {
    id: "rag-assistant",
    label: "Internal knowledge RAG",
    meta: "03",
    summary:
      "Grounds internal support and engineering answers strictly in approved SOPs and documentation with inline citations and explicit refusal when evidence is absent.",
    stages: {
      trigger: {
        title: "Staff query",
        detail: "Authenticated internal chat or helpdesk ticket",
      },
      guard: {
        title: "ACL & scope filter",
        detail: "Role-filtered document index + query bounds",
      },
      agent: {
        title: "Citation RAG agent",
        detail: "Hybrid vector/BM25 retrieval + grounded answer",
      },
      approval: {
        title: "Escalation gate",
        detail: "Customer-facing responses require staff review",
      },
      output: {
        title: "Cited response & log",
        detail: "Answer linked to source sections + trace log",
      },
    },
    specs: {
      approvalRule:
        "Internal answers display source excerpts directly; customer-facing responses pause for explicit staff confirmation.",
      securityControl:
        "Document-level permission filtering runs prior to retrieval so restricted records never enter prompt context.",
      reliabilityFallback:
        "When retrieval similarity drops below threshold, the agent returns an explicit refusal instead of fabricating an answer.",
    },
  },
];

export default function AiArchitectureDiagram() {
  const [activeId, setActiveId] = useState<string>(SCENARIOS[0].id);
  const scenario = SCENARIOS.find((s) => s.id === activeId) ?? SCENARIOS[0];

  const diagramRef = useRef<HTMLDivElement>(null);
  const nodeTriggerRef = useRef<HTMLDivElement>(null);
  const nodeGuardRef = useRef<HTMLDivElement>(null);
  const nodeAgentRef = useRef<HTMLDivElement>(null);
  const nodeApprovalRef = useRef<HTMLDivElement>(null);
  const nodeOutputRef = useRef<HTMLDivElement>(null);

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--st-rule-strong)] bg-[var(--st-surface)] shadow-[var(--glass-shadow)]">
      {/* Diagram Header */}
      <div className="flex flex-col gap-5 border-b border-[var(--st-rule)] p-6 sm:p-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-[660px]">
          <p className="font-mono text-[15.5px] text-[var(--st-accent)]">
            Interactive reference architecture
          </p>
          <h2 className="mt-2 font-serif text-[clamp(1.85rem,3.2vw,2.75rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[var(--st-ink)]">
            How guarded AI workflows operate in production.
          </h2>
        </div>
        <StudioTabs
          ariaLabel="AI Automation workflow scenarios"
          activeId={scenario.id}
          onChange={setActiveId}
          items={SCENARIOS.map((sc) => ({ id: sc.id, label: sc.label, meta: sc.meta }))}
        />
      </div>

      {/* Active Scenario Summary & 5-Stage Beam Pipeline */}
      <div
        role="tabpanel"
        id={`studio-panel-${scenario.id}`}
        aria-labelledby={`studio-tab-${scenario.id}`}
        className="p-6 sm:p-8 lg:p-10"
      >
        <p className="mb-8 max-w-[74ch] text-[15.5px] leading-[1.68] text-[var(--st-ink-muted)]">
          {scenario.summary}
        </p>

        <div
          ref={diagramRef}
          className="relative grid grid-cols-1 gap-4 md:grid-cols-5 md:gap-4"
        >
          {/* SVG Animated Beams (Adapted from Magic UI Animated Beam) */}
          <div className="pointer-events-none absolute inset-0 hidden md:block">
            <ArchitectureBeam
              containerRef={diagramRef}
              fromRef={nodeTriggerRef}
              toRef={nodeGuardRef}
              delay={0}
            />
            <ArchitectureBeam
              containerRef={diagramRef}
              fromRef={nodeGuardRef}
              toRef={nodeAgentRef}
              delay={0.55}
            />
            <ArchitectureBeam
              containerRef={diagramRef}
              fromRef={nodeAgentRef}
              toRef={nodeApprovalRef}
              delay={1.1}
            />
            <ArchitectureBeam
              containerRef={diagramRef}
              fromRef={nodeApprovalRef}
              toRef={nodeOutputRef}
              delay={1.65}
            />
          </div>

          <div
            ref={nodeTriggerRef}
            className="relative z-10 flex flex-col justify-between border border-[var(--st-rule)] bg-[var(--st-elevated)] p-4"
          >
            <div className="flex items-center justify-between font-mono text-[15.5px] text-[var(--st-ink-subtle)]">
              <span>01</span>
              <Webhook size={14} aria-hidden="true" />
            </div>
            <div className="mt-5">
              <h3 className="text-[15.5px] font-semibold text-[var(--st-ink)]">
                {scenario.stages.trigger.title}
              </h3>
              <p className="mt-1.5 text-[15.5px] leading-[1.52] text-[var(--st-ink-muted)]">
                {scenario.stages.trigger.detail}
              </p>
            </div>
          </div>

          <div
            ref={nodeGuardRef}
            className="relative z-10 flex flex-col justify-between border border-[var(--st-rule)] bg-[var(--st-elevated)] p-4"
          >
            <div className="flex items-center justify-between font-mono text-[15.5px] text-[var(--st-ink-subtle)]">
              <span>02</span>
              <ShieldCheck size={14} aria-hidden="true" />
            </div>
            <div className="mt-5">
              <h3 className="text-[15.5px] font-semibold text-[var(--st-ink)]">
                {scenario.stages.guard.title}
              </h3>
              <p className="mt-1.5 text-[15.5px] leading-[1.52] text-[var(--st-ink-muted)]">
                {scenario.stages.guard.detail}
              </p>
            </div>
          </div>

          <div
            ref={nodeAgentRef}
            className="relative z-10 flex flex-col justify-between border border-[var(--st-rule-strong)] bg-[var(--st-elevated)] p-4"
          >
            <div className="flex items-center justify-between font-mono text-[15.5px] text-[var(--st-brass)]">
              <span>03 · LLM</span>
              <Cpu size={14} aria-hidden="true" />
            </div>
            <div className="mt-5">
              <h3 className="text-[15.5px] font-semibold text-[var(--st-ink)]">
                {scenario.stages.agent.title}
              </h3>
              <p className="mt-1.5 text-[15.5px] leading-[1.52] text-[var(--st-ink-muted)]">
                {scenario.stages.agent.detail}
              </p>
            </div>
          </div>

          <div
            ref={nodeApprovalRef}
            className="relative z-10 flex flex-col justify-between border border-[var(--st-accent)] bg-[var(--st-ground)] p-4"
          >
            <div className="flex items-center justify-between font-mono text-[15.5px] text-[var(--st-accent)]">
              <span>04 · Gate</span>
              <UserCheck size={14} aria-hidden="true" />
            </div>
            <div className="mt-5">
              <h3 className="text-[15.5px] font-semibold text-[var(--st-ink)]">
                {scenario.stages.approval.title}
              </h3>
              <p className="mt-1.5 text-[15.5px] leading-[1.52] text-[var(--st-ink-muted)]">
                {scenario.stages.approval.detail}
              </p>
            </div>
          </div>

          <div
            ref={nodeOutputRef}
            className="relative z-10 flex flex-col justify-between border border-[var(--st-rule)] bg-[var(--st-elevated)] p-4"
          >
            <div className="flex items-center justify-between font-mono text-[15.5px] text-[var(--st-ok)]">
              <span>05 · Out</span>
              <Database size={14} aria-hidden="true" />
            </div>
            <div className="mt-5">
              <h3 className="text-[15.5px] font-semibold text-[var(--st-ink)]">
                {scenario.stages.output.title}
              </h3>
              <p className="mt-1.5 text-[15.5px] leading-[1.52] text-[var(--st-ink-muted)]">
                {scenario.stages.output.detail}
              </p>
            </div>
          </div>
        </div>

        {/* Dynamic Engineering Spec Strip */}
        <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[var(--st-rule)] pt-7 md:grid-cols-3">
          <div>
            <h4 className="font-mono text-[15.5px] text-[var(--st-accent)]">Human approval stage</h4>
            <p className="mt-2 text-[15.5px] leading-[1.65] text-[var(--st-ink-muted)]">
              {scenario.specs.approvalRule}
            </p>
          </div>
          <div>
            <h4 className="font-mono text-[15.5px] text-[var(--st-brass)]">
              Security &amp; boundary controls
            </h4>
            <p className="mt-2 text-[15.5px] leading-[1.65] text-[var(--st-ink-muted)]">
              {scenario.specs.securityControl}
            </p>
          </div>
          <div>
            <h4 className="font-mono text-[15.5px] text-[var(--st-ink-subtle)]">
              Deterministic fallback
            </h4>
            <p className="mt-2 text-[15.5px] leading-[1.65] text-[var(--st-ink-muted)]">
              {scenario.specs.reliabilityFallback}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
