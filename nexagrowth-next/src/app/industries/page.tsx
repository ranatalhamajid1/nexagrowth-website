import React from "react";
import Link from "next/link";
import PageShell from "../../components/PageShell";
import PageHeader from "../../components/PageHeader";
import { Answer, Cta } from "../../components/Blocks";
import { INDUSTRIES_COPY } from "../../data/siteCopy";
import { SERVICE_PAGES } from "../../data/servicePages";
import { pageMeta } from "../../lib/pageMeta";

const META = {
  title: "Industries: Websites, AI and SEO for Your Field",
  description: "How we plan websites, AI automation and SEO for healthcare, real estate, stores, professional services, trades, hospitality and startups.",
};
export const metadata = pageMeta({ path: "/industries", ...META });

const WHAT = {
  question: "Which industries does NexaGrowth work for?",
  answer:
    "NexaGrowth plans projects for seven fields: healthcare, real estate, e-commerce, professional services, construction and home services, hospitality, and startups. The lists on this page show what we can build for each one. They are ideas and capabilities, not past client results. If your field is missing, ask us and we will be honest about the fit.",
};

export default function IndustriesPage() {
  return (
    <PageShell path="/industries" crumb="Industries" {...META} published="2026-12-22" active="industries" faqs={[WHAT]}>
      <PageHeader breadcrumb="Industries" title="Your customers ask different questions"
        description="A clinic, a shop and a law firm should not have the same website. Pick your field and see where we would start.">
        <nav aria-label="Jump to an industry" className="row">
          {INDUSTRIES_COPY.map((n) => <a key={n.id} href={`#${n.id}`} className="btn line sm">{n.name}</a>)}
        </nav>
      </PageHeader>
      <Answer question={WHAT.question} answer={WHAT.answer} />
      <div className="wrap fields">
        {INDUSTRIES_COPY.map((n) => (
          <section key={n.id} aria-labelledby={n.id} className="field-row">
            <div className="field-name" style={{ background: n.color }}>
              <h2 id={n.id} className="d2">{n.name}</h2>
              <p>{n.text}</p>
            </div>
            <div className="grid content-between gap-8">
              <dl className="defs !grid-cols-1">
                {n.items.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
              </dl>
              <div className="row gap-x-6">
                {n.links.map((l) => <Link key={l} href={`/services/${l}`} className="link">{SERVICE_PAGES[l].name}</Link>)}
              </div>
            </div>
          </section>
        ))}
      </div>
      <Cta title="Tell us how your business works" text="We will tell you which step would help first." href="/contact" label="Start a project" second={{ href: "/services", label: "See services" }} />
    </PageShell>
  );
}
