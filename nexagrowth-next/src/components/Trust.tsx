"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MotionReveal, Tilt3DCard } from "./MotionPrimitives";
import {
  VercelIcon,
  ShopifyIcon,
  GoogleCloudIcon,
  StripeIcon,
  NextjsIcon,
  OpenAiIcon,
} from "./BrandIcons";

const METHODOLOGY = [
  {
    step: "01",
    title: "Discovery & baseline audit",
    summary: "Trace technical bottlenecks, search gaps, and manual operational overhead before writing code.",
    deliverable: "Written architecture & technical SEO baseline",
  },
  {
    step: "02",
    title: "System & content blueprint",
    summary: "Define routes, database schema, AI approval boundaries, and keyword topic clusters.",
    deliverable: "Milestone schedule & specification sheet",
  },
  {
    step: "03",
    title: "Engineering & integration",
    summary: "Ship modular Next.js, TypeScript, Shopify, or Python workflows with automated QA checks.",
    deliverable: "Staging preview, source repository & CSP headers",
  },
  {
    step: "04",
    title: "Launch & steady iteration",
    summary: "Verify Search Console indexation, Core Web Vitals, and workflow logs—refining on real data.",
    deliverable: "Post-launch telemetry & handover documentation",
  },
];

const INDUSTRIES = [
  "E-commerce & Shopify",
  "SaaS & Technology",
  "Real Estate",
  "Healthcare",
  "Construction & Trades",
  "Professional Services",
];

const TECH_ECOSYSTEM = [
  { name: "Next.js", icon: <NextjsIcon className="w-4 h-4" /> },
  { name: "Vercel", icon: <VercelIcon className="w-4 h-4" /> },
  { name: "Shopify", icon: <ShopifyIcon className="w-4 h-4" /> },
  { name: "Stripe", icon: <StripeIcon className="w-4 h-4" /> },
  { name: "Google Cloud", icon: <GoogleCloudIcon className="w-4 h-4" /> },
  { name: "OpenAI", icon: <OpenAiIcon className="w-4 h-4" /> },
];

