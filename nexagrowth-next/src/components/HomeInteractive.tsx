"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, Search, QrCode, Sliders } from "lucide-react";
import { MotionReveal, StaggerGrid, StaggerItem, Tilt3DCard } from "./MotionPrimitives";

const MARKETS = [
  {
    code: "US / CA",
    name: "USA & Canada",
    desc: "Timezone-aligned remote engineering and technical SEO for North American SaaS teams, agencies, and e-commerce brands.",
    points: [
      "Next.js & TypeScript SaaS engineering",
      "Human-gated AI workflow & CRM automation",
      "Technical SEO & Core Web Vitals remediation",
    ],
  },
  {
    code: "UK / EU",
    name: "UK & Europe",
    desc: "Clean, GDPR-conscious web platforms, custom AI assistants, and storefront builds for teams across London, Berlin, and Amsterdam.",
    points: [
      "95+ Lighthouse server-rendered builds",
      "Grounded RAG knowledge & support workflows",
      "Multi-region metadata & schema architecture",
    ],
  },
  {
    code: "UAE / MENA",
    name: "UAE & MENA",
    desc: "High-speed storefronts, WhatsApp lead routing, and technical search visibility for growing Dubai, Abu Dhabi, and Riyadh brands.",
    points: [
      "Custom Shopify & Next.js storefronts",
      "WhatsApp & CRM enquiry automation",
      "Conversion tracking & organic search growth",
    ],
  },
  {
    code: "PK",
    name: "Pakistan hub",
    desc: "Our home engineering base supporting Lahore, Karachi, Islamabad, and Multan with full-stack software, Shopify stores, and local SEO.",
    points: [
      "Custom web applications & internal tools",
      "Local maps & nationwide search clusters",
      "Direct PKR scoping & milestone delivery",
    ],
  },
];

const FEATURED_TOOLS = [
  {
    index: "01",
    title: "Meta tag generator",
    desc: "Generate clean SEO title tags, meta descriptions, Open Graph, and Twitter Card markup in seconds.",
    href: "/tools/meta-tag-generator",
    icon: Search,
  },
  {
    index: "02",
    title: "QR code generator",
    desc: "Create and download crisp QR codes for URLs, vCards, or print assets with zero server upload.",
    href: "/tools/qr-code-generator",
    icon: QrCode,
  },
  {
    index: "03",
    title: "CSS gradient generator",
    desc: "Compose subtle surface tone shifts visually and copy clean CSS rules directly into your stylesheet.",
    href: "/tools/css-gradient-generator",
    icon: Sliders,
  },
];

