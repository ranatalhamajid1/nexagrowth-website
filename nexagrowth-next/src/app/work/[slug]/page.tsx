import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navigation from "../../../components/Navigation";
import Footer from "../../../components/Footer";
import PageHeader from "../../../components/PageHeader";
import { Cta, Head } from "../../../components/Blocks";
import { JsonLd, buildBreadcrumbSchema } from "../../../components/seo/JsonLd";
import { PORTFOLIO_PROJECTS, getProjectBySlug } from "../../../lib/portfolioProjects";
import { WORK_SUMMARIES } from "../../../data/workSummaries";
import { SITE_CONFIG } from "../../../lib/siteConfig";
import { pageMeta } from "../../../lib/pageMeta";

type Props = { params: Promise<{ slug: string }> };
const CASES = PORTFOLIO_PROJECTS.filter((p) => p.hasCaseStudy);

export function generateStaticParams() {
  return CASES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProjectBySlug(slug);
  if (!p?.hasCaseStudy) return { title: "Project not found" };
  return pageMeta({ path: `/work/${slug}`, title: `${p.name}: How We Built It`, description: WORK_SUMMARIES[slug], image: p.imageWebp ?? undefined });
}

export default async function WorkCaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const p = getProjectBySlug(slug);
  if (!p?.hasCaseStudy || !p.caseStudy) notFound();
  const cs = p.caseStudy;
  const next = CASES[(CASES.findIndex((c) => c.slug === slug) + 1) % CASES.length];
  const live = p.liveStatus === "live" && p.liveUrl;

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{ name: "Home", path: "/" }, { name: "Work", path: "/work" }, { name: p.name, path: `/work/${slug}` }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareSourceCode",
          name: p.name,
          description: p.verifiedOverview,
          url: `${SITE_CONFIG.brand.domain}/work/${slug}`,
          ...(p.repoUrl ? { codeRepository: p.repoUrl } : {}),
          ...(p.imageWebp ? { image: `${SITE_CONFIG.brand.domain}${p.imageWebp}` } : {}),
          programmingLanguage: p.technologies,
          author: { "@id": `${SITE_CONFIG.brand.domain}/#founder` },
          creator: { "@id": `${SITE_CONFIG.brand.domain}/#organization` },
        }}
      />
      <Navigation activeRoute="work" />
      <main id="main-content">
        <PageHeader breadcrumb={p.name} parentBreadcrumb={{ label: "Work", href: "/work" }} title={p.name} description={WORK_SUMMARIES[slug]}>
          <p className="kind">{p.projectType}</p>
          <div className="row">
            {live && <a href={p.liveUrl!} target="_blank" rel="noopener noreferrer" className="btn">Open the live app</a>}
            {p.repoUrl && <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className={live ? "btn line" : "btn"}>Read the code</a>}
          </div>
          {p.liveStatus === "paused" && <p className="byline">The live demo is paused right now. The full code is on GitHub.</p>}
        </PageHeader>

        {p.imageAvif && (
          <div className="wrap">
            <Image unoptimized src={p.imageAvif} alt={p.imageAlt} width={p.imageWidth} height={p.imageHeight} preload className="case-shot" />
          </div>
        )}

        <section className="sec">
          <div className="wrap">
            <div className="aside !mt-0">
              <h2 id="how-it-is-built" className="d2">How it is built</h2>
              <div className="grid gap-6">
                <p className="lead !text-[var(--fg)]">{cs.scope}</p>
                <p className="body">{cs.architectureSummary}</p>
                <p className="body"><strong className="text-[var(--fg)]">Built with:</strong> {p.technologies.join(", ")}.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="answer sec">
          <div className="wrap !grid-cols-1">
            <Head title="What it does" />
            <ul className="ticks">{cs.verifiedFeatures.map((f) => <li key={f}>{f}</li>)}</ul>
          </div>
        </section>

        <section className="sec">
          <div className="wrap pairs">
            <div className="grid content-start gap-6">
              <h2 id="engineering" className="d3">Worth a closer look</h2>
              <ul className="ticks one">{cs.engineeringHighlights.map((f) => <li key={f}>{f}</li>)}</ul>
            </div>
            <div className="grid content-start gap-6">
              <h2 id="limits" className="d3">What you should know</h2>
              <ul className="ticks one">{cs.limitationsAndNotes.map((f) => <li key={f}>{f}</li>)}</ul>
            </div>
          </div>
          <div className="wrap mt-16"><p className="lead">Next project: <Link href={`/work/${next.slug}`} className="link text-[var(--fg)]">{next.name}</Link></p></div>
        </section>

        <Cta title="Need something similar?" text="Tell us how your team works and we will plan the first version." href="/contact" label="Start a project" second={{ href: "/services/software-development", label: "Custom software" }} />
      </main>
      <Footer />
    </>
  );
}
