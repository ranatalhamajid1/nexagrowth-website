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
    <header className="relative w-full border-b border-[var(--st-rule)] bg-[var(--st-ground)]">
      <div className="relative mx-auto w-full max-w-[1320px] px-5 py-12 sm:px-8 sm:py-16">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 border-b border-[var(--st-rule)] pb-4 font-mono text-[12px] text-[var(--st-ink-subtle)]"
        >
          <Link href="/" className="transition-colors duration-150 hover:text-[var(--st-ink)]">
            Home
          </Link>
          <ChevronRight size={13} strokeWidth={1.5} className="opacity-60" aria-hidden="true" />
          {parentBreadcrumb && (
            <>
              <Link
                href={parentBreadcrumb.href}
                className="transition-colors duration-150 hover:text-[var(--st-ink)]"
              >
                {parentBreadcrumb.label}
              </Link>
              <ChevronRight size={13} strokeWidth={1.5} className="opacity-60" aria-hidden="true" />
            </>
          )}
          <span className="text-[var(--st-ink)]" aria-current="page">
            {breadcrumb}
          </span>
        </nav>

        <h1 className="max-w-[22ch] font-serif text-[clamp(2.25rem,4.6vw,3.75rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[var(--st-ink)]">
          {title}
        </h1>
        <p className="mt-5 max-w-[60ch] text-[15.5px] leading-[1.65] text-[var(--st-ink-muted)] sm:text-[16.5px]">
          {description}
        </p>
      </div>
    </header>
  );
}
