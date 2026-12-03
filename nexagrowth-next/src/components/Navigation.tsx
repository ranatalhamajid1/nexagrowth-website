"use client";
import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";

// Custom Magnetic wrapper for high-fidelity conversion optimization
function Magnetic({ children, strength = 0.25 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { damping: 15, stiffness: 150, mass: 0.1 });
  const springY = useSpring(y, { damping: 15, stiffness: 150, mass: 0.1 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    x.set((clientX - centerX) * strength);
    y.set((clientY - centerY) * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      <motion.div style={{ x: springX, y: springY }} whileTap={{ scale: 0.97 }}>
        {children}
      </motion.div>
    </div>
  );
}

import ThemeToggle from "./ThemeToggle";

interface NavigationProps {
  activeRoute?:
    | "home"
    | "services"
    | "industries"
    | "work"
    | "portfolio"
    | "case-studies"
    | "about"
    | "contact"
    | "other";
}

export default function Navigation({ activeRoute = "other" }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  React.useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const getLinkClass = (route: string) => {
    const base = "text-[13.5px] font-normal transition-colors duration-200";
    const isMatch =
      activeRoute === route ||
      (route === "portfolio" && activeRoute === "work");
    return isMatch
      ? `${base} text-foreground font-medium`
      : `${base} text-foreground/75 hover:text-foreground`;
  };

  return (
    <>
      {/* ── Navbar ── */}
      <header className="w-full relative z-[90]">
        <nav className="mx-auto max-w-[1300px] w-full px-6 md:px-10 py-5 flex items-center justify-between" aria-label="Main navigation">
          <Link href="/" className="font-serif text-[26px] font-normal text-foreground flex items-baseline gap-0.5 select-none hover:scale-[1.01] transition-transform duration-300">
            NexaGrowth<span className="text-[11px] font-sans font-normal text-foreground/50 align-super select-none">®</span>
          </Link>

          <ul className="hidden lg:flex items-center gap-6 xl:gap-8 list-none">
            <li><Link href="/services" className={getLinkClass("services")}>Services</Link></li>
            <li><Link href="/portfolio" className={getLinkClass("portfolio")}>Work</Link></li>
            <li><Link href="/case-studies" className={getLinkClass("case-studies")}>Case Studies</Link></li>
            <li><Link href="/pricing" className={getLinkClass("other")}>Pricing</Link></li>
            <li><Link href="/blog" className={getLinkClass("other")}>Resources</Link></li>
            <li><Link href="/tools" className={getLinkClass("other")}>Tools</Link></li>
            <li><Link href="/about" className={getLinkClass("about")}>About</Link></li>
            <li><Link href="/#contact" className="text-[13.5px] font-normal text-foreground/70 hover:text-foreground transition-colors duration-300">Contact</Link></li>
          </ul>

          <div className="hidden lg:flex items-center gap-4">
            <ThemeToggle />
            <Magnetic>
              <Link
                href="/#contact" 
                className="inline-flex text-[13.5px] font-medium text-foreground px-5.5 py-2.5 rounded-full glass hover:bg-foreground/5 transition-all duration-300 shadow-sm border border-glass-border"
                style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05)" }}
              >
                Get Free Audit
              </Link>
            </Magnetic>
          </div>

          <div className="flex lg:hidden items-center gap-3">
            <ThemeToggle />
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="flex flex-col gap-1.5 p-1 bg-transparent border-none cursor-pointer"
              aria-label="Open navigation menu"
            >
              <span className="block w-[22px] h-[1.5px] bg-foreground rounded-sm" />
              <span className="block w-[22px] h-[1.5px] bg-foreground rounded-sm" />
              <span className="block w-[22px] h-[1.5px] bg-foreground rounded-sm" />
            </button>
          </div>
        </nav>
      </header>

      {/* ── Mobile Menu Overlay ── */}
      <div 
        className={`fixed inset-0 z-[100] flex flex-col items-center justify-center gap-8 bg-background/98 backdrop-blur-[24px] -webkit-backdrop-blur-[24px] transition-all duration-500 origin-center ${
          mobileMenuOpen ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none"
        }`}
        role="dialog"
        aria-label="Navigation menu"
      >
        {/* Mobile Header Row */}
        <div className="absolute top-6 left-8 right-8 flex items-center justify-between w-[calc(100%-4rem)]">
          <ThemeToggle />
          <button 
            onClick={() => setMobileMenuOpen(false)}
            className="bg-transparent border-none text-foreground/60 text-[32px] cursor-pointer"
            aria-label="Close menu"
          >
            &times;
          </button>
        </div>
        <Link href="/" onClick={() => setMobileMenuOpen(false)} className={`font-serif text-[32px] transition-colors ${activeRoute === 'home' ? 'text-foreground font-medium' : 'text-foreground/70 hover:text-foreground'}`}>Home</Link>
        <Link href="/services" onClick={() => setMobileMenuOpen(false)} className={`font-serif text-[32px] transition-colors ${activeRoute === 'services' ? 'text-foreground font-medium' : 'text-foreground/70 hover:text-foreground'}`}>Services</Link>
        <Link href="/about" onClick={() => setMobileMenuOpen(false)} className={`font-serif text-[32px] transition-colors ${activeRoute === 'about' ? 'text-foreground font-medium' : 'text-foreground/70 hover:text-foreground'}`}>About</Link>
        <Link href="/blog" onClick={() => setMobileMenuOpen(false)} className={`font-serif text-[32px] transition-colors ${activeRoute === 'other' ? 'text-foreground font-medium' : 'text-foreground/70 hover:text-foreground'}`}>Journal</Link>
        <Link href="/tools" onClick={() => setMobileMenuOpen(false)} className={`font-serif text-[32px] transition-colors ${activeRoute === 'other' ? 'text-foreground font-medium' : 'text-foreground/70 hover:text-foreground'}`}>Tools</Link>
        <Link href="/portfolio" onClick={() => setMobileMenuOpen(false)} className={`font-serif text-[32px] transition-colors ${activeRoute === 'portfolio' ? 'text-foreground font-medium' : 'text-foreground/70 hover:text-foreground'}`}>Work</Link>
        <Link href="/pricing" onClick={() => setMobileMenuOpen(false)} className={`font-serif text-[32px] transition-colors text-foreground/70 hover:text-foreground`}>Pricing</Link>
        <Link href="/#contact" onClick={() => setMobileMenuOpen(false)} className="font-serif text-[32px] text-foreground/70 hover:text-foreground transition-colors">Contact</Link>
      </div>

    </>
  );
}
