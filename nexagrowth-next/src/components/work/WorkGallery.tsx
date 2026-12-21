"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Code2, ExternalLink, Globe, Info, PauseCircle } from "lucide-react";
import { PORTFOLIO_PROJECTS, type PortfolioProject } from "../../lib/portfolioProjects";
import { ArchiveFrame } from "../studio/ArchiveFrame";
import { StudioStatusPill, StudioTabs, type StudioTabItem } from "../studio/StudioPrimitives";

const FILTERS = ["All", "AI & Automation", "Web & Software", "Security & Systems"] as const;
type FilterOption = (typeof FILTERS)[number];

const FILTER_TABS: StudioTabItem[] = FILTERS.map((filter) => {
  const count =
    filter === "All"
      ? PORTFOLIO_PROJECTS.length
      : PORTFOLIO_PROJECTS.filter((p) => p.filterGroup === filter).length;
  return {
    id: filter,
    label: filter,
    meta: String(count).padStart(2, "0"),
  };
});

function getStatusPillProps(project: PortfolioProject): {
  tone: "live" | "paused" | "info";
  label: string;
} {
  if (project.liveStatus === "live") {
    return { tone: "live", label: "LIVE DEPLOYMENT" };
  }
  if (project.liveStatus === "paused") {
    return { tone: "paused", label: "DEPLOYMENT PAUSED (HTTP 503)" };
  }
  return { tone: "info", label: "PUBLIC REPOSITORY" };
}

function ProjectMedia({ project, index }: { project: PortfolioProject; index: number }) {
  const indexLabel = `ARCHIVE ${String(index + 1).padStart(2, "0")}`;

  if (project.imageWebp) {
    return (
      <ArchiveFrame
        imageSrc={project.imageWebp}
        imageAlt={project.imageAlt}
        aspectClass="aspect-[16/10]"
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 640px"
        captionLeft={`${indexLabel} // ${project.projectType.toUpperCase()}`}
        captionRight={project.category}
        className="border-0 border-b border-[var(--st-rule)]"
      />
    );
  }

  return (
    <figure className="relative flex flex-col border-b border-[var(--st-rule)] bg-[var(--st-elevated)]">
      <div
        aria-label={project.imageAlt}
        className="ng-studio-grid-bg relative aspect-[16/10] w-full overflow-hidden p-6 sm:p-8 flex flex-col justify-between"
      >
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 border border-[var(--st-rule-strong)] bg-[var(--st-surface)] px-3 py-1 font-mono text-[11px] text-[var(--st-ink)]">
            <Globe size={12} className="text-[var(--st-accent)]" aria-hidden="true" />
            www.talhamajid.me
          </span>
          <StudioStatusPill tone="live" label="LIVE PLATFORM" />
        </div>

        <div className="py-4">
          <p className="font-serif text-[28px] sm:text-[32px] leading-[1.08] text-[var(--st-ink)]">
            Developing code,
            <span className="block italic text-[var(--st-ink-muted)]">
              crafting creative media.
            </span>
          </p>
          <p className="mt-2.5 text-[13.5px] text-[var(--st-ink-muted)]">
            Founder&apos;s live Next.js personal portfolio and technical blog.
          </p>
        </div>

        <div className="border-t border-[var(--st-rule)] pt-3 font-mono text-[11.5px] text-[var(--st-ink-subtle)] inline-flex items-center gap-2">
          <Code2 size={13} className="text-[var(--st-accent)]" aria-hidden="true" />
          <span>Next.js · React 19 · TypeScript · Tailwind CSS</span>
        </div>
      </div>

      <figcaption className="flex items-center justify-between gap-4 border-t border-[var(--st-rule)] bg-[var(--st-surface)] px-4 py-2.5 font-mono text-[11px] text-[var(--st-ink-subtle)]">
        <span className="truncate">
          {indexLabel} {"//"} {project.projectType.toUpperCase()}
        </span>
        <span className="shrink-0 text-[var(--st-ink-muted)]">{project.category}</span>
      </figcaption>
    </figure>
  );
}

