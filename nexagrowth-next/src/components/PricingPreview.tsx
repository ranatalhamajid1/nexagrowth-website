import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { MotionReveal, StaggerGrid, StaggerItem, Tilt3DCard } from "./MotionPrimitives";

const PREVIEW_PLANS = [
  {
    index: "01",
    name: "Starter",
    price: "PKR 45,000",
    period: "one-time",
    focus: "Launch & landing page",
    delivs: [
      "Custom responsive landing page",
      "Technical SEO & metadata baseline",
      "Analytics & Search Console setup",
      "Structured review round",
    ],
    cta: "Inspect Starter",
    featured: false,
  },
  {
    index: "02",
    name: "Growth",
    price: "PKR 95,000",
    period: "per month",
    focus: "Website & organic search",
    delivs: [
      "Custom Next.js or React website",
      "Core technical & local SEO sprint",
      "Conversion tracking & campaign setup",
      "Bi-weekly milestone review calls",
    ],
    cta: "Start Growth plan",
    featured: true,
  },
  {
    index: "03",
    name: "Business",
    price: "PKR 185,000",
    period: "per month",
    focus: "SaaS, store & AI workflows",
    delivs: [
      "Custom web app or Shopify storefront",
      "Topic-cluster SEO content execution",
      "Human-gated AI intake & CRM workflow",
      "Dedicated engineering sprint capacity",
    ],
    cta: "Inspect Business",
    featured: false,
  },
  {
    index: "04",
    name: "Enterprise",
    price: "Custom",
    period: "scoped quote",
    focus: "Multi-region platforms",
    delivs: [
      "Full-stack software & internal tools",
      "Multi-agent workflow orchestration",
      "International technical SEO systems",
      "Custom SLA & documentation handover",
    ],
    cta: "Request custom scope",
    featured: false,
  },
];

export default function PricingPreview() {
  return (
    <section
      id="pricing-preview"
      className="band-field-guide w-full py-20 md:py-28 border-t border-[var(--band-border)]"
      aria-labelledby="pricing-heading"
    >
      <div className="w-full max-w-[1320px] mx-auto px-5 md:px-8">
        <MotionReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="font-mono text-[12px] text-[var(--band-subtle)] mb-3">
                05 · Transparent scopes &amp; retainers
              </div>
              <h2
                id="pricing-heading"
                className="font-sans text-[32px] sm:text-[42px] md:text-[48px] font-semibold leading-[1.08] tracking-[-0.025em] text-[var(--band-fg)]"
              >
                Clear engineering tiers without hidden lock-in
              </h2>
            </div>

            <Link
              href="/pricing"
              className="btn-motion group inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--band-fg)] glass-field border border-[var(--band-border-strong)] hover:border-[var(--band-accent)] h-9 px-4 rounded-[6px] self-start lg:self-auto"
            >
              <span>Compare USD &amp; PKR scopes</span>
              <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </MotionReveal>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {PREVIEW_PLANS.map((plan) => (
            <StaggerItem key={plan.name} className="h-full">
              <Tilt3DCard
                maxTilt={5.5}
                sheenTone="light"
                className={`glass-field rounded-[8px] p-6 border ${
                  plan.featured
                    ? "border-[var(--band-accent)] ring-1 ring-[var(--band-accent)]/25"
                    : "border-[var(--band-border)] hover:border-[var(--band-border-strong)]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-[var(--band-border)]">
                    <span className="font-mono text-[11.5px] text-[var(--band-subtle)] tabular-nums">
                      {plan.index}
                    </span>
                    <span className="text-[12px] text-[var(--band-muted)]">
                      {plan.focus}
                    </span>
                  </div>

                  <h3 className="font-sans text-[20px] font-semibold text-[var(--band-fg)] m-0">
                    {plan.name}
                  </h3>

                  <div className="mt-4 mb-6 flex items-baseline gap-1.5">
                    <span className="font-sans text-[28px] font-semibold tracking-[-0.025em] text-[var(--band-fg)] tabular-nums">
                      {plan.price}
                    </span>
                    <span className="font-mono text-[11.5px] text-[var(--band-subtle)]">
                      / {plan.period}
                    </span>
                  </div>

                  <ul className="flex flex-col gap-3 border-t border-[var(--band-border)] pt-5 mb-8 list-none m-0 px-0">
                    {plan.delivs.map((deliv) => (
                      <li key={deliv} className="flex items-start gap-2.5 text-[13px] text-[var(--band-muted)] leading-snug">
                        <Check size={15} strokeWidth={1.5} className="text-[var(--band-accent)] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{deliv}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/pricing"
                  className={`btn-motion group/cta w-full h-10 rounded-[6px] inline-flex items-center justify-center gap-1.5 text-[13px] font-medium ${
                    plan.featured
                      ? "bg-[var(--band-btn-bg)] text-[var(--band-btn-fg)]"
                      : "bg-[var(--band-raised)] text-[var(--band-fg)] border border-[var(--band-border-strong)] hover:border-[var(--band-accent)]"
                  }`}
                >
                  <span>{plan.cta}</span>
                  <ArrowRight size={13} strokeWidth={1.5} className="transition-transform duration-200 group-hover/cta:translate-x-1" />
                </Link>
              </Tilt3DCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
