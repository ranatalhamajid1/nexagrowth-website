"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, type PanInfo, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { MotionReveal } from "./MotionPrimitives";

type ProjectCategory = "all" | "ai-security" | "fullstack" | "platforms";

interface PortfolioItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, "all">;
  categoryLabel: string;
  badge: string;
  description: string;
  stack: string[];
  image: string;
  href: string;
}

const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "ai-devsecops",
    index: "01",
    title: "AI DevSecOps Security Hub",
    category: "ai-security",
    categoryLabel: "AI & security",
    badge: "Security platform",
    description:
      "Unified security command center combining Semgrep SAST, Gitleaks secret detection, Trivy container scanning, OSV dependency audits, and an AI assistant for remediation guidance.",
    stack: ["Next.js", "AI Assistant", "Semgrep", "Trivy", "CI/CD Security"],
    image: "/images/portfolio/aidevsecops.jpg",
    href: "/work",
  },
  {
    id: "spotter-ai",
    index: "02",
    title: "Spotter AI Route Planner",
    category: "ai-security",
    categoryLabel: "AI & logistics",
    badge: "Full-stack app",
    description:
      "Route planning and logistics assistant built for dispatch efficiency, automated multi-stop optimization, and clean real-time operator workflows.",
    stack: ["React", "TypeScript", "AI Routing", "Maps API"],
    image: "/images/portfolio/spotter-ai.jpg",
    href: "/work/spotter-ai-route-planner",
  },
  {
    id: "spectraops",
    index: "03",
    title: "SpectraOps Cybersecurity Platform",
    category: "ai-security",
    categoryLabel: "Cybersecurity web",
    badge: "Enterprise build",
    description:
      "High-contrast enterprise cybersecurity platform engineered for security teams—combining clear threat-intel positioning with sub-second page transitions.",
    stack: ["Next.js", "Tailwind CSS", "Enterprise UI", "Technical SEO"],
    image: "/images/portfolio/spectraops.jpg",
    href: "/work/spectraops",
  },
  {
    id: "secure-banking-lab",
    index: "04",
    title: "Secure Banking Lab",
    category: "ai-security",
    categoryLabel: "FinTech security",
    badge: "Security lab",
    description:
      "Financial security engineering lab demonstrating hardened authentication flows, RBAC isolation, transaction integrity checks, and OWASP defense patterns.",
    stack: ["Node.js", "Security Architecture", "OWASP", "RBAC"],
    image: "/images/portfolio/securebank.jpg",
    href: "/work/secure-banking-lab",
  },
  {
    id: "ums-fullstack",
    index: "05",
    title: "University Management System (UMS)",
    category: "fullstack",
    categoryLabel: "Full-stack portal",
    badge: "Web portal",
    description:
      "Department of Computer Science portal with role-based student and faculty login, admin management dashboard, faculty directories, and institutional workflows.",
    stack: ["Full-Stack", "Admin Portal", "Role Auth", "Database CRUD"],
    image: "/images/portfolio/ums-fullstack.jpg",
    href: "/work",
  },
  {
    id: "nexagrowth-platform",
    index: "06",
    title: "NexaGrowth Agency & 50+ Tools Hub",
    category: "platforms",
    categoryLabel: "SaaS & utilities",
    badge: "Live production",
    description:
      "Production Next.js 16 engineering platform hosting 50+ client-side SEO, PDF, image, and developer utilities with hardened CSP headers and structured metadata.",
    stack: ["Next.js 16", "TypeScript", "50+ Tools", "Technical SEO"],
    image: "/images/portfolio/nexagrowth-platform.jpg",
    href: "/tools",
  },
  {
    id: "quizmaster",
    index: "07",
    title: "Web Dev QuizMaster",
    category: "platforms",
    categoryLabel: "Interactive web app",
    badge: "Frontend engine",
    description:
      "Timed developer assessment platform with live countdown timers, difficulty tiers, question navigation map, multi-language selector, and score analytics.",
    stack: ["JavaScript", "Interactive UI", "Timer Engine", "Responsive"],
    image: "/images/portfolio/quiz-app.jpg",
    href: "/work",
  },
];

const FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All builds" },
  { id: "ai-security", label: "AI & security" },
  { id: "fullstack", label: "Full-stack" },
  { id: "platforms", label: "Platforms" },
];

