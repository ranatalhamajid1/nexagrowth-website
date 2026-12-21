"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";

const BASE_COPYRIGHT_YEAR = 2026;

export default function Footer() {
  const [copyrightYear, setCopyrightYear] = useState<number>(BASE_COPYRIGHT_YEAR);

  useEffect(() => {
    const currentYear = new Date().getFullYear();
    if (Number.isFinite(currentYear) && currentYear >= BASE_COPYRIGHT_YEAR) {
      setCopyrightYear(currentYear);
    }
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="band-avionics w-full border-t border-[var(--band-border)] pt-16 pb-10">
      <div className="w-full max-w-[1320px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[var(--band-border)]">
          {/* Brand Summary */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6">
            <div>
              <Link href="/" className="inline-flex items-center gap-2.5 text-[var(--band-fg)] mb-5">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="3" y="3" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="1.6" />
                  <rect x="11" y="11" width="10" height="10" rx="2" fill="var(--band-accent)" />
                </svg>
                <span className="font-sans text-[16px] font-semibold tracking-[-0.015em]">NexaGrowth</span>
              </Link>
              <p className="text-[13.5px] text-[var(--band-muted)] leading-relaxed max-w-sm">
                Remote-first web engineering, custom SaaS software, human-gated AI workflows, and technical SEO for teams across the USA, UK, Canada, UAE, and Pakistan.
              </p>
            </div>
            <div className="flex items-center gap-2 font-mono text-[12px] text-[var(--band-subtle)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4CC38A] shrink-0" aria-hidden="true" />
              <span>Direct engineering delivery · Remote worldwide</span>
            </div>
          </div>

          {/* Canonical Service Pillars (Hub-and-Spoke SEO Internal Links) */}
          <div className="lg:col-span-3">
            <h2 className="text-[12px] font-mono text-[var(--band-subtle)] mb-4">Services</h2>
            <ul className="flex flex-col gap-2.5 text-[13.5px] text-[var(--band-muted)] list-none m-0 p-0">
              <li>
                <Link href="/services/ai-automation" className="hover:text-[var(--band-fg)] transition-colors duration-150">
                  AI automation &amp; workflows
                </Link>
              </li>
              <li>
                <Link href="/services/ai-agents" className="hover:text-[var(--band-fg)] transition-colors duration-150">
                  Custom AI agents
                </Link>
              </li>
              <li>
                <Link href="/services/web-development" className="hover:text-[var(--band-fg)] transition-colors duration-150">
                  Next.js web development
                </Link>
              </li>
              <li>
                <Link href="/services/software-development" className="hover:text-[var(--band-fg)] transition-colors duration-150">
                  SaaS &amp; custom software
                </Link>
              </li>
              <li>
                <Link href="/services/ecommerce" className="hover:text-[var(--band-fg)] transition-colors duration-150">
                  Shopify &amp; e-commerce
                </Link>
              </li>
              <li>
                <Link href="/services/seo-digital-marketing" className="hover:text-[var(--band-fg)] transition-colors duration-150">
                  Technical SEO &amp; search
                </Link>
              </li>
              <li>
                <Link href="/services/creative-content" className="hover:text-[var(--band-fg)] transition-colors duration-150">
                  Creative &amp; video production
                </Link>
              </li>
              <li>
                <Link href="/motion-studio" className="hover:text-[var(--band-fg)] transition-colors duration-150 inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E63B19]" aria-hidden="true" />
                  <span>Motion Studio (NexaMotion)</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Knowledge Cluster */}
          <div className="lg:col-span-3">
            <h2 className="text-[12px] font-mono text-[var(--band-subtle)] mb-4">Company &amp; resources</h2>
            <ul className="flex flex-col gap-2.5 text-[13.5px] text-[var(--band-muted)] list-none m-0 p-0">
              <li>
                <Link href="/work" className="hover:text-[var(--band-fg)] transition-colors duration-150">
                  Verified work &amp; builds
                </Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-[var(--band-fg)] transition-colors duration-150">
                  Industries served
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-[var(--band-fg)] transition-colors duration-150">
                  Pricing &amp; retainers
                </Link>
              </li>
              <li>
                <Link href="/tools" className="hover:text-[var(--band-fg)] transition-colors duration-150">
                  Free browser tools
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[var(--band-fg)] transition-colors duration-150">
                  Growth &amp; SEO journal
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[var(--band-fg)] transition-colors duration-150">
                  Frequently asked questions
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[var(--band-fg)] transition-colors duration-150">
                  About NexaGrowth
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact & Top Jump */}
          <div className="lg:col-span-2 flex flex-col justify-between items-start lg:items-end gap-6">
            <button
              type="button"
              onClick={handleScrollToTop}
              className="btn-motion glass-avionics h-9 w-9 rounded-[6px] border border-[var(--band-border-strong)] hover:border-[var(--band-accent)] text-[var(--band-fg)] flex items-center justify-center cursor-pointer"
              aria-label="Scroll to top"
            >
              <ArrowUp size={16} strokeWidth={1.5} />
            </button>

            <div className="lg:text-right">
              <div className="font-mono text-[11.5px] text-[var(--band-subtle)] mb-1.5">
                Start a conversation
              </div>
              <Link
                href="/contact"
                className="text-[13.5px] font-medium text-[var(--band-accent)] hover:opacity-85 transition-opacity"
              >
                Request diagnostic audit &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Calibration Strip */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[var(--band-subtle)]">
          <p className="m-0 font-mono">&copy; {copyrightYear} NexaGrowth. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/privacy" className="hover:text-[var(--band-fg)] transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-[var(--band-fg)] transition-colors">Terms</Link>
            <Link href="/disclaimer" className="hover:text-[var(--band-fg)] transition-colors">Disclaimer</Link>
            <Link href="/careers" className="hover:text-[var(--band-fg)] transition-colors">Careers</Link>
            <Link href="/partnership" className="hover:text-[var(--band-fg)] transition-colors">Partnerships</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
