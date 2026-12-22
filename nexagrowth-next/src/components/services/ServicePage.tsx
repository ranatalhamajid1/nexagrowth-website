import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navigation from "../Navigation";
import Footer from "../Footer";
import SceneFilm from "../SceneFilm";
import { Breadcrumbs } from "../PageHeader";
import { Answer, Cta, DataTable, Head, Questions, Steps, WorkList } from "../Blocks";
import { JsonLd, buildBreadcrumbSchema, buildFaqSchema, buildServiceSchema, buildWebPageSchema } from "../seo/JsonLd";
import { SERVICE_PAGES, type ServicePageData } from "../../data/servicePages";
import { workItems } from "../../data/workSummaries";
import { SITE_UPDATED } from "../../data/homeContent";
import { pageMeta } from "../../lib/pageMeta";

export const serviceMeta = (slug: string): Metadata => {
  const s = SERVICE_PAGES[slug];
  return pageMeta({ path: `/services/${slug}`, title: s.metaTitle, description: s.metaDescription });
};

export default function ServicePage({ slug, published }: { slug: string; published: string }) {
  const s: ServicePageData = SERVICE_PAGES[slug];
  const path = `/services/${slug}`;
  const contact = `/contact?service=${encodeURIComponent(s.contactService)}`;
  return (
    <>
      <JsonLd data={buildWebPageSchema({ path, name: s.metaTitle, description: s.metaDescription, datePublished: published, dateModified: SITE_UPDATED.iso })} />
      <JsonLd data={buildBreadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: s.name, path }])} />
      <JsonLd data={buildServiceSchema({ name: s.name, serviceType: s.serviceType, description: s.metaDescription, path })} />
      <JsonLd data={buildFaqSchema([s.what, ...s.faqs], { description: `Common questions about ${s.name}`, dateCreated: SITE_UPDATED.iso })} />
      <Navigation activeRoute="services" />
      <main id="main-content">
        <section className="svc-hero dim">
          <div className="wrap">
            <Breadcrumbs trail={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }]} current={s.name} />
            <div className="svc-grid">
              <div className="hero-copy">
                <h1 className="d1">{s.h1}</h1>
                <p className="lead speak">{s.intro}</p>
                <div className="row"><Link href={contact} className="btn">{s.cta}</Link></div>
              </div>
              <SceneFilm scene={s.scene} preload />
            </div>
          </div>
        </section>

        <Answer question={s.what.question} answer={s.what.answer} />

        <section className="sec">
          <div className="wrap">
            <Head title="What you can ask us for" id="included" />
            <dl className="defs">
              {s.includes.map((c) => (
                <div key={c.title}><dt>{c.title}</dt><dd>{c.text}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section className="answer sec">
          <div className="wrap !grid-cols-1">
            <Head title={s.stepsTitle} />
            <Steps items={s.steps} />
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <Head title={s.table.title} />
            <DataTable caption={s.table.caption} head={s.table.head} rows={s.table.rows} />
            <div className="aside">
              <h2 id="good-to-know" className="d3">{s.note.title}</h2>
              <div className="grid gap-6">
                <p className="body">{s.note.text}</p>
                <p className="body"><strong className="text-[var(--fg)]">Tools we use:</strong> {s.tools}.</p>
              </div>
            </div>
          </div>
        </section>

        {s.projects.length > 0 && (
          <section className="answer sec">
            <div className="wrap !grid-cols-1">
              <Head title="Related work" text="Our own builds and study projects, not client work." />
              <WorkList items={workItems(s.projects)} />
            </div>
          </section>
        )}

        <section className="sec">
          <div className="wrap">
            <Head title={`Questions about ${s.name === "SEO and digital marketing" ? "SEO" : s.name.replace(/^(?!AI|Shopify)./, (c) => c.toLowerCase())}`} id="questions" />
            <Questions items={s.faqs} />
            <nav aria-label="Related pages" className="row mt-16 gap-x-8 gap-y-4">
              {s.links.map((l) => <Link key={l.href} href={l.href} className="link">{l.label}</Link>)}
            </nav>
          </div>
        </section>

        <Cta title={s.ctaTitle} text="A few lines are enough. We reply with questions, a clear scope and a price." href={contact} label={s.cta}
          second={{ href: "/pricing", label: "See prices" }} />
      </main>
      <Footer />
    </>
  );
}
