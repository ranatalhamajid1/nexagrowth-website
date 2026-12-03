import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  breadcrumb: string;
  parentBreadcrumb?: { label: string; href: string };
  title: string;
  description: string;
}

export default function PageHeader({
  breadcrumb,
  parentBreadcrumb,
  title,
  description,
}: PageHeaderProps) {
  return (
    <header className="ng-obsidian-hero-glow relative w-full border-b border-[var(--st-rule)]">
      <div
        aria-hidden="true"
        className="ng-studio-grid-bg pointer-events-none absolute inset-0 opacity-45"
      />
      <div className="relative mx-auto w-full max-w-[1360px] px-5 py-14 sm:px-10 sm:py-20">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 border-b border-[var(--st-rule)] pb-4 font-mono text-[12px] text-[var(--st-ink-subtle)]"
        >
          <Link href="/" className="transition-colors duration-150 hover:text-[var(--st-ink)]">
            Home
          </Link>
          <ChevronRight size={13} className="opacity-60" aria-hidden="true" />
          {parentBreadcrumb && (
            <>
              <Link
                href={parentBreadcrumb.href}
                className="transition-colors duration-150 hover:text-[var(--st-ink)]"
              >
                {parentBreadcrumb.label}
              </Link>
              <ChevronRight size={13} className="opacity-60" aria-hidden="true" />
            </>
          )}
          <span className="text-[var(--st-ink)]" aria-current="page">
            {breadcrumb}
          </span>
        </nav>

        <h1 className="max-w-[20ch] font-serif text-[clamp(2.5rem,5.4vw,4.75rem)] font-normal leading-[1.02] tracking-[-0.025em] text-[var(--st-ink)]">
          {title}
        </h1>
        <p className="mt-6 max-w-[60ch] text-[16px] leading-[1.68] text-[var(--st-ink-muted)] sm:text-[17.5px]">
          {description}
        </p>
      </div>
    </header>
  );
}