export default function Trust() {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <section
      id="trust"
      className="band-notebook w-full py-20 md:py-28 border-t border-[var(--band-border)]"
      aria-labelledby="trust-heading"
    >
      <div className="w-full max-w-[1320px] mx-auto px-5 md:px-8">
        {/* Editorial Intro */}
        <MotionReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-[var(--band-border)]">
            <div className="lg:col-span-7">
              <div className="font-mono text-[12px] text-[var(--band-subtle)] mb-3">
                03 · Working notes &amp; engineering ethos
              </div>
              <h2
                id="trust-heading"
                className="font-serif text-[36px] sm:text-[46px] md:text-[52px] font-normal leading-[1.08] tracking-[-0.02em] text-[var(--band-fg)]"
              >
                Built on clear specifications, real repositories, and honest reporting
              </h2>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-end gap-5">
              <p className="text-[15px] text-[var(--band-muted)] leading-relaxed m-0">
                We operate remote-first from Pakistan for founders and teams across the USA, UK, Canada, and UAE. Every scope starts with a plain-language technical audit—no manufactured urgency or black-box deliverables.
              </p>
              <div className="notebook-callout glass-notebook p-4 text-[13.5px] leading-relaxed">
                <strong className="font-medium text-[var(--band-fg)]">Margin note:</strong> We separate technical SEO execution from search-engine guarantees, and keep human approval in front of every AI automation.
              </div>
            </div>
          </div>
        </MotionReveal>

        {/* 4-Stage Editorial Methodology Ledger */}
        <MotionReveal delay={0.05}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-14 border-b border-[var(--band-border)]">
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div>
                <div className="font-mono text-[12px] text-[var(--band-subtle)] mb-2">
                  Delivery process
                </div>
                <h3 className="font-serif text-[28px] sm:text-[34px] font-normal leading-tight text-[var(--band-fg)] mb-4">
                  Four stages from audit to steady growth
                </h3>
                <p className="text-[14.5px] text-[var(--band-muted)] leading-relaxed m-0">
                  Select any stage to inspect the exact deliverable handed over before moving forward.
                </p>
              </div>

              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Delivery stages">
                {METHODOLOGY.map((m, idx) => {
                  const active = activeStage === idx;
                  return (
                    <button
                      key={m.step}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveStage(idx)}
                      className={`relative h-9 px-3.5 rounded-[6px] font-mono text-[12.5px] tabular-nums border transition-colors cursor-pointer ${
                        active
                          ? "border-transparent text-[var(--band-btn-fg)]"
                          : "glass-notebook border-[var(--band-border)] text-[var(--band-muted)] hover:text-[var(--band-fg)] hover:border-[var(--band-border-strong)]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="trust-stage-pill"
                          transition={{ type: "spring", stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-[6px] bg-[var(--band-btn-bg)]"
                        />
                      )}
                      <span className="relative z-10">{m.step}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <Tilt3DCard
                maxTilt={3.5}
                sheenTone="light"
                className="glass-notebook border border-[var(--band-border)] hover:border-[var(--band-border-strong)] rounded-[10px] p-6 md:p-9"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={METHODOLOGY[activeStage].step}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="flex items-baseline justify-between gap-4 pb-4 mb-6 border-b border-[var(--band-border)]">
                      <span className="font-serif text-[44px] leading-none text-[var(--band-accent)] tabular-nums">
                        {METHODOLOGY[activeStage].step}
                      </span>
                      <span className="font-mono text-[12px] text-[var(--band-subtle)]">
                        Stage {activeStage + 1} of {METHODOLOGY.length}
                      </span>
                    </div>

                    <h4 className="font-serif text-[26px] sm:text-[30px] font-normal text-[var(--band-fg)] mb-3">
                      {METHODOLOGY[activeStage].title}
                    </h4>
                    <p className="text-[15px] text-[var(--band-muted)] leading-relaxed mb-6">
                      {METHODOLOGY[activeStage].summary}
                    </p>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-[var(--band-border)]">
                      <div className="text-[13px] text-[var(--band-muted)]">
                        <span className="font-mono text-[11.5px] text-[var(--band-subtle)] mr-2">Deliverable:</span>
                        <span className="font-medium text-[var(--band-fg)]">{METHODOLOGY[activeStage].deliverable}</span>
                      </div>
                      <a
                        href="#contact"
                        className="group/link inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--band-accent)] hover:opacity-80 transition-opacity shrink-0"
                      >
                        <span>Start discovery</span>
                        <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-200 group-hover/link:translate-x-1" />
                      </a>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </Tilt3DCard>
            </div>
          </div>
        </MotionReveal>

        {/* Industries & Core Ecosystem Strip */}
        <MotionReveal delay={0.08}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-12 items-start">
            <div className="lg:col-span-6">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[12px] text-[var(--band-subtle)]">Industries served</span>
                <Link
                  href="/industries"
                  className="group text-[13px] font-medium text-[var(--band-accent)] hover:opacity-80 inline-flex items-center gap-1"
                >
                  <span>View all industries</span>
                  <ArrowRight size={13} strokeWidth={1.5} className="transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
              <div className="flex flex-wrap gap-2">
                {INDUSTRIES.map((ind) => (
                  <Link
                    key={ind}
                    href="/industries"
                    className="glass-notebook hover-lift text-[13px] text-[var(--band-fg)] border border-[var(--band-border)] hover:border-[var(--band-accent)]/60 rounded-[6px] px-3 py-1.5"
                  >
                    {ind}
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="font-mono text-[12px] text-[var(--band-subtle)] mb-4">
                Production ecosystem
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {TECH_ECOSYSTEM.map((partner) => (
                  <div
                    key={partner.name}
                    className="group glass-notebook hover-lift flex items-center gap-2.5 px-3 py-2 rounded-[6px] border border-[var(--band-border)] hover:border-[var(--band-border-strong)] text-[var(--band-fg)]"
                  >
                    <span className="text-[var(--band-muted)] shrink-0 transition-transform duration-200 group-hover:scale-110">
                      {partner.icon}
                    </span>
                    <span className="text-[13px] font-medium">{partner.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
