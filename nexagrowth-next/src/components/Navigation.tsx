"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useSpring, useReducedMotion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import { MagneticAction } from "./MotionPrimitives";

interface NavigationProps {
  activeRoute?:
    | "home"
    | "services"
    | "industries"
    | "work"
    | "motion-studio"
    | "portfolio"
    | "case-studies"
    | "about"
    | "contact"
    | "other";
}

const NAV_LINKS = [
  { label: "Services", href: "/services", key: "services" },
  { label: "Work", href: "/work", key: "work" },
  { label: "Motion Studio", href: "/motion-studio", key: "motion-studio" },
  { label: "Industries", href: "/industries", key: "industries" },
  { label: "Pricing", href: "/pricing", key: "pricing" },
  { label: "Journal", href: "/blog", key: "blog" },
  { label: "Tools", href: "/tools", key: "tools" },
  { label: "About", href: "/about", key: "about" },
] as const;

export default function Navigation({ activeRoute = "other" }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileMenuOpen]);

  const isRouteActive = (key: string) => {
    if (activeRoute === key) return true;
    if (key === "work" && (activeRoute === "portfolio" || activeRoute === "case-studies")) {
      return true;
    }
    return false;
  };

  return (
    <>
      <header className="w-full sticky top-0 z-[90] glass-nav">
        <nav
          className="mx-auto max-w-[1320px] w-full px-5 md:px-8 h-16 flex items-center justify-between gap-4"
          aria-label="Primary navigation"
        >
          <Link
            href="/"
            className="group inline-flex items-center gap-2.5 text-foreground select-none shrink-0"
          >
            <svg
              className="w-5 h-5 shrink-0 transition-transform duration-200 group-hover:rotate-6"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="1.6" />
              <rect x="11" y="11" width="10" height="10" rx="2" fill="var(--accent)" />
            </svg>
            <span className="font-sans text-[16px] font-semibold tracking-[-0.015em]">
              NexaGrowth
            </span>
          </Link>

          <ul className="hidden xl:flex items-center gap-5 list-none m-0 p-0">
            {NAV_LINKS.map((item) => {
              const active = isRouteActive(item.key);
              const isStudio = item.key === "motion-studio";
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`group relative py-1 text-[13.5px] transition-colors duration-150 inline-flex items-center gap-1.5 whitespace-nowrap ${
                      active
                        ? "text-foreground font-medium"
                        : isStudio
                        ? "text-foreground/90 hover:text-[var(--accent)] font-medium"
                        : "text-text-muted hover:text-foreground font-normal"
                    }`}
                  >
                    {isStudio && (
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[#E63B19] shrink-0"
                      />
                    )}
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[var(--accent)] origin-left transition-transform duration-200 ${
                        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <ThemeToggle />
            <MagneticAction strength={0.14}>
              <Link
                href="/#contact"
                className="btn-motion inline-flex items-center justify-center h-9 px-4 rounded-[6px] text-[13px] font-medium bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] hover:bg-[var(--btn-primary-hover)]"
              >
                Request audit
              </Link>
            </MagneticAction>
          </div>

          <div className="flex lg:hidden items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="h-9 w-9 rounded-[6px] border border-[var(--line-strong)] bg-[var(--bg-elevated)] text-foreground flex flex-col items-center justify-center gap-1.5 cursor-pointer active:scale-95 transition-transform"
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <span className="block w-4 h-[1.5px] bg-current" />
              <span className="block w-4 h-[1.5px] bg-current" />
              <span className="block w-4 h-[1.5px] bg-current" />
            </button>
          </div>
        </nav>
        {!reduced && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX: progressScaleX }}
            className="h-[2px] w-full origin-left bg-[var(--accent)] opacity-85 pointer-events-none"
          />
        )}
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-[1100] bg-black/65 backdrop-blur-sm flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <motion.div
              initial={reduced ? { opacity: 0 } : { x: "100%" }}
              animate={reduced ? { opacity: 1 } : { x: 0 }}
              exit={reduced ? { opacity: 0 } : { x: "100%" }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full sm:max-w-[390px] h-full bg-[var(--bg)] border-l border-[var(--line-strong)] shadow-2xl flex flex-col justify-between overflow-y-auto p-6"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[var(--line)]">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center gap-2.5 text-foreground"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="3" y="3" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="1.6" />
                    <rect x="11" y="11" width="10" height="10" rx="2" fill="var(--accent)" />
                  </svg>
                  <span className="font-sans text-[16px] font-semibold">NexaGrowth</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="h-9 w-9 rounded-[6px] border border-[var(--line-strong)] bg-[var(--bg-elevated)] hover:border-[var(--accent)] text-foreground text-xl leading-none cursor-pointer transition-colors"
                  aria-label="Close navigation menu"
                >
                  &times;
                </button>
              </div>

              <nav className="flex flex-col gap-1 my-auto py-6" aria-label="Mobile navigation">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-[6px] text-[21px] font-serif border-b border-[var(--line)] transition-colors hover:bg-[var(--bg-elevated)] ${
                    activeRoute === "home" ? "text-foreground" : "text-text-muted hover:text-foreground"
                  }`}
                >
                  <span>Home</span>
                  {activeRoute === "home" && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                  )}
                </Link>
                {NAV_LINKS.map((item) => {
                  const active = isRouteActive(item.key);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-[6px] text-[21px] font-serif border-b border-[var(--line)] transition-colors hover:bg-[var(--bg-elevated)] ${
                        active ? "text-foreground" : "text-text-muted hover:text-foreground"
                      }`}
                    >
                      <span>{item.label}</span>
                      {active && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                      )}
                    </Link>
                  );
                })}
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-[6px] text-[21px] font-serif transition-colors hover:bg-[var(--bg-elevated)] ${
                    activeRoute === "contact" ? "text-foreground" : "text-text-muted hover:text-foreground"
                  }`}
                >
                  <span>Contact</span>
                  {activeRoute === "contact" && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                  )}
                </Link>
              </nav>

              <div className="flex flex-col gap-4 pt-4 border-t border-[var(--line)]">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11.5px] text-text-subtle">Appearance</span>
                  <ThemeToggle />
                </div>
                <Link
                  href="/#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-motion w-full h-11 rounded-[6px] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] text-[14px] font-semibold flex items-center justify-center"
                >
                  Request diagnostic audit
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