export default function WorkGallery() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const visibleProjects =
    activeFilter === "All"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.filterGroup === activeFilter);

  return (
    <section className="w-full py-12 sm:py-18">
      <div className="mx-auto w-full max-w-[1360px] px-6 sm:px-10 lg:px-12">
        {/* Transparent Classification Notice */}
        <div className="mb-10 border border-[var(--st-rule)] border-l-2 border-l-[var(--st-accent)] bg-[var(--st-surface)] p-5 flex items-start gap-3 text-[13.5px] leading-relaxed text-[var(--st-ink-muted)]">
          <Info
            size={17}
            className="mt-0.5 shrink-0 text-[var(--st-accent)]"
            aria-hidden="true"
          />
          <p>
            Every project below has been inspected against its live deployment and/or public GitHub
            repository. Each entry is truthfully classified (Internal Project, Concept Website,
            Educational/Academic Project, or Founder Portfolio) with zero fabricated client metrics
            or invented case-study claims.
          </p>
        </div>

        {/* Category Filter Bar */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--st-rule)] pb-6">
          <StudioTabs
            items={FILTER_TABS}
            activeId={activeFilter}
            onChange={(id) => setActiveFilter(id as FilterOption)}
            ariaLabel="Filter projects by discipline"
          />
          <span className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-[var(--st-ink-subtle)]">
            SHOWING {String(visibleProjects.length).padStart(2, "0")} OF{" "}
            {String(PORTFOLIO_PROJECTS.length).padStart(2, "0")} VERIFIED BUILDS
          </span>
        </div>

        {/* Portfolio Archive Grid */}
        <div
          id={`studio-panel-${activeFilter}`}
          role="tabpanel"
          aria-labelledby={`studio-tab-${activeFilter}`}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {visibleProjects.map((project, idx) => {
            const statusPill = getStatusPillProps(project);

            return (
              <article
                key={project.slug}
                className="ng-card-interactive group"
              >
                <div className="ng-card-surface flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--st-rule)] bg-[var(--st-surface)] shadow-[var(--glass-shadow-sm)]">
                <ProjectMedia project={project} index={idx} />

                <div className="p-6 sm:p-8 flex flex-1 flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <StudioStatusPill tone={statusPill.tone} label={statusPill.label} />
                      <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--st-ink-subtle)]">
                        {project.projectType}
                      </span>
                    </div>

                    <h2 className="font-sans font-semibold text-[26px] sm:text-[28px] leading-[1.12] tracking-[-0.03em] text-[var(--st-ink)]">
                      {project.name}
                    </h2>

                    <p className="mt-3 text-[14.5px] leading-[1.68] text-[var(--st-ink-muted)]">
                      {project.verifiedOverview}
                    </p>

                    {project.liveStatusNote && (
                      <p className="mt-4 flex items-start gap-2.5 border border-[var(--st-rule)] border-l-2 border-l-[var(--st-warn)] bg-[var(--st-ground)] px-3.5 py-2.5 text-[12.5px] leading-relaxed text-[var(--st-ink-muted)]">
                        <PauseCircle
                          size={14}
                          className="mt-0.5 shrink-0 text-[var(--st-warn)]"
                          aria-hidden="true"
                        />
                        <span>{project.liveStatusNote}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-5 pt-5 border-t border-[var(--st-rule)]">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[var(--st-rule)] bg-[var(--st-ground)] px-2.5 py-1 font-mono text-[11px] text-[var(--st-ink-muted)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <div className="flex flex-wrap items-center gap-4">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--st-accent)] hover:text-[var(--st-ink)] transition-colors"
                          >
                            <span>
                              {project.liveStatus === "paused"
                                ? "Deployment URL"
                                : "View Live Project"}
                            </span>
                            <ExternalLink size={13} aria-hidden="true" />
                          </a>
                        )}
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[13px] text-[var(--st-ink-muted)] hover:text-[var(--st-ink)] transition-colors"
                          >
                            <span>Source on GitHub</span>
                            <ArrowUpRight size={13} aria-hidden="true" />
                          </a>
                        )}
                      </div>

                      {project.hasCaseStudy && (
                        <Link
                          href={`/work/${project.slug}`}
                          className="inline-flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-[0.06em] text-[var(--st-ink)] hover:text-[var(--st-accent)] transition-colors"
                        >
                          <span>Technical Breakdown</span>
                          <ArrowRight size={13} aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
