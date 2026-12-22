import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, ShieldAlert } from "lucide-react";
import Navigation from "../Navigation";
import Footer from "../Footer";
import { GlassCtaSection } from "../glass";
import FaqAccordion, { type FaqItem } from "./FaqAccordion";
import { JsonLd, buildBreadcrumbSchema, buildServiceSchema } from "../seo/JsonLd";
import { ArchiveFrame } from "../studio/ArchiveFrame";
import { StudioStatusPill } from "../studio/StudioPrimitives";
import type { PortfolioProject } from "../../lib/portfolioProjects";

export type ServiceLayoutVariant =
  | "architecture-publication"
  | "editorial-showcase"
  | "systems-spec"
  | "editorial-ledger";

export interface ServiceDetailConfig {
  slug: string;
  breadcrumb: string;
  badge: string;
  serviceType: string;
  layoutVariant?: ServiceLayoutVariant;
  headline: string;
  headlineItalic?: string;
  supportingCopy: string;
  primaryCtaLabel: string;
  contactServiceParam: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  principlesTitle: string;
  principles: string[];
  honestNote?: string;
  capabilitiesTitle: string;
  capabilitiesSubtitle: string;
  capabilities: Array<{ title: string; description: string }>;
  sectionsTitle: string;
  sectionsSubtitle: string;
  deepSections: Array<{ title: string; summary: string; points: string[] }>;
  stackCategories: Array<{ label: string; items: string[] }>;
  relatedProjects?: PortfolioProject[];
  relatedLinks?: Array<{ label: string; href: string }>;
  faqs: FaqItem[];
  ctaTitle: string;
  ctaDescription: string;
  ctaLabel: string;
  customVisual?: React.ReactNode;
}

