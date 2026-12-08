"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Tilt3DCard } from "./MotionPrimitives";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const SHOWCASE_SLIDES = [
  {
    id: "web",
    tab: "Web & SaaS",
    title: "Custom Next.js & SaaS Platforms",
    subtitle: "Server-rendered speed, modular design systems, full repository ownership",
    image: "/images/concepts/web-platform-concept.jpg",
    alt: "Architectural smoked-glass 3D web platform interface preview",
    href: "/services/web-development",
  },
  {
    id: "ai",
    tab: "AI Workflows",
    title: "Human-Gated AI Automation",
    subtitle: "Grounded RAG assistants, lead triage, and audited CRM orchestration",
    image: "/images/concepts/ai-workflow-concept.jpg",
    alt: "Isometric frosted-glass 3D AI workflow pipeline visualization",
    href: "/services/ai-automation",
  },
  {
    id: "seo",
    tab: "Creative & SEO",
    title: "Technical SEO & Brand Craft",
    subtitle: "Structured schema architecture, topical authority, and conversion design",
    image: "/images/concepts/growth-creative-concept.jpg",
    alt: "Minimalist studio display with editorial photography and grading hardware",
    href: "/services/seo-digital-marketing",
  },
  {
    id: "commerce",
    tab: "E-Commerce",
    title: "High-Speed Shopify Storefronts",
    subtitle: "Mobile-first product discovery, fast checkout flows, and clean tracking",
    image: "/images/concepts/ecommerce-store-concept.jpg",
    alt: "Architectural etched glass e-commerce storefront sculpture",
    href: "/services/ecommerce",
  },
] as const;

export default function HeroVisualStage() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduced || paused) return;
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [reduced, paused]);

  const slide = SHOWCASE_SLIDES[active];

  return (
    <motion.div
      initial={reduced ? undefined : { opacity: 0, y: 24, scale: 0.97 }}
      animate={reduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.62, delay: 0.12, ease: EASE_OUT }}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      className="relative"
    >
      {/* Subtle 3D Layered Glass Back-Plate for Physical Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 translate-x-2 translate-y-2 rounded-[14px] border border-[var(--band-border)] bg-[var(--band-raised)]/40 opacity-75"
      />

      <Tilt3DCard
        maxTilt={8}
        sheenTone="dark"
        className="glass-avionics rounded-[12px] border border-[var(--band-border-strong)] hover:border-[var(--band-accent)]/60 p-2.5 overflow-hidden"
      >
        {/* Main Full-Bleed 3D Architectural Render Frame */}
        <div className="relative aspect-[16/11] w-full rounded-[8px] overflow-hidden bg-[#0E1115] border border-[var(--band-border)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.42, ease: EASE_OUT }}
              className="absolute inset-0"
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={slide.id === "web"}
                sizes="(max-width: 1024px) 100vw, 44vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              {/* Subtle legibility gradient purely under bottom floating glass caption */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0B0E12]/90 via-[#0B0E12]/45 to-transparent"
              />
            </motion.div>
          </AnimatePresence>

          {/* Elevated 3D Floating Frosted Glass Caption Overlay */}
          <div className="absolute inset-x-3 bottom-3 z-20 z-pop">
            <Link
              href={slide.href}
              className="group/cap flex items-center justify-between gap-3 rounded-[8px] px-3.5 py-2.5 border border-white/15 bg-[#12161B]/72 backdrop-blur-md hover:border-[var(--band-accent)]/70 transition-colors"
            >
              <div className="min-w-0">
                <div className="font-sans text-[13.5px] font-medium text-[#F2F5F8] truncate">
                  {slide.title}
                </div>
                <div className="text-[11.5px] text-[#B8C2CC] truncate mt-0.5">
                  {slide.subtitle}
                </div>
              </div>
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-[6px] bg-[var(--band-accent)] text-[#111417] shrink-0 transition-transform duration-200 group-hover/cap:scale-105">
                <ArrowUpRight size={15} strokeWidth={1.8} />
              </span>
            </Link>
          </div>
        </div>

        {/* Interactive Spring Discipline Selector Strip */}
        <div
          className="grid grid-cols-2 sm:grid-cols-4 gap-1 mt-2.5 p-1 rounded-[8px] bg-[var(--band-raised)] border border-[var(--band-border)]"
          role="tablist"
          aria-label="Featured capabilities"
        >
          {SHOWCASE_SLIDES.map((item, idx) => {
            const isSelected = active === idx;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActive(idx)}
                className={`relative py-1.5 px-2 rounded-[6px] font-mono text-[11px] transition-colors cursor-pointer truncate ${
                  isSelected
                    ? "text-[var(--band-btn-fg)] font-semibold"
                    : "text-[var(--band-muted)] hover:text-[var(--band-fg)]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="hero-visual-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-[6px] bg-[var(--band-accent)]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{item.tab}</span>
              </button>
            );
          })}
        </div>
      </Tilt3DCard>
    </motion.div>
  );
}
