import React from "react";
import Link from "next/link";
import { Code, Cpu, Bot, Search, ArrowRight } from "lucide-react";
import { MotionReveal, StaggerGrid, StaggerItem, Tilt3DCard } from "./MotionPrimitives";

const CORE_SERVICES = [
  {
    number: "01",
    icon: Code,
    title: "Web development",
    category: "Engineering",
    href: "/services/web-development",
    problem: "Slow templates and heavy page builders hurt Core Web Vitals and cost qualified leads.",
    solution:
      "We build custom Next.js, TypeScript, and Shopify storefronts engineered for fast loads, clean semantic HTML, and direct ownership.",
    outcomes: ["Sub-2s load targets", "Bespoke component systems", "Mobile-first checkout flows"],
    cta: "Web development scope",
  },
  {
    number: "02",
    icon: Cpu,
    title: "SaaS & software systems",
    category: "Product architecture",
    href: "/services/software-development",
    problem: "Early prototypes often stall when authentication, billing, and data integrity enter production.",
    solution:
      "We architect full-stack SaaS applications, internal operational dashboards, and documented REST APIs with strict database safety.",
    outcomes: ["Structured MVP delivery", "Internal operations dashboards", "Role-based auth & billing"],
    cta: "Software engineering scope",
  },
  {
    number: "03",
    icon: Bot,
    title: "AI automation & agents",
    category: "Guarded workflows",
    href: "/services/ai-automation",
    problem: "Repetitive lead triage, inbox routing, and reporting drain engineering and operations hours.",
    solution:
      "We deploy grounded AI workflows, RAG assistants, and CRM integrations with explicit human approval gates and clear fallback logic.",
    outcomes: ["Human-in-the-loop approvals", "CRM & intake routing", "Audit-logged executions"],
    cta: "AI automation scope",
  },
  {
    number: "04",
    icon: Search,
    title: "Technical SEO & search",
    category: "Organic demand",
    href: "/services/seo-digital-marketing",
    problem: "Rising ad costs erode margins when a site lacks crawlable architecture and topical authority.",
    solution:
      "We fix technical crawlability, Core Web Vitals, structured JSON-LD schema, and search-intent content clusters that compound over time.",
    outcomes: ["Technical & schema audits", "Hub-and-spoke topic clusters", "Local & international SEO"],
    cta: "Technical SEO scope",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="band-field-guide w-full py-20 md:py-28 border-t border-[var(--band-border)]"
      aria-labelledby="services-heading"
    >
      <div className="w-full max-w-[1320px] mx-auto px-5 md:px-8">
        {/* Header Row */}
        <MotionReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-8">
              <div className="font-mono text-[12px] text-[var(--band-subtle)] mb-3">
                01 · Service architecture
              </div>
              <h2
                id="services-heading"
                className="font-sans text-[32px] sm:text-[42px] md:text-[48px] font-semibold leading-[1.08] tracking-[-0.025em] text-[var(--band-fg)]"
              >
                Core engineering and search systems built to own
              </h2>
            </div>
            <div className="lg:col-span-4">
              <p className="text-[15px] text-[var(--band-muted)] leading-relaxed m-0">
                No bloated templates or vague retainers. Every engagement ships documented infrastructure, clean code, and measurable technical foundations.
              </p>
            </div>
          </div>
        </MotionReveal>

        {/* Field Guide Signature: Three 3D Tactile Print Color-Block Moments */}
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <StaggerItem>
            <div className="fg-block-cobalt fg-block-3d rounded-[8px] p-6 flex flex-col justify-between min-h-[128px]">
              <div className="font-mono text-[11.5px] text-white/80">01 · Performance</div>
              <div>
                <div className="font-sans text-[22px] font-semibold tracking-[-0.02em] leading-tight">
                  95+ Lighthouse targets
                </div>
                <div className="text-[13px] text-white/80 mt-1">
                  Server-rendered Next.js, AVIF media, lean bundles
                </div>
              </div>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="fg-block-forest fg-block-3d rounded-[8px] p-6 flex flex-col justify-between min-h-[128px]">
              <div className="font-mono text-[11.5px] text-white/85">02 · Security &amp; trust</div>
              <div>
                <div className="font-sans text-[22px] font-semibold tracking-[-0.02em] leading-tight">
                  Hardened CSP &amp; approvals
                </div>
                <div className="text-[13px] text-white/85 mt-1">
                  OWASP headers, input sanitization, human-gated AI
                </div>
              </div>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="fg-block-charcoal fg-block-3d rounded-[8px] p-6 flex flex-col justify-between min-h-[128px]">
              <div className="font-mono text-[11.5px] text-white/70">03 · Delivery</div>
              <div>
                <div className="font-sans text-[22px] font-semibold tracking-[-0.02em] leading-tight">
                  Direct engineer access
                </div>
                <div className="text-[13px] text-white/75 mt-1">
                  Weekly milestones across USA, UK, Canada, UAE &amp; PK
                </div>
              </div>
            </div>
          </StaggerItem>
        </StaggerGrid>

        {/* 2x2 Optical Glass 3D Tilt Cards */}
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {CORE_SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <StaggerItem key={s.title} className="h-full">
                <Tilt3DCard
                  maxTilt={5.5}
                  sheenTone="light"
                  className="glass-field border border-[var(--band-border)] hover:border-[var(--band-accent)]/50 rounded-[8px] p-6 md:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 pb-5 mb-5 border-b border-[var(--band-border)]">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[12px] text-[var(--band-subtle)] tabular-nums">
                          {s.number}
                        </span>
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-[6px] bg-[var(--band-raised)] border border-[var(--band-border)] transition-transform duration-200 group-hover:scale-105 group-hover:border-[var(--band-accent)]/40">
                          <Icon size={16} strokeWidth={1.5} className="text-[var(--band-fg)]" aria-hidden="true" />
                        </span>
                      </div>
                      <span className="font-mono text-[11.5px] text-[var(--band-subtle)]">
                        {s.category}
                      </span>
                    </div>

                    <h3 className="font-sans text-[22px] sm:text-[24px] font-semibold tracking-[-0.02em] text-[var(--band-fg)] mb-3">
                      {s.title}
                    </h3>

                    <p className="text-[13.5px] text-[var(--band-subtle)] leading-relaxed mb-3">
                      <span className="font-medium text-[var(--band-fg)]">Bottleneck:</span> {s.problem}
                    </p>
                    <p className="text-[14px] text-[var(--band-muted)] leading-relaxed mb-6">
                      {s.solution}
                    </p>
                  </div>

                  <div>
                    <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2 py-4 border-t border-[var(--band-border)] mb-5 list-none m-0 px-0">
                      {s.outcomes.map((out) => (
                        <li
                          key={out}
                          className="text-[12px] text-[var(--band-fg)] bg-[var(--band-raised)] border border-[var(--band-border)] rounded-[4px] px-2.5 py-1.5"
                        >
                          {out}
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={s.href}
                      className="group/link inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--band-accent)] hover:opacity-85 transition-opacity"
                    >
                      <span>{s.cta}</span>
                      <ArrowRight
                        size={14}
                        strokeWidth={1.5}
                        className="transition-transform duration-200 group-hover/link:translate-x-1"
                      />
                    </Link>
                  </div>
                </Tilt3DCard>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        <MotionReveal delay={0.08}>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[var(--band-border)]">
            <p className="text-[13.5px] text-[var(--band-muted)] m-0">
              Also delivering Shopify storefronts, custom AI agents, and short-form video production.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/services"
                className="btn-motion group inline-flex items-center gap-1.5 h-9 px-4 rounded-[6px] glass-field border border-[var(--band-border-strong)] text-[13px] font-medium text-[var(--band-fg)] hover:border-[var(--band-accent)]"
              >
                <span>All services</span>
                <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/services/ecommerce"
                className="btn-motion inline-flex items-center gap-1.5 h-9 px-4 rounded-[6px] glass-field border border-[var(--band-border)] text-[13px] font-medium text-[var(--band-muted)] hover:text-[var(--band-fg)]"
              >
                <span>Shopify &amp; e-commerce</span>
              </Link>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