export default function ServiceDetailLayout({ config }: { config: ServiceDetailConfig }) {
  const path = `/services/${config.slug}`;
  const variant: ServiceLayoutVariant = config.layoutVariant ?? "editorial-showcase";

  return (
    <div className="min-h-screen flex flex-col text-[var(--st-ink)]">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: config.breadcrumb, path },
        ])}
      />
      <JsonLd
        data={buildServiceSchema({
          name: `${config.breadcrumb} Services`,
          serviceType: config.serviceType,
          description: config.supportingCopy,
          path,
        })}
      />
      <Navigation activeRoute="services" />

      <main id="main-content" className="flex-1 w-full">
        {/* Hero — Composed distinctly per layoutVariant */}
        <section className="relative w-full border-b border-[var(--st-rule)]">
          <div
            aria-hidden="true"
            className="ng-studio-grid-bg pointer-events-none absolute inset-0 opacity-50"
          />
          <div className="relative mx-auto w-full max-w-[1360px] px-5 pb-16 pt-10 sm:px-10 sm:pb-24 sm:pt-14">
            <nav
              aria-label="Breadcrumb"
              className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--st-rule)] pb-4 font-mono text-[15.5px] text-[var(--st-ink-subtle)]"
            >
              <div className="flex flex-wrap items-center gap-2">
                <Link href="/" className="transition-colors hover:text-[var(--st-ink)]">
                  Home
                </Link>
                <span aria-hidden="true">/</span>
                <Link href="/services" className="transition-colors hover:text-[var(--st-ink)]">
                  Services
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-[var(--st-ink)]" aria-current="page">
                  {config.breadcrumb}
                </span>
              </div>
              <span className="text-[var(--st-accent)]">{config.badge}</span>
            </nav>

            {variant === "editorial-ledger" || variant === "architecture-publication" ? (
              <>
                <div className="max-w-[1100px]">
                  <h1 className="text-[clamp(2.45rem,5.6vw,4.9rem)] font-semibold leading-[0.97] tracking-[-0.04em] text-[var(--st-ink)]">
                    {config.headline}{" "}
                    {config.headlineItalic && (
                      <span className="font-serif font-normal italic tracking-[-0.015em] text-[var(--st-accent)]">
                        {config.headlineItalic}
                      </span>
                    )}
                  </h1>
                </div>

                <div className="mt-12 grid grid-cols-1 gap-10 border-t border-[var(--st-rule)] pt-10 lg:grid-cols-12 lg:gap-12">
                  <div className="flex flex-col justify-between gap-8 lg:col-span-6">
                    <p className="max-w-[54ch] text-[16.5px] leading-[1.7] text-[var(--st-ink-muted)]">
                      {config.supportingCopy}
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                      <Link
                        href={`/contact?service=${encodeURIComponent(config.contactServiceParam)}`}
                        className="inline-flex items-center gap-2 bg-[var(--st-accent)] px-5 py-3 text-[15.5px] font-medium text-[var(--st-accent-ink)] transition-opacity hover:opacity-90"
                      >
                        <span>{config.primaryCtaLabel}</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                      {config.secondaryCtaLabel && config.secondaryCtaHref && (
                        <Link
                          href={config.secondaryCtaHref}
                          className="inline-flex items-center gap-2 border border-[var(--st-rule-strong)] bg-[var(--st-surface)] px-5 py-3 text-[15.5px] font-medium text-[var(--st-ink)] transition-colors hover:border-[var(--st-ink)]"
                        >
                          <span>{config.secondaryCtaLabel}</span>
                        </Link>
                      )}
                    </div>
                  </div>

                  <div className="border border-[var(--st-rule)] bg-[var(--st-surface)] p-6 sm:p-8 lg:col-span-6">
                    <p className="border-b border-[var(--st-rule)] pb-3.5 font-mono text-[15.5px] text-[var(--st-accent)]">
                      {config.principlesTitle}
                    </p>
                    <ul className="mt-5 flex list-none flex-col gap-3">
                      {config.principles.map((p) => (
                        <li
                          key={p}
                          className="flex items-start gap-2.5 text-[15.5px] leading-[1.6] text-[var(--st-ink)]"
                        >
                          <Check
                            size={14}
                            className="mt-1 shrink-0 text-[var(--st-accent)]"
                            aria-hidden="true"
                          />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                    {config.honestNote && (
                      <div className="mt-5 flex items-start gap-2.5 border-l-2 border-[var(--st-warn)] bg-[var(--st-elevated)] p-3.5 text-[15.5px] leading-relaxed text-[var(--st-ink-muted)]">
                        <ShieldAlert
                          size={14}
                          className="mt-0.5 shrink-0 text-[var(--st-warn)]"
                          aria-hidden="true"
                        />
                        <span>{config.honestNote}</span>
                      </div>
                    )}
                  </div>
                </div>
              </>
            ) : (
              <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-7">
                  <h1 className="max-w-[16ch] text-[clamp(2.4rem,5.2vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-[var(--st-ink)]">
                    {config.headline}{" "}
                    {config.headlineItalic && (
                      <span className="font-serif font-normal italic tracking-[-0.015em] text-[var(--st-accent)]">
                        {config.headlineItalic}
                      </span>
                    )}
                  </h1>

                  <p className="mt-6 max-w-[54ch] text-[16px] leading-[1.7] text-[var(--st-ink-muted)] sm:text-[17px]">
                    {config.supportingCopy}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/contact?service=${encodeURIComponent(config.contactServiceParam)}`}
                      className="inline-flex items-center gap-2 bg-[var(--st-accent)] px-5 py-3 text-[15.5px] font-medium text-[var(--st-accent-ink)] transition-opacity hover:opacity-90"
                    >
                      <span>{config.primaryCtaLabel}</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                    {config.secondaryCtaLabel && config.secondaryCtaHref && (
                      <Link
                        href={config.secondaryCtaHref}
                        className="inline-flex items-center gap-2 border border-[var(--st-rule-strong)] bg-[var(--st-surface)] px-5 py-3 text-[15.5px] font-medium text-[var(--st-ink)] transition-colors hover:border-[var(--st-ink)]"
                      >
                        <span>{config.secondaryCtaLabel}</span>
                      </Link>
                    )}
                  </div>
                </div>

                <div className="border border-[var(--st-rule)] bg-[var(--st-surface)] p-6 sm:p-7 lg:col-span-5">
                  <p className="border-b border-[var(--st-rule)] pb-3.5 font-mono text-[15.5px] text-[var(--st-accent)]">
                    {config.principlesTitle}
                  </p>
                  <ul className="mt-5 flex list-none flex-col gap-3">
                    {config.principles.map((p, idx) => (
                      <li
                        key={p}
                        className="flex items-start gap-3 text-[15.5px] leading-[1.6] text-[var(--st-ink)]"
                      >
                        <span className="mt-0.5 font-mono text-[15.5px] text-[var(--st-ink-subtle)]">
                          0{idx + 1}
                        </span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  {config.honestNote && (
                    <div className="mt-5 flex items-start gap-2.5 border-l-2 border-[var(--st-warn)] bg-[var(--st-elevated)] p-3.5 text-[15.5px] leading-relaxed text-[var(--st-ink-muted)]">
                      <ShieldAlert
                        size={14}
                        className="mt-0.5 shrink-0 text-[var(--st-warn)]"
                        aria-hidden="true"
                      />
                      <span>{config.honestNote}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Subject-Specific Visual Composition / Diagram Band */}
        {config.customVisual && (
          <section className="w-full py-16 sm:py-20">
            <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-10">{config.customVisual}</div>
          </section>
        )}

        {/* Scoped Capabilities — Varied layout structure by variant */}
        <section
          id="capabilities"
          className="w-full border-t border-[var(--st-rule)] bg-[var(--st-surface)] py-20 sm:py-28"
        >
          <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-10">
            <div className="mb-14 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="mb-2 font-mono text-[15.5px] text-[var(--st-accent)]">
                  Core capabilities
                </p>
                <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-[var(--st-ink)]">
                  {config.capabilitiesTitle}
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[15.5px] leading-[1.7] text-[var(--st-ink-muted)]">
                  {config.capabilitiesSubtitle}
                </p>
              </div>
            </div>

            {variant === "editorial-ledger" ? (
              <div className="divide-y divide-[var(--st-rule)] border-y border-[var(--st-rule)]">
                {config.capabilities.map((cap, idx) => (
                  <div
                    key={cap.title}
                    className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6"
                  >
                    <span className="font-mono text-[15.5px] text-[var(--st-accent)] sm:col-span-1">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-serif text-[24px] leading-[1.16] text-[var(--st-ink)] sm:col-span-4">
                      {cap.title}
                    </h3>
                    <p className="text-[15.5px] leading-[1.68] text-[var(--st-ink-muted)] sm:col-span-7">
                      {cap.description}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div
                className={`grid grid-cols-1 border-l border-t border-[var(--st-rule)] sm:grid-cols-2 ${
                  variant === "systems-spec" ? "lg:grid-cols-2" : "lg:grid-cols-3"
                }`}
              >
                {config.capabilities.map((cap, idx) => (
                  <div
                    key={cap.title}
                    className="flex flex-col gap-2.5 border-b border-r border-[var(--st-rule)] bg-[var(--st-ground)]/45 p-6 transition-colors hover:bg-[var(--st-elevated)] sm:p-7"
                  >
                    <span className="font-mono text-[15.5px] tabular-nums text-[var(--st-accent)]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-serif text-[23px] leading-[1.18] text-[var(--st-ink)]">
                      {cap.title}
                    </h3>
                    <p className="text-[15.5px] leading-[1.68] text-[var(--st-ink-muted)]">
                      {cap.description}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Deep Architectural Breakdown */}
        <section className="w-full border-t border-[var(--st-rule)] py-20 sm:py-28">
          <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-10">
            <div className="mb-14 max-w-[680px]">
              <p className="mb-2 font-mono text-[15.5px] text-[var(--st-ink-subtle)]">
                Practical scope
              </p>
              <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-[var(--st-ink)]">
                {config.sectionsTitle}
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-[var(--st-ink-muted)]">
                {config.sectionsSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {config.deepSections.map((sec, idx) => (
                <article
                  key={sec.title}
                  className="flex flex-col justify-between gap-6 border border-[var(--st-rule)] bg-[var(--st-surface)] p-6 sm:p-7"
                >
                  <div>
                    <span className="font-mono text-[15.5px] text-[var(--st-accent)]">
                      Layer 0{idx + 1}
                    </span>
                    <h3 className="mt-2 font-serif text-[25px] leading-[1.15] text-[var(--st-ink)]">
                      {sec.title}
                    </h3>
                    <p className="mt-2.5 text-[15.5px] leading-[1.68] text-[var(--st-ink-muted)]">
                      {sec.summary}
                    </p>
                  </div>
                  <ul className="flex list-none flex-col gap-2 border-t border-[var(--st-rule)] pt-4">
                    {sec.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2 text-[15.5px] text-[var(--st-ink)]"
                      >
                        <span
                          className="mt-2 h-[1.5px] w-2.5 shrink-0 bg-[var(--st-accent)]"
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Verified Relevant Builds (using ArchiveFrame + StudioStatusPill) */}
        {config.relatedProjects && config.relatedProjects.length > 0 && (
          <section className="w-full border-t border-[var(--st-rule)] bg-[var(--st-surface)] py-20 sm:py-28">
            <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-10">
              <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="mb-2 font-mono text-[15.5px] text-[var(--st-accent)]">
                    Verified archive
                  </p>
                  <h2 className="text-[clamp(1.85rem,3.4vw,2.85rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[var(--st-ink)]">
                    Relevant projects from our archive.
                  </h2>
                </div>
                <Link
                  href="/work"
                  className="ng-studio-link font-mono text-[15.5px] text-[var(--st-accent)]"
                >
                  <span>View all projects</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {config.relatedProjects.map((project) => (
                  <article
                    key={project.slug}
                    className="flex flex-col justify-between border border-[var(--st-rule)] bg-[var(--st-ground)]"
                  >
                    {project.imageWebp ? (
                      <ArchiveFrame
                        imageSrc={project.imageWebp}
                        imageAlt={project.imageAlt}
                        aspectClass="aspect-[16/10]"
                        captionLeft={project.projectType}
                        captionRight={
                          project.liveStatus === "paused"
                            ? "Render HTTP 503"
                            : project.liveStatus === "live"
                              ? "Live"
                              : "Repo only"
                        }
                        className="border-0 border-b border-[var(--st-rule)]"
                      />
                    ) : (
                      <div className="border-b border-[var(--st-rule)] bg-[var(--st-surface)] px-5 py-6 font-mono text-[15.5px] text-[var(--st-brass)]">
                        {project.projectType} · Live web platform
                      </div>
                    )}
                    <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                      <div className="space-y-3">
                        <StudioStatusPill
                          tone={
                            project.liveStatus === "live"
                              ? "live"
                              : project.liveStatus === "paused"
                                ? "paused"
                                : "info"
                          }
                          label={
                            project.liveStatus === "paused"
                              ? "Paused · Render HTTP 503"
                              : project.liveStatus === "live"
                                ? "Live deployment"
                                : "Repository prototype"
                          }
                        />
                        <h3 className="font-serif text-[24px] leading-[1.15] text-[var(--st-ink)]">
                          {project.name}
                        </h3>
                        <p className="text-[15.5px] leading-[1.65] text-[var(--st-ink-muted)]">
                          {project.shortDescription}
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-3 border-t border-[var(--st-rule)] pt-4 text-[15.5px] font-medium">
                        {project.hasCaseStudy ? (
                          <Link
                            href={`/work/${project.slug}`}
                            className="ng-studio-link text-[var(--st-ink)]"
                          >
                            <span>Inspect architecture</span>
                            <ArrowRight size={13} aria-hidden="true" />
                          </Link>
                        ) : (
                          project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="ng-studio-link text-[var(--st-accent)]"
                            >
                              <span>Visit live</span>
                              <ArrowUpRight size={13} aria-hidden="true" />
                            </a>
                          )
                        )}
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ng-studio-link text-[var(--st-ink-muted)] hover:text-[var(--st-ink)]"
                          >
                            <span>GitHub</span>
                            <ArrowUpRight size={13} aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Stack / Tooling */}
        <section className="w-full border-t border-[var(--st-rule)] py-20 sm:py-24">
          <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-10">
            <h2 className="mb-10 text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--st-ink)]">
              Tools &amp; technical foundations.
            </h2>
            <div className="grid grid-cols-1 border-l border-t border-[var(--st-rule)] sm:grid-cols-2 lg:grid-cols-3">
              {config.stackCategories.map((cat) => (
                <div
                  key={cat.label}
                  className="border-b border-r border-[var(--st-rule)] bg-[var(--st-surface)] p-6"
                >
                  <h3 className="mb-3.5 font-mono text-[15.5px] text-[var(--st-accent)]">
                    {cat.label}
                  </h3>
                  <ul className="flex list-none flex-col gap-2 text-[15.5px] text-[var(--st-ink)]">
                    {cat.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--st-accent)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs + Related Reading */}
        <section className="w-full border-t border-[var(--st-rule)] bg-[var(--st-surface)] py-20 sm:py-28">
          <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-10">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
              <div className="lg:sticky lg:top-24 lg:col-span-4">
                <p className="mb-2 font-mono text-[15.5px] text-[var(--st-accent)]">FAQ</p>
                <h2 className="text-[clamp(1.8rem,3vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--st-ink)]">
                  Common questions.
                </h2>
                {config.relatedLinks && config.relatedLinks.length > 0 && (
                  <div className="mt-6 flex flex-col gap-2.5 border-t border-[var(--st-rule)] pt-6 text-[15.5px]">
                    <span className="font-mono text-[15.5px] text-[var(--st-ink-subtle)]">
                      Related reading
                    </span>
                    {config.relatedLinks.map((rl) => (
                      <Link
                        key={rl.href}
                        href={rl.href}
                        className="ng-studio-link w-fit text-[var(--st-accent)]"
                      >
                        <span>{rl.label}</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="lg:col-span-8">
                <FaqAccordion items={config.faqs} idPrefix={`${config.slug}-faq`} />
              </div>
            </div>
          </div>
        </section>

        <GlassCtaSection
          title={config.ctaTitle}
          description={config.ctaDescription}
          primaryLabel={config.ctaLabel}
          primaryHref={`/contact?service=${encodeURIComponent(config.contactServiceParam)}`}
          secondaryLabel="All Services"
          secondaryHref="/services"
        />
      </main>

      <Footer />
    </div>
  );
}