export default function Portfolio() {
  const reduced = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");
  const [activeIndex, setActiveIndex] = useState(0);

  const items =
    activeFilter === "all"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((p) => p.category === activeFilter);

  const safeIndex = activeIndex % items.length;
  const currentProject = items[safeIndex];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleFilterChange = (cat: ProjectCategory) => {
    setActiveFilter(cat);
    setActiveIndex(0);
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -55 || info.velocity.x < -280) {
      handleNext();
    } else if (info.offset.x > 55 || info.velocity.x > 280) {
      handlePrev();
    }
  };

  const visibleDepth = Math.min(4, items.length);
  const stackCards = Array.from({ length: visibleDepth }, (_, offset) => {
    const idx = (safeIndex + offset) % items.length;
    return { item: items[idx], offset, idx };
  });

  return (
    <section
      id="work"
      className="band-avionics w-full py-20 md:py-28 border-t border-[var(--band-border)] overflow-x-clip"
      aria-labelledby="work-heading"
    >
      <div className="w-full max-w-[1320px] mx-auto px-5 md:px-8">
        {/* Header Row */}
        <MotionReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="font-mono text-[12px] text-[var(--band-subtle)] mb-3">
              02 · Verified builds · Interactive 3D stack
            </div>
            <h2
              id="work-heading"
              className="font-sans text-[32px] sm:text-[42px] md:text-[48px] font-medium leading-[1.08] tracking-[-0.02em] text-[var(--band-fg)]"
            >
              Software and platforms engineered to ship
            </h2>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-3">
            <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-[6px] glass-avionics border border-[var(--band-border)]">
              {FILTERS.map((tab) => {
                const active = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleFilterChange(tab.id)}
                    className={`relative h-8 px-3 rounded-[4px] font-mono text-[12px] transition-colors duration-150 cursor-pointer ${
                      active ? "text-[var(--band-btn-fg)] font-semibold" : "text-[var(--band-muted)] hover:text-[var(--band-fg)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="work-filter-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-[4px] bg-[var(--band-accent)]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-[11.5px] text-[var(--band-subtle)]">
              Drag, swipe, or click the 3D card deck ({String(safeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")})
            </span>
          </div>
        </MotionReveal>

        {/* True 3D Perspective Overlay Deck + Smoked Glass Spec Sheet */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: 3D Perspective Stacked Card Deck (60fps GPU transform) */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div
              className="relative h-[320px] sm:h-[400px] md:h-[440px] w-full pt-12"
              style={{ perspective: "1400px" }}
            >
              <div className="relative w-full h-full">
                <AnimatePresence initial={false} mode="popLayout">
                  {stackCards.map(({ item, offset, idx }) => {
                    const isFront = offset === 0;
                    const yOffset = -offset * 22;
                    const scale = 1 - offset * 0.055;
                    const rotateX = isFront ? 0 : offset * 2.4;

                    return (
                      <motion.div
                        key={item.id}
                        style={{
                          zIndex: (visibleDepth - offset) * 10,
                          transformOrigin: "center top",
                        }}
                        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 36, scale: 0.94 }}
                        animate={{
                          opacity: 1,
                          y: yOffset,
                          scale,
                          rotateX: reduced ? 0 : rotateX,
                        }}
                        exit={
                          reduced
                            ? { opacity: 0 }
                            : {
                                opacity: 0,
                                x: -120,
                                scale: 0.92,
                                rotateZ: -4,
                                transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
                              }
                        }
                        transition={{
                          type: "spring",
                          stiffness: 260,
                          damping: 26,
                          mass: 0.85,
                        }}
                        drag={isFront && !reduced ? "x" : false}
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.22}
                        onDragEnd={isFront ? handleDragEnd : undefined}
                        onClick={() => {
                          if (!isFront) setActiveIndex(idx);
                          else handleNext();
                        }}
                        className={`absolute inset-0 rounded-[8px] overflow-hidden border glass-avionics will-change-transform ${
                          isFront
                            ? "border-[var(--band-accent)]/60 cursor-grab active:cursor-grabbing"
                            : "border-[var(--band-border-strong)] cursor-pointer hover:border-[var(--band-fg)]/40"
                        }`}
                      >
                        {/* Precision Avionics Bezel Chrome */}
                        <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-[var(--band-border)] bg-[var(--band-raised)]">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className={`w-2 h-2 rounded-full shrink-0 ${
                                isFront ? "bg-[var(--band-accent)]" : "bg-[var(--band-subtle)]"
                              }`}
                              aria-hidden="true"
                            />
                            <span className="font-mono text-[11.5px] text-[var(--band-fg)] truncate tabular-nums">
                              {item.index} · {item.title}
                            </span>
                          </div>
                          <span className="font-mono text-[10.5px] text-[var(--band-subtle)] shrink-0">
                            {item.badge}
                          </span>
                        </div>

                        <div className="relative w-full h-[calc(100%-38px)] bg-[#0D1013]">
                          <Image
                            src={item.image}
                            alt={`${item.title} — ${item.categoryLabel} interface preview`}
                            fill
                            sizes="(max-width: 1024px) 100vw, 58vw"
                            priority={item.id === "ai-devsecops"}
                            className="object-cover object-top select-none pointer-events-none"
                          />
                          {!isFront && (
                            <div
                              className="absolute inset-0 bg-[#111417]/55 pointer-events-none"
                              style={{ opacity: Math.min(0.75, offset * 0.26) }}
                            />
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>

            {/* Bottom Calibrated Control Rail */}
            <div className="flex items-center justify-between gap-3 flex-wrap pt-2">
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Select verified build">
                {items.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === safeIndex}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-8 px-2.5 rounded-[4px] font-mono text-[11.5px] tabular-nums border transition-colors cursor-pointer ${
                      idx === safeIndex
                        ? "bg-[var(--band-accent)]/15 border-[var(--band-accent)] text-[var(--band-accent)]"
                        : "bg-transparent border-[var(--band-border)] text-[var(--band-subtle)] hover:text-[var(--band-fg)] hover:border-[var(--band-border-strong)]"
                    }`}
                  >
                    {item.index}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous build"
                  className="btn-motion h-9 w-9 rounded-[4px] border border-[var(--band-border-strong)] glass-avionics text-[var(--band-fg)] hover:border-[var(--band-accent)] flex items-center justify-center cursor-pointer"
                >
                  <ArrowLeft size={15} strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next build"
                  className="btn-motion h-9 w-9 rounded-[4px] border border-[var(--band-border-strong)] glass-avionics text-[var(--band-fg)] hover:border-[var(--band-accent)] flex items-center justify-center cursor-pointer"
                >
                  <ArrowRight size={15} strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>

          {/* Right: Frosted Smoked-Glass Telemetry Readout */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentProject.id}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="glass-avionics rounded-[8px] border border-[var(--band-border-strong)] p-6 md:p-8 flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 pb-4 mb-6 border-b border-[var(--band-border)]">
                    <span className="font-mono text-[12px] text-[var(--band-accent)]">
                      {currentProject.categoryLabel}
                    </span>
                    <span className="font-mono text-[12px] text-[var(--band-subtle)] tabular-nums">
                      {String(safeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="font-sans text-[24px] sm:text-[28px] font-medium tracking-[-0.02em] text-[var(--band-fg)] leading-tight mb-4">
                    {currentProject.title}
                  </h3>

                  <p className="text-[14.5px] text-[var(--band-muted)] leading-relaxed mb-6">
                    {currentProject.description}
                  </p>

                  <div className="mb-6">
                    <div className="font-mono text-[11px] text-[var(--band-subtle)] mb-2.5">
                      Verified stack
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {currentProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[11.5px] text-[var(--band-fg)] bg-[var(--band-raised)] border border-[var(--band-border)] px-2.5 py-1 rounded-[4px]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3 pt-5 border-t border-[var(--band-border)]">
                  <div className="flex flex-wrap gap-2.5">
                    <Link
                      href={currentProject.href}
                      className="btn-motion inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-[4px] bg-[var(--band-btn-bg)] text-[var(--band-btn-fg)] text-[13px] font-semibold"
                    >
                      <span>Inspect architecture</span>
                      <ArrowUpRight size={14} strokeWidth={1.6} />
                    </Link>
                    <a
                      href="#contact"
                      className="btn-motion inline-flex items-center justify-center h-10 px-4 rounded-[4px] bg-[var(--band-raised)] border border-[var(--band-border-strong)] text-[var(--band-fg)] text-[13px] font-medium hover:border-[var(--band-accent)]"
                    >
                      Scope a similar build
                    </a>
                  </div>

                  <div className="avionics-ticks mt-2" aria-hidden="true" />

                  <Link
                    href="/work"
                    className="group inline-flex items-center gap-1.5 font-mono text-[12px] text-[var(--band-subtle)] hover:text-[var(--band-fg)] transition-colors"
                  >
                    <span>Open complete work archive</span>
                    <ArrowRight size={13} strokeWidth={1.5} className="transition-transform duration-150 group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
