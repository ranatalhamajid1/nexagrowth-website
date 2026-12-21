import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Info,
  PauseCircle,
} from "lucide-react";
import Navigation from "../../../components/Navigation";
import Footer from "../../../components/Footer";
import CtaBanner from "../../../components/CtaBanner";
import { GlassButton } from "../../../components/glass";
import { ArchiveFrame } from "../../../components/studio/ArchiveFrame";
import { StudioStatusPill } from "../../../components/studio/StudioPrimitives";
import { JsonLd, buildBreadcrumbSchema } from "../../../components/seo/JsonLd";
import { PORTFOLIO_PROJECTS, getProjectBySlug } from "../../../lib/portfolioProjects";
import { SITE_CONFIG } from "../../../lib/siteConfig";

export function generateStaticParams() {
  return PORTFOLIO_PROJECTS.filter((p) => p.hasCaseStudy).map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project || !project.hasCaseStudy) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.name} — Technical Breakdown`,
    description: project.shortDescription,
    alternates: {
      canonical: `${SITE_CONFIG.brand.domain}/work/${project.slug}`,
    },
    openGraph: {
      title: `${project.name} — Technical Breakdown | NexaGrowth`,
      description: project.shortDescription,
      url: `${SITE_CONFIG.brand.domain}/work/${project.slug}`,
      images: project.imageWebp
        ? [{ url: project.imageWebp, alt: project.imageAlt }]
        : [{ url: "/opengraph-image", width: 1200, height: 630, alt: project.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} — Technical Breakdown | NexaGrowth`,
      description: project.shortDescription,
      images: [project.imageWebp || "/opengraph-image"],
    },
  };
}

