import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export type GlassSurfaceVariant = "subtle" | "panel" | "elevated";

export interface GlassSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: GlassSurfaceVariant;
  as?: "div" | "article" | "section" | "aside";
  children: React.ReactNode;
}

const SURFACE_CLASS: Record<GlassSurfaceVariant, string> = {
  subtle: "ng-glass-subtle",
  panel: "ng-glass",
  elevated: "ng-glass-elevated",
};

export function GlassSurface({
  variant = "panel",
  as: Tag = "div",
  className = "",
  children,
  ...rest
}: GlassSurfaceProps) {
  return (
    <Tag className={`${SURFACE_CLASS[variant]} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

export type GlassButtonVariant = "primary" | "glass" | "ghost";
export type GlassButtonSize = "sm" | "md" | "lg";

interface BaseGlassButtonProps {
  variant?: GlassButtonVariant;
  size?: GlassButtonSize;
  className?: string;
  children: React.ReactNode;
}

interface InternalLinkProps extends BaseGlassButtonProps {
  href: string;
  external?: false;
  onClick?: () => void;
  type?: never;
  disabled?: never;
}

interface ExternalLinkProps extends BaseGlassButtonProps {
  href: string;
  external: true;
  onClick?: () => void;
  type?: never;
  disabled?: never;
}

interface NativeButtonProps extends BaseGlassButtonProps {
  href?: undefined;
  external?: never;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export type GlassButtonProps = InternalLinkProps | ExternalLinkProps | NativeButtonProps;

const BTN_VARIANT: Record<GlassButtonVariant, string> = {
  primary: "ng-btn-primary",
  glass: "ng-btn-glass",
  ghost: "ng-btn-ghost",
};

const BTN_SIZE: Record<GlassButtonSize, string> = {
  sm: "px-4 py-2 text-[13px]",
  md: "px-5 py-2.5 text-[14px]",
  lg: "px-6 py-3.5 text-[14.5px]",
};

export function GlassButton({
  variant = "primary",
  size = "md",
  className = "",
  children,
  href,
  external,
  onClick,
  type = "button",
  disabled,
}: GlassButtonProps) {
  const classes = `group inline-flex items-center justify-center gap-2 font-medium tracking-[-0.01em] select-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${BTN_VARIANT[variant]} ${BTN_SIZE[size]} ${className}`;

  if (href && external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={classes}
      >
        {children}
      </a>
    );
  }

  if (href) {
    return (
      <Link href={href} onClick={onClick} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}

export interface GlassInfoSurfaceProps {
  label: string;
  title: string;
  description: string;
  meta?: string;
  className?: string;
}

export function GlassInfoSurface({
  label,
  title,
  description,
  meta,
  className = "",
}: GlassInfoSurfaceProps) {
  return (
    <GlassSurface
      variant="subtle"
      className={`rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-4 ${className}`}
    >
      <div>
        <span className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--accent)] mb-2.5">
          {label}
        </span>
        <h3 className="font-serif text-[24px] leading-[1.15] tracking-[-0.02em] text-[var(--fg)]">
          {title}
        </h3>
        <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[var(--fg-secondary)]">
          {description}
        </p>
      </div>
      {meta && (
        <p className="pt-3 border-t border-[var(--line)] font-mono text-[11.5px] text-[var(--muted)]">
          {meta}
        </p>
      )}
    </GlassSurface>
  );
}

export interface GlassServicePanelProps {
  number: string;
  title: string;
  summary: string;
  capabilities: string[];
  href: string;
  flagship?: boolean;
  ctaLabel?: string;
}

export function GlassServicePanel({
  number,
  title,
  summary,
  capabilities,
  href,
  flagship = false,
  ctaLabel = "Explore service",
}: GlassServicePanelProps) {
  return (
    <GlassSurface
      variant={flagship ? "elevated" : "panel"}
      as="article"
      className={`rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6 transition-transform duration-200 hover:-translate-y-0.5 ${
        flagship ? "border-[var(--accent-border)]" : ""
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-5">
          <span className="font-mono text-[12px] text-[var(--muted)]">{number}</span>
          {flagship && (
            <span className="inline-flex items-center rounded-sm border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent)]">
              Flagship Practice
            </span>
          )}
        </div>
        <h3 className="font-serif text-[28px] sm:text-[32px] leading-[1.1] tracking-[-0.02em] text-[var(--fg)]">
          {title}
        </h3>
        <p className="mt-3 text-[14.5px] leading-[1.68] text-[var(--fg-secondary)]">{summary}</p>
        <ul className="mt-5 pt-5 border-t border-[var(--line)] grid grid-cols-1 sm:grid-cols-2 gap-2.5 list-none">
          {capabilities.map((cap) => (
            <li key={cap} className="flex items-start gap-2 text-[13.5px] text-[var(--fg-secondary)]">
              <span
                className="mt-2 h-[1.5px] w-2.5 shrink-0 bg-[var(--accent)]"
                aria-hidden="true"
              />
              <span>{cap}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-2">
        <Link
          href={href}
          className="group inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--accent)] hover:text-[var(--fg)] transition-colors"
        >
          <span>{ctaLabel}</span>
          <ArrowUpRight
            size={14}
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </GlassSurface>
  );
}

export interface GlassPortfolioPanelProps {
  title: string;
  category: string;
  projectType: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
  liveStatus?: "live" | "offline";
  media?: React.ReactNode;
  featured?: boolean;
  className?: string;
}

export function GlassPortfolioPanel({
  title,
  category,
  projectType,
  description,
  technologies,
  liveUrl,
  liveStatus = "live",
  media,
  featured = false,
  className = "",
}: GlassPortfolioPanelProps) {
  return (
    <GlassSurface
      variant={featured ? "elevated" : "panel"}
      as="article"
      className={`rounded-xl overflow-hidden flex flex-col justify-between ${className}`}
    >
      {media && <div className="relative w-full border-b border-[var(--line)]">{media}</div>}
      <div className="p-6 sm:p-7 flex flex-1 flex-col justify-between gap-5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[var(--muted)] mb-3">
            <span className="font-mono uppercase tracking-[0.06em] text-[var(--accent)]">
              {category}
            </span>
            <span className="rounded-sm border border-[var(--line)] bg-[var(--bg-subtle)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--fg-secondary)]">
              {projectType}
            </span>
          </div>
          <h3 className="font-serif text-[26px] sm:text-[30px] leading-[1.12] tracking-[-0.02em] text-[var(--fg)]">
            {title}
          </h3>
          <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[var(--fg-secondary)]">
            {description}
          </p>
        </div>

        <div className="flex flex-col gap-4 pt-4 border-t border-[var(--line)]">
          <div className="flex flex-wrap gap-1.5">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-sm border border-[var(--line)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11.5px] text-[var(--fg-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>

          {liveUrl && (
            <div className="flex items-center justify-between gap-3">
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--accent)] hover:text-[var(--fg)] transition-colors"
              >
                <span>
                  {liveStatus === "offline"
                    ? "Visit deployment URL (currently paused)"
                    : "View live project"}
                </span>
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          )}
        </div>
      </div>
    </GlassSurface>
  );
}

export interface GlassCtaSectionProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function GlassCtaSection({
  title = "Ready to Build Systems Your Team Can Own?",
  description = "Share what you want to automate, engineer, or improve. We respond directly with realistic scope and clear next steps.",
  primaryLabel = "Start a Project",
  primaryHref = "/contact",
  secondaryLabel,
  secondaryHref,
}: GlassCtaSectionProps) {
  return (
    <section className="w-full border-t border-[var(--st-rule)] py-20 sm:py-24">
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-10">
        <div className="ng-obsidian-hero-glow grid grid-cols-1 items-end gap-8 rounded-2xl border border-[var(--st-rule-strong)] bg-[var(--st-surface)] px-7 py-12 shadow-[var(--glass-shadow)] sm:px-12 sm:py-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <p className="mb-4 font-mono text-[12px] text-[var(--st-accent)]">
              Start a conversation
            </p>
            <h2 className="max-w-[18ch] font-serif text-[clamp(2.1rem,4.2vw,3.5rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[var(--st-ink)]">
              {title}
            </h2>
            <p className="mt-5 max-w-[54ch] text-[15.5px] leading-[1.68] text-[var(--st-ink-muted)] sm:text-[16.5px]">
              {description}
            </p>
          </div>
          <div className="flex flex-col items-stretch gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
            <GlassButton href={primaryHref} variant="primary" size="lg" className="w-full">
              <span>{primaryLabel}</span>
              <ArrowRight
                size={16}
                className="transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </GlassButton>
            {secondaryLabel && secondaryHref && (
              <GlassButton href={secondaryHref} variant="glass" size="lg" className="w-full">
                {secondaryLabel}
              </GlassButton>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
