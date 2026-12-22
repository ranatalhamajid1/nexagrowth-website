import React from "react";
import Navigation from "./Navigation";
import Footer from "./Footer";
import PageHeader from "./PageHeader";
import { toId } from "./Blocks";
import type { LegalSection } from "../data/legal";
import { SITE_CONFIG } from "../lib/siteConfig";

export default function LegalPage({ crumb, title, intro, updated, sections }: {
  crumb: string; title: string; intro: string; updated: { iso: string; label: string }; sections: LegalSection[];
}) {
  const { email } = SITE_CONFIG.contact;
  return (
    <>
      <Navigation activeRoute="other" />
      <main id="main-content">
        <PageHeader breadcrumb={crumb} title={title} description={intro}>
          <p className="byline">Last updated <time dateTime={updated.iso}>{updated.label}</time>.</p>
        </PageHeader>
        <div className="wrap reading pb-[clamp(68px,9vw,128px)]">
          <nav aria-label="On this page" className="toc-nav">
            <h2 id="on-this-page" className="text-[1rem] font-semibold">On this page</h2>
            <ol>{sections.map((s) => <li key={s.title}><a href={`#${toId(s.title)}`}>{s.title}</a></li>)}</ol>
          </nav>
          <div className="prose-ng">
            {sections.map((s) => (
              <section key={s.title}>
                <h2 id={toId(s.title)}>{s.title}</h2>
                <p>{s.content}</p>
              </section>
            ))}
            <section>
              <h2 id="contact-us">Questions</h2>
              <p>Write to <a href={email.href}>{email.label}</a> and we will answer.</p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