export default async function WorkCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project || !project.hasCaseStudy || !project.caseStudy) {
    notFound();
  }

  const cs = project.caseStudy;
  const statusTone =
    project.liveStatus === "live"
      ? "live"
      : project.liveStatus === "paused"
        ? "paused"
        : "info";
  const statusLabel =
    project.liveStatus === "live"
      ? "LIVE DEPLOYMENT"
      : project.liveStatus === "paused"
        ? "DEPLOYMENT PAUSED (HTTP 503)"
        : "PUBLIC REPOSITORY";

  const workSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.name,
    applicationCategory: project.category,
    operatingSystem: "Web",
    description: project.verifiedOverview,
    url: `${SITE_CONFIG.brand.domain}/work/${project.slug}`,
    image: project.imageWebp ? `${SITE_CONFIG.brand.domain}${project.imageWebp}` : undefined,
    creator: {
      "@id": `${SITE_CONFIG.brand.domain}/#organization`,
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--st-ground)] text-[var(--st-ink)]">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: project.name, path: `/work/${project.slug}` },
        ])}
      />
      <JsonLd data={workSchema} />
      <Navigation activeRoute="work" />

      <main id="main-content" className="flex-1 w-full">
        {/* Architectural Dossier Header */}
        <section className="w-full border-b border-[var(--st-rule)] py-14 sm:py-20">
          <div className="mx-auto w-full max-w-[1360px] px-6 sm:px-10 lg:px-12">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.12em] text-[var(--st-ink-muted)] hover:text-[var(--st-accent)] transition-colors mb-8"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Back to Work Archive</span>
            </Link>

            <div className="flex flex-wrap items-center gap-3 mb-5">
              <StudioStatusPill tone={statusTone} label={statusLabel} />
              <span className="border border-[var(--st-rule)] bg-[var(--st-surface)] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--st-accent)]">
                {project.projectType}
              </span>
              <span className="font-mono text-[11.5px] text-[var(--st-ink-subtle)]">
                {project.category}
              </span>
            </div>

            <h1 className="font-sans font-semibold text-[38px] sm:text-[54px] lg:text-[64px] leading-[1.02] tracking-[-0.04em] text-[var(--st-ink)] max-w-[18ch]">
              {project.name}
            </h1>

            <p className="mt-5 text-[16.5px] sm:text-[18px] leading-[1.7] text-[var(--st-ink-muted)] max-w-[66ch]">
              {project.verifiedOverview}
            </p>

            {project.liveStatusNote && (
              <div className="mt-6 border border-[var(--st-rule)] border-l-2 border-l-[var(--st-warn)] bg-[var(--st-surface)] px-4 py-3.5 inline-flex items-start gap-2.5 text-[13px] text-[var(--st-ink-muted)]">
                <PauseCircle
                  size={15}
                  className="mt-0.5 shrink-0 text-[var(--st-warn)]"
                  aria-hidden="true"
                />
                <span>{project.liveStatusNote}</span>
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              {project.liveUrl && (
                <GlassButton href={project.liveUrl} external variant="primary" size="md">
                  <span>
                    {project.liveStatus === "paused" ? "Open Deployment URL" : "Open Live Project"}
                  </span>
                  <ExternalLink size={14} aria-hidden="true" />
                </GlassButton>
              )}
              {project.repoUrl && (
                <GlassButton href={project.repoUrl} external variant="glass" size="md">
                  <span>Inspect GitHub Repository</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </GlassButton>
              )}
            </div>
          </div>
        </section>

        {/* Visual Showcase */}
        {project.imageWebp && (
          <section className="w-full py-12 sm:py-16">
            <div className="mx-auto w-full max-w-[1360px] px-6 sm:px-10 lg:px-12">
              <ArchiveFrame
                imageSrc={project.imageWebp}
                imageAlt={project.imageAlt}
                aspectClass="aspect-[16/10]"
                sizes="(max-width: 1024px) 100vw, 1280px"
                captionLeft={`VERIFIED INTERFACE CAPTURE // ${project.name.toUpperCase()}`}
                captionRight={project.projectType}
                priority
              />
            </div>
          </section>
        )}

        {/* Technical Breakdown */}
        <section className="w-full border-t border-[var(--st-rule)] bg-[var(--st-surface)] py-16 sm:py-24">
          <div className="mx-auto w-full max-w-[1360px] px-6 sm:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 flex flex-col gap-12">
              <div className="border-b border-[var(--st-rule)] pb-10">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--st-accent)]">
                  01 // ARCHITECTURE SUMMARY
                </span>
                <h2 className="mt-2 font-sans font-semibold text-[28px] sm:text-[34px] tracking-[-0.03em] text-[var(--st-ink)] mb-4">
                  Scope &amp; Architecture
                </h2>
                <p className="text-[15.5px] leading-[1.74] text-[var(--st-ink-muted)]">
                  {cs.scope}
                </p>
                <p className="mt-4 text-[15.5px] leading-[1.74] text-[var(--st-ink-muted)]">
                  {cs.architectureSummary}
                </p>
              </div>

              <div className="border-b border-[var(--st-rule)] pb-10">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--st-accent)]">
                  02 // IMPLEMENTED FUNCTIONALITY
                </span>
                <h2 className="mt-2 font-sans font-semibold text-[28px] sm:text-[34px] tracking-[-0.03em] text-[var(--st-ink)] mb-5">
                  Verified Capabilities Implemented
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[var(--st-rule)] bg-[var(--st-ground)] list-none">
                  {cs.verifiedFeatures.map((feat, idx) => (
                    <li
                      key={feat}
                      className="border-r border-b border-[var(--st-rule)] p-5 flex items-start gap-3 text-[14.5px] leading-[1.65] text-[var(--st-ink-muted)]"
                    >
                      <CheckCircle2
                        size={15}
                        className="mt-1 shrink-0 text-[var(--st-accent)]"
                        aria-hidden="true"
                      />
                      <div className="flex flex-col gap-1">
                        <span className="font-mono text-[10.5px] text-[var(--st-ink-subtle)]">
                          CAPABILITY {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="text-[var(--st-ink)]">{feat}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--st-accent)]">
                  03 // ENGINEERING NOTES
                </span>
                <h2 className="mt-2 font-sans font-semibold text-[28px] sm:text-[34px] tracking-[-0.03em] text-[var(--st-ink)] mb-5">
                  Engineering Highlights
                </h2>
                <ul className="flex flex-col gap-3 list-none">
                  {cs.engineeringHighlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[15px] leading-[1.68] text-[var(--st-ink-muted)]"
                    >
                      <span
                        className="mt-2.5 h-[1.5px] w-4 bg-[var(--st-accent)] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="lg:col-span-4 flex flex-col gap-6">
              <div className="border border-[var(--st-rule)] bg-[var(--st-ground)] p-6">
                <h3 className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-[var(--st-accent)] mb-4">
                  VERIFIED TECHNOLOGIES
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[var(--st-rule)] bg-[var(--st-surface)] px-2.5 py-1 font-mono text-[11.5px] text-[var(--st-ink)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border border-[var(--st-rule)] border-l-2 border-l-[var(--st-brass)] bg-[var(--st-ground)] p-6">
                <h3 className="inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.12em] text-[var(--st-ink)] mb-4">
                  <Info size={14} className="text-[var(--st-brass)]" aria-hidden="true" />
                  <span>Context &amp; Transparency Notes</span>
                </h3>
                <ul className="flex flex-col gap-3 text-[13.5px] leading-relaxed text-[var(--st-ink-muted)] list-none">
                  {cs.limitationsAndNotes.map((note) => (
                    <li
                      key={note}
                      className="border-t border-[var(--st-rule)] pt-3 first:border-t-0 first:pt-0"
                    >
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </section>

        <CtaBanner
          ctaHref="/contact"
          title="Need Similar Architecture Built for Your Business?"
          description="Tell us about your application, dashboard, or workflow goals and we will map a clear engineering scope."
        />
      </main>

      <Footer />
    </div>
  );
}
