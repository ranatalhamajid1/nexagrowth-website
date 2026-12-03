"use client";
import React, { useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, type PanInfo } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers, Sparkles } from "lucide-react";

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
    categoryLabel: "AI & Security",
    badge: "AI Security Platform",
    description:
      "Unified security command center combining Semgrep SAST, Gitleaks secret detection, Trivy container scanning, OSV dependency audits, and an AI Security Assistant for instant remediation guidance.",
    stack: ["Next.js", "AI Assistant", "Semgrep", "Trivy", "CI/CD Security"],
    image: "/images/portfolio/aidevsecops.jpg",
    href: "/work",
  },
  {
    id: "spotter-ai",
    index: "02",
    title: "Spotter AI Route Planner",
    category: "ai-security",
    categoryLabel: "AI & Logistics",
    badge: "Full-Stack AI App",
    description:
      "Intelligent route planning and logistics assistant built for dispatch efficiency, automated multi-stop optimization, and clean real-time operator workflows.",
    stack: ["React", "TypeScript", "AI Routing", "Maps API"],
    image: "/images/portfolio/spotter-ai.jpg",
    href: "/work/spotter-ai-route-planner",
  },
  {
    id: "spectraops",
    index: "03",
    title: "SpectraOps Cybersecurity Platform",
    category: "ai-security",
    categoryLabel: "Cybersecurity Web",
    badge: "Enterprise Concept",
    description:
      "High-contrast enterprise cybersecurity storefront engineered for international security teams—combining clear threat-intel positioning with sub-second page transitions.",
    stack: ["Next.js", "Tailwind CSS", "Enterprise UI", "Technical SEO"],
    image: "/images/portfolio/spectraops.jpg",
    href: "/work/spectraops",
  },
  {
    id: "secure-banking-lab",
    index: "04",
    title: "Secure Banking Lab",
    category: "ai-security",
    categoryLabel: "FinTech Security",
    badge: "Security Lab Build",
    description:
      "Hands-on financial security engineering lab demonstrating hardened authentication flows, RBAC isolation, transaction integrity checks, and OWASP defense patterns.",
    stack: ["Node.js", "Security Architecture", "OWASP", "RBAC"],
    image: "/images/portfolio/securebank.jpg",
    href: "/work/secure-banking-lab",
  },
  {
    id: "ums-fullstack",
    index: "05",
    title: "University Management System (UMS)",
    category: "fullstack",
    categoryLabel: "Full-Stack Portal",
    badge: "Full-Stack Web App",
    description:
      "Complete Department of Computer Science portal with role-based student/faculty login, admin management dashboard, faculty directories, and institutional content workflows.",
    stack: ["Full-Stack", "Admin Portal", "Role Auth", "Database CRUD"],
    image: "/images/portfolio/ums-fullstack.jpg",
    href: "/work",
  },
  {
    id: "nexagrowth-platform",
    index: "06",
    title: "NexaGrowth Agency & 50+ Tools Hub",
    category: "platforms",
    categoryLabel: "SaaS & Growth Platform",
    badge: "Live Production Build",
    description:
      "Our flagship Next.js 16 engineering platform featuring 50+ instant client-side SEO, PDF, image, and developer utilities, hardened CSP security, and dual-theme architecture.",
    stack: ["Next.js 16", "TypeScript", "50+ Tools", "Technical SEO"],
    image: "/images/portfolio/nexagrowth-platform.jpg",
    href: "/tools",
  },
  {
    id: "quizmaster",
    index: "07",
    title: "Web Dev QuizMaster",
    category: "platforms",
    categoryLabel: "Interactive Web App",
    badge: "Frontend Engine",
    description:
      "Timed interactive developer assessment platform with live countdown timers, difficulty tiers, question navigation map, multi-language selector, and instant score analytics.",
    stack: ["JavaScript", "Interactive UI", "Timer Engine", "Responsive"],
    image: "/images/portfolio/quiz-app.jpg",
    href: "/work",
  },
];

const FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All Builds" },
  { id: "ai-security", label: "AI & Security" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "platforms", label: "Platforms & Apps" },
];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");
  const [activeIndex, setActiveIndex] = useState(0);

  const items =
    activeFilter === "all"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((p) => p.category === activeFilter);

  const safeIndex = activeIndex % items.length;

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  }, [items.length]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  }, [items.length]);

  const handleFilterChange = (cat: ProjectCategory) => {
    setActiveFilter(cat);
    setActiveIndex(0);
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -60 || info.velocity.x < -300) {
      handleNext();
    } else if (info.offset.x > 60 || info.velocity.x > 300) {
      handlePrev();
    }
  };

  const currentProject = items[safeIndex];

  // Build ordered stack: active card first, then up to 3 depth layers behind it
  const visibleDepth = Math.min(4, items.length);
  const stackCards = Array.from({ length: visibleDepth }, (_, offset) => {
    const idx = (safeIndex + offset) % items.length;
    return { item: items[idx], offset, idx };
  });

  return (
    <section
      id="work"
      className="w-full py-24 md:py-32 border-t border-glass-border relative overflow-x-clip"
      aria-label="Selected portfolio builds"
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/25 rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-accent mb-5">
              <Layers size={12} />
              <span>Real Portfolio Builds · 3D Interactive Stack</span>
            </div>
            <h2 className="font-serif text-[36px] sm:text-[48px] md:text-[58px] font-normal leading-[1.08] text-foreground tracking-tight">
              Verified software &amp; platforms{" "}
              <em className="italic text-foreground/60">engineered to ship</em>.
            </h2>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-4">
            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {FILTERS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleFilterChange(tab.id)}
                  className={`px-4 py-2 rounded-full text-[12px] font-semibold transition-colors border cursor-pointer ${
                    activeFilter === tab.id
                      ? "bg-accent/15 border-accent/45 text-accent"
                      : "border-glass-border text-foreground/65 hover:text-foreground hover:border-foreground/25 glass"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <p className="text-[12px] text-text-muted">
              Drag, click, or use arrows to cycle the 3D card stack ({safeIndex + 1} / {items.length})
            </p>
          </div>
        </div>

        {/* 3D Overlay Stack + Active Project Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left / Center: 3D Perspective Overlay Deck */}
          <div
            className="lg:col-span-7 relative h-[350px] sm:h-[430px] md:h-[470px] flex items-center justify-center pt-14"
            style={{ perspective: "1400px" }}
          >
            <div className="relative w-full h-full">
              <AnimatePresence initial={false} mode="popLayout">
                {stackCards.map(({ item, offset, idx }) => {
                  const isFront = offset === 0;
                  const yOffset = -offset * 24;
                  const scale = 1 - offset * 0.055;
                  const rotateX = isFront ? 0 : offset * 2.5;

                  return (
                    <motion.div
                      key={item.id}
                      style={{
                        zIndex: (visibleDepth - offset) * 10,
                        transformOrigin: "center top",
                      }}
                      initial={{
                        opacity: 0,
                        y: 40,
                        scale: 0.95,
                      }}
                      animate={{
                        opacity: 1,
                        y: yOffset,
                        scale,
                        rotateX,
                      }}
                      exit={{
                        opacity: 0,
                        x: -110,
                        scale: 0.92,
                        rotateZ: -4,
                        transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 260,
                        damping: 26,
                        mass: 0.85,
                      }}
                      drag={isFront ? "x" : false}
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.22}
                      onDragEnd={isFront ? handleDragEnd : undefined}
                      onClick={() => {
                        if (!isFront) setActiveIndex(idx);
                        else handleNext();
                      }}
                      className={`absolute inset-0 rounded-[24px] overflow-hidden border bg-[var(--bg-mid)] shadow-[0_26px_65px_-16px_rgba(0,0,0,0.62)] ${
                        isFront
                          ? "border-accent/50 cursor-grab active:cursor-grabbing"
                          : "border-glass-border cursor-pointer hover:border-foreground/35"
                      }`}
                    >
                      {/* Window Chrome Bar */}
                      <div className="flex items-center justify-between px-4 py-2.5 border-b border-glass-border bg-[var(--bg-elevated)]">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/85" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/85" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/85" />
                        </div>
                        <span className="font-mono text-[11px] text-text-muted truncate max-w-[60%]">
                          {item.index} · {item.title}
                        </span>
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-accent shrink-0">
                          {item.badge}
                        </span>
                      </div>

                      {/* Real Project Screenshot */}
                      <div className="relative w-full h-[calc(100%-38px)] bg-[var(--bg-mid)]">
                        <Image
                          src={item.image}
                          alt={`${item.title} — ${item.categoryLabel} screenshot`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 58vw"
                          priority={item.id === "ai-devsecops"}
                          className="object-cover object-top select-none pointer-events-none"
                        />
                        {!isFront && (
                          <div
                            className="absolute inset-0 bg-background/45 pointer-events-none"
                            style={{ opacity: Math.min(0.7, offset * 0.24) }}
                          />
                        )}
                        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/45 via-black/10 to-transparent pointer-events-none" />
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Active Card Details + Controls */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentProject.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="glass rounded-[24px] border border-glass-border p-7 md:p-8"
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-accent bg-accent/10 border border-accent/25 px-3 py-1 rounded-full">
                    <Sparkles size={11} />
                    {currentProject.categoryLabel}
                  </span>
                  <span className="font-mono text-[12px] text-text-subtle">
                    {currentProject.index} / 0{items.length}
                  </span>
                </div>

                <h3 className="font-serif text-[28px] sm:text-[34px] text-foreground font-normal leading-tight mb-3">
                  {currentProject.title}
                </h3>

                <p className="text-[14px] text-text-muted leading-relaxed mb-6">
                  {currentProject.description}
                </p>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-2 mb-7">
                  {currentProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11.5px] font-medium text-foreground/80 bg-glass-bg border border-glass-border px-3 py-1 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href={currentProject.href}
                    className="inline-flex items-center gap-2 text-[13px] font-semibold text-background bg-foreground px-5 py-2.5 rounded-full hover:opacity-90 transition-opacity"
                  >
                    <span>Inspect Project</span>
                    <ArrowUpRight size={14} />
                  </Link>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-[13px] font-medium text-foreground glass border border-glass-border hover:border-accent px-5 py-2.5 rounded-full transition-colors"
                  >
                    <span>Build Something Similar</span>
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Deck Navigation Controls + Quick Jump Dots */}
            <div className="flex items-center justify-between gap-4 px-1">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous portfolio build"
                  className="w-11 h-11 rounded-full glass border border-glass-border hover:border-accent text-foreground flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next portfolio build"
                  className="w-11 h-11 rounded-full glass border border-glass-border hover:border-accent text-foreground flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowRight size={16} />
                </button>
              </div>

              <div className="flex items-center gap-1.5" role="tablist" aria-label="Select project">
                {items.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === safeIndex}
                    aria-label={`Show ${item.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === safeIndex
                        ? "w-7 bg-accent"
                        : "w-2 bg-foreground/25 hover:bg-foreground/50"
                    }`}
                  />
                ))}
              </div>

              <Link
                href="/portfolio"
                className="text-[12.5px] font-semibold text-accent hover:underline inline-flex items-center gap-1"
              >
                <span>All Work</span>
                <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