export default function HomeInteractive() {
  const [activeMarket, setActiveMarket] = useState(0);
  const current = MARKETS[activeMarket];

  return (
    <section
      id="locations"
      className="band-field-guide w-full py-20 md:py-28 border-t border-[var(--band-border)]"
      aria-labelledby="markets-heading"
    >
      <div className="w-full max-w-[1320px] mx-auto px-5 md:px-8">
        {/* Global Markets Split */}
        <MotionReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-[var(--band-border)] items-start">
            <div className="lg:col-span-5">
              <div className="font-mono text-[12px] text-[var(--band-subtle)] mb-3">
                04 · Global delivery &amp; utilities
              </div>
              <h2
                id="markets-heading"
                className="font-sans text-[30px] sm:text-[40px] font-semibold leading-[1.08] tracking-[-0.025em] text-[var(--band-fg)] mb-4"
              >
                Remote engineering across four time zones
              </h2>
              <p className="text-[14.5px] text-[var(--band-muted)] leading-relaxed mb-6">
                Select a region to inspect our typical engagement scope, delivery cadence, and search focus.
              </p>

              <div className="grid grid-cols-2 gap-2" role="tablist" aria-label="Delivery regions">
                {MARKETS.map((market, idx) => {
                  const active = activeMarket === idx;
                  return (
                    <button
                      key={market.code}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveMarket(idx)}
                      className={`relative text-left p-3 rounded-[6px] border transition-colors duration-150 cursor-pointer ${
                        active
                          ? "border-transparent text-[var(--band-btn-fg)]"
                          : "glass-field hover-lift border-[var(--band-border)] text-[var(--band-fg)] hover:border-[var(--band-border-strong)]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="market-tab-pill"
                          transition={{ type: "spring", stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-[6px] bg-[var(--band-btn-bg)]"
                        />
                      )}
                      <span
                        className={`relative z-10 block font-mono text-[11px] mb-0.5 ${
                          active ? "text-[var(--band-btn-fg)]/80" : "text-[var(--band-subtle)]"
                        }`}
                      >
                        {market.code}
                      </span>
                      <span className="relative z-10 text-[13.5px] font-medium">{market.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <Tilt3DCard
                maxTilt={3.5}
                sheenTone="light"
                className="glass-field border border-[var(--band-border)] hover:border-[var(--band-border-strong)] rounded-[8px] p-6 md:p-8"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.code}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[var(--band-border)]">
                      <span className="font-mono text-[12px] text-[var(--band-accent)]">{current.code}</span>
                      <span className="font-mono text-[11.5px] text-[var(--band-subtle)]">Remote-first delivery</span>
                    </div>

                    <h3 className="font-sans text-[24px] font-semibold tracking-[-0.02em] text-[var(--band-fg)] mb-3">
                      {current.name}
                    </h3>
                    <p className="text-[14.5px] text-[var(--band-muted)] leading-relaxed mb-6">
                      {current.desc}
                    </p>

                    <ul className="flex flex-col gap-2.5 mb-6 list-none m-0 p-0">
                      {current.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2.5 text-[13.5px] text-[var(--band-fg)]">
                          <Check size={15} strokeWidth={1.5} className="text-[var(--band-accent)] shrink-0" aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-4 pt-4 border-t border-[var(--band-border)]">
                      <Link
                        href="/services"
                        className="group/link inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--band-accent)] hover:opacity-80"
                      >
                        <span>Explore services</span>
                        <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-200 group-hover/link:translate-x-1" />
                      </Link>
                      <Link
                        href="/blog"
                        className="group/link inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--band-muted)] hover:text-[var(--band-fg)]"
                      >
                        <span>Read SEO guides</span>
                        <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-200 group-hover/link:translate-x-1" />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </Tilt3DCard>
            </div>
          </div>
        </MotionReveal>

        {/* Free Browser Tools Strip */}
        <div id="tools" className="pt-14">
          <MotionReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <div className="font-mono text-[12px] text-[var(--band-subtle)] mb-2">
                  Browser-only utilities · Zero signup
                </div>
                <h3 className="font-sans text-[24px] sm:text-[28px] font-semibold tracking-[-0.02em] text-[var(--band-fg)] m-0">
                  50+ free SEO and developer tools
                </h3>
              </div>
              <Link
                href="/tools"
                className="btn-motion group inline-flex items-center gap-1.5 h-9 px-4 rounded-[6px] glass-field border border-[var(--band-border-strong)] text-[13px] font-medium text-[var(--band-fg)] hover:border-[var(--band-accent)] self-start sm:self-auto"
              >
                <span>Browse all tools</span>
                <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </MotionReveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {FEATURED_TOOLS.map((tool) => {
              const Icon = tool.icon;
              return (
                <StaggerItem key={tool.href} className="h-full">
                  <Tilt3DCard
                    maxTilt={5.5}
                    sheenTone="light"
                    className="glass-field border border-[var(--band-border)] hover:border-[var(--band-accent)]/50 rounded-[8px] p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-[6px] bg-[var(--band-raised)] border border-[var(--band-border)] transition-transform duration-200 group-hover:scale-110">
                          <Icon size={16} strokeWidth={1.5} className="text-[var(--band-fg)]" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-[11.5px] text-[var(--band-subtle)] tabular-nums">
                          {tool.index}
                        </span>
                      </div>
                      <h4 className="font-sans text-[17px] font-semibold text-[var(--band-fg)] mb-2">
                        {tool.title}
                      </h4>
                      <p className="text-[13.5px] text-[var(--band-muted)] leading-relaxed m-0 mb-5">
                        {tool.desc}
                      </p>
                    </div>
                    <Link
                      href={tool.href}
                      className="group/link inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--band-accent)] hover:opacity-80"
                    >
                      <span>Open tool</span>
                      <ArrowRight size={13} strokeWidth={1.5} className="transition-transform duration-200 group-hover/link:translate-x-1" />
                    </Link>
                  </Tilt3DCard>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
