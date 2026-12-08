"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { MotionReveal, StaggerGrid, StaggerItem, Tilt3DCard } from "./MotionPrimitives";

interface ClientOutcome {
  initials: string;
  name: string;
  business: string;
  role: string;
  result: string;
  text: string;
}

const OUTCOMES: ClientOutcome[] = [
  {
    initials: "AR",
    name: "Ahmed Raza",
    business: "LuxeVibe Fashion",
    role: "Founder",
    result: "+280% ROAS vs baseline",
    text: "NexaGrowth replaced boosted posts with structured conversion funnels and clean landing speed. Return on ad spend increased 280% over three months.",
  },
  {
    initials: "SK",
    name: "Sara Khan",
    business: "GreenEarth Organics",
    role: "Marketing Director",
    result: "500K organic reach in 6 mo",
    text: "Our organic reach grew from 10K to 500K in six months. The search and content architecture stayed consistent and matched our brand voice.",
  },
  {
    initials: "BS",
    name: "Bilal Siddiqui",
    business: "TechStart B2B",
    role: "Head of Growth",
    result: "-60% cost per acquisition",
    text: "We were paying too much for unqualified LinkedIn leads. Restructuring our landing pages and targeting cut CPA by 60% while tripling qualified inquiries.",
  },
  {
    initials: "FN",
    name: "Fatima Noor",
    business: "Bloom Beauty",
    role: "Founder",
    result: "1M+ short-form views",
    text: "The short-form video workflow drove over one million views and doubled monthly online orders without raising paid ad spend.",
  },
  {
    initials: "HA",
    name: "Hassan Ali",
    business: "Artisan Collective",
    role: "Co-Founder",
    result: "PKR 1.2M/mo storefront",
    text: "Moving from manual Instagram DMs to a custom Shopify storefront streamlined order tracking, mobile checkout, and payment integration.",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [viewMode, setViewMode] = useState<"ledger" | "grid">("ledger");

  const next = () => setCurrent((p) => (p + 1) % OUTCOMES.length);
  const prev = () => setCurrent((p) => (p - 1 + OUTCOMES.length) % OUTCOMES.length);

  return (
    <section
      id="testimonials"
      className="band-notebook w-full py-20 md:py-28 border-t border-[var(--band-border)]"
      aria-labelledby="outcomes-heading"
    >
      <div className="w-full max-w-[1320px] mx-auto px-5 md:px-8">
        <MotionReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="font-mono text-[12px] text-[var(--band-subtle)] mb-3">
                06 · Client notes &amp; outcomes
              </div>
              <h2
                id="outcomes-heading"
                className="font-serif text-[36px] sm:text-[46px] font-normal leading-[1.08] tracking-[-0.02em] text-[var(--band-fg)]"
              >
                Recorded feedback from teams we have supported
              </h2>
            </div>

            <div className="inline-flex rounded-[6px] border border-[var(--band-border)] bg-[var(--band-raised)] p-0.5 self-start md:self-auto">
              {(["ledger", "grid"] as const).map((mode) => {
                const active = viewMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setViewMode(mode)}
                    className={`relative px-3 py-1.5 rounded-[4px] text-[12px] font-medium transition-colors cursor-pointer ${
                      active ? "text-[var(--band-fg)]" : "text-[var(--band-muted)] hover:text-[var(--band-fg)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="testimonials-mode-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-[4px] bg-[var(--band-surface)] border border-[var(--band-border-strong)]"
                      />
                    )}
                    <span className="relative z-10">
                      {mode === "ledger" ? "Featured note" : `All notes (${OUTCOMES.length})`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </MotionReveal>

        {viewMode === "ledger" ? (
          <MotionReveal delay={0.05}>
            <Tilt3DCard
              maxTilt={3}
              sheenTone="light"
              className="glass-notebook border border-[var(--band-border)] hover:border-[var(--band-border-strong)] rounded-[10px] p-7 md:p-10"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={OUTCOMES[current].name}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-[var(--band-border)]">
                    <span className="font-mono text-[12px] text-[var(--band-subtle)] tabular-nums">
                      Record {String(current + 1).padStart(2, "0")} / {String(OUTCOMES.length).padStart(2, "0")}
                    </span>
                    <span className="font-mono text-[12px] text-[var(--band-accent)] bg-[var(--band-accent-soft)] px-2.5 py-1 rounded-[4px]">
                      {OUTCOMES[current].result}
                    </span>
                  </div>

                  <blockquote className="m-0 font-serif text-[24px] sm:text-[30px] leading-[1.32] text-[var(--band-fg)] max-w-4xl mb-8">
                    &ldquo;{OUTCOMES[current].text}&rdquo;
                  </blockquote>
                </motion.div>
              </AnimatePresence>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[var(--band-border)]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-[6px] bg-[var(--band-raised)] border border-[var(--band-border-strong)] flex items-center justify-center font-mono text-[12px] font-medium text-[var(--band-fg)]">
                    {OUTCOMES[current].initials}
                  </div>
                  <div>
                    <div className="text-[14px] font-medium text-[var(--band-fg)]">
                      {OUTCOMES[current].name}
                    </div>
                    <div className="text-[12.5px] text-[var(--band-muted)]">
                      {OUTCOMES[current].role} · {OUTCOMES[current].business}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous note"
                    className="btn-motion h-9 w-9 rounded-[6px] border border-[var(--band-border-strong)] bg-[var(--band-raised)] text-[var(--band-fg)] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft size={16} strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next note"
                    className="btn-motion h-9 w-9 rounded-[6px] border border-[var(--band-border-strong)] bg-[var(--band-raised)] text-[var(--band-fg)] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight size={16} strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </Tilt3DCard>
          </MotionReveal>
        ) : (
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {OUTCOMES.map((item) => (
              <StaggerItem key={item.name} className="h-full">
                <Tilt3DCard
                  maxTilt={5}
                  sheenTone="light"
                  className="glass-notebook border border-[var(--band-border)] hover:border-[var(--band-accent)]/50 rounded-[10px] p-6"
                >
                  <div>
                    <div className="font-mono text-[11.5px] text-[var(--band-accent)] bg-[var(--band-accent-soft)] inline-block px-2 py-0.5 rounded-[4px] mb-4">
                      {item.result}
                    </div>
                    <p className="text-[14px] text-[var(--band-fg)] leading-relaxed m-0 mb-6">
                      &ldquo;{item.text}&rdquo;
                    </p>
                  </div>

                  <div className="flex items-center gap-3 pt-4 border-t border-[var(--band-border)]">
                    <div className="w-9 h-9 rounded-[6px] bg-[var(--band-raised)] border border-[var(--band-border)] flex items-center justify-center font-mono text-[11.5px] font-medium text-[var(--band-fg)] shrink-0">
                      {item.initials}
                    </div>
                    <div>
                      <div className="text-[13.5px] font-medium text-[var(--band-fg)]">{item.name}</div>
                      <div className="text-[12px] text-[var(--band-muted)]">
                        {item.role} · {item.business}
                      </div>
                    </div>
                  </div>
                </Tilt3DCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        )}
      </div>
    </section>
  );
}
