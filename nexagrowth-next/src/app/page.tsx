import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import HeroFilm from "../components/HeroFilm";
import SceneFilm from "../components/SceneFilm";
import LoopVideo from "../components/LoopVideo";
import ContactForm from "../components/ContactForm";
import { hqConfigured } from "../lib/hqIntake";
import { DataTable, Steps, WorkList } from "../components/Blocks";
import { JsonLd, buildFaqSchema, buildWebPageSchema } from "../components/seo/JsonLd";
import { SITE_CONFIG } from "../lib/siteConfig";
import { workItems } from "../data/workSummaries";
import {
  DEFINITION, HOME_ANSWERS, HOME_FAQS, HOME_SERVICES, JOURNAL, NEEDS, PLANS, SITE_PUBLISHED, SITE_UPDATED, START_STEPS, TOOL_LINKS,
} from "../data/homeContent";

const TITLE = "NexaGrowth | Web Development, AI Automation & SEO Agency";
const DESCRIPTION =
  "NexaGrowth is a web development, AI automation and SEO agency. We build fast websites, AI workflows, online stores and launch films for teams worldwide.";
const URL = `${SITE_CONFIG.brand.domain}/`;
const OG = { url: "/opengraph-image", width: 1200, height: 630, alt: "NexaGrowth: websites, AI automation, SEO and launch films" };

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  authors: [{ name: SITE_CONFIG.founder.name, url: `${SITE_CONFIG.brand.domain}/about` }],
  alternates: { canonical: URL, languages: { en: URL, "x-default": URL } },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, siteName: "NexaGrowth", type: "website", locale: "en_US", images: [OG] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/opengraph-image"] },
};

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={buildWebPageSchema({
          path: "/", name: TITLE, description: DESCRIPTION, datePublished: SITE_PUBLISHED, dateModified: SITE_UPDATED.iso,
        })}
      />
      <JsonLd data={buildFaqSchema(HOME_FAQS, { description: "Common questions about working with NexaGrowth", dateCreated: SITE_UPDATED.iso })} />
      <Navigation activeRoute="home" />

      <main id="main-content">
        <section className="hero">
          <div className="wrap">
            <div className="hero-copy">
              <h1 id="top" className="d1">
                {["Fast websites, AI", "automation, SEO", "and launch films", "from one studio"].map((line, i) => (
                  <React.Fragment key={line}>
                    <span className="ln" style={{ "--l": i } as React.CSSProperties}><span>{line}</span></span>{" "}
                  </React.Fragment>
                ))}
              </h1>
              <p className="lead">
                Four jobs, one studio, the same building blocks. We plan it, build it and hand you the keys.
              </p>
              <div className="row">
                <Link href="/contact" className="btn">Start a project</Link>
                <Link href="/work" className="btn line">See our work</Link>
              </div>
            </div>
            <HeroFilm />
          </div>
        </section>

        <section className="answer sec">
          <div className="wrap">
            <h2 id="what-is-nexagrowth" className="d3">What is NexaGrowth?</h2>
            <div className="grid gap-7">
              <p className="big speak">{DEFINITION}</p>
              <p className="byline">
                Written by <Link className="link" href="/about" rel="author">{SITE_CONFIG.founder.name}</Link>, founder. Updated{" "}
                <time dateTime={SITE_UPDATED.iso}>{SITE_UPDATED.label}</time>.
              </p>
            </div>
          </div>
        </section>

        <section className="shelf sec">
          <div className="wrap">
            <div className="head">
              <h2 id="services" className="d2">What we build for you</h2>
              <p className="lead speak">{HOME_ANSWERS.services}</p>
            </div>
            <div className="stack">
              {HOME_SERVICES.map((s, i) => (
                <article key={s.href} className="panel" style={{ "--i": i } as React.CSSProperties}>
                  <div className="copy">
                    <h3 id={`build-${s.scene}`} className="d2">{s.title}</h3>
                    <p>{s.text}</p>
                    <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
                    <Link href={s.href} className="btn">{s.cta}</Link>
                  </div>
                  <SceneFilm scene={s.scene} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="night sec">
          <div className="wrap">
            <div className="head">
              <h2 id="nexamotion" className="d2">NexaMotion makes launch films for software</h2>
              <p className="lead">
                NexaMotion is our motion studio. It turns a complex product into a short film people can follow with the sound off.
              </p>
            </div>
            <div className="screen-grow">
              <LoopVideo src="/motion-studio/videos/showreel-loop.mp4" poster="/motion-studio/posters/flowtask.avif"
                label="Showreel with clips from the FLOWTASK and PulseSync concept films" />
            </div>
            <div className="row mt-10">
              <Link href="/motion-studio" className="btn">Enter NexaMotion</Link>
            </div>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <div className="head">
              <h2 id="work" className="d2">Work you can open and check</h2>
              <p className="lead">
                These are our own builds, not client projects. Read the code, try the live ones and judge for yourself.
              </p>
            </div>
            <WorkList items={workItems(["spotter-ai-route-planner", "secure-banking-lab", "spectraops"])} />
          </div>
        </section>

        <section className="answer sec">
          <div className="wrap !grid-cols-1">
            <div className="head">
              <h2 id="how-to-start" className="d2">How to start a project with NexaGrowth</h2>
              <p className="lead speak">{HOME_ANSWERS.start}</p>
            </div>
            <Steps items={START_STEPS} />
          </div>
        </section>

        <section className="sec">
          <div className="wrap grid gap-[clamp(64px,8vw,120px)]">
            <div>
              <div className="head"><h2 id="which-service" className="d2">Which service do you need?</h2><p className="lead speak">{HOME_ANSWERS.which}</p></div>
              <DataTable caption="Match your goal to the right service." head={["Your goal", "Service", "What you get"]}
                rows={NEEDS.map((n) => [n.need, <Link key={n.href} className="link" href={n.href}>{n.service}</Link>, n.get])} />
            </div>
            <div>
              <div className="head"><h2 id="prices" className="d2">What does it cost?</h2><p className="lead speak">{HOME_ANSWERS.cost}</p></div>
              <DataTable caption="Plans in Pakistani rupees. We quote in US dollars for clients abroad." head={["Plan", "Price", "Best for", "What you get"]}
                rows={PLANS.map((p) => [p.name, p.price, p.best, p.get])} />
              <p className="mt-8"><Link href="/pricing" className="link">Compare plans in full</Link></p>
            </div>
          </div>
        </section>

        <section className="answer sec">
          <div className="wrap founder !grid !grid-cols-1">
              <h2 id="founder" className="sr-only">A note from the founder</h2>
              <blockquote>
                “I saw businesses pay twice: once for a slow site, then again for ads to fix it. We build the site, the search and the automation as one job.”
              </blockquote>
              <div className="who">
                <Image unoptimized src="/assets/founder-small.avif" alt="Rana Muhammad Talha Majid, founder of NexaGrowth" width={240} height={240} loading="lazy" />
                <p className="body">
                  <strong className="text-[var(--fg)]">{SITE_CONFIG.founder.name}</strong>
                  <br />
                  Founder and lead developer
                </p>
              </div>
              <div className="row gap-x-6">
                <Link href="/about" className="link">About the founder</Link>
                <a href={SITE_CONFIG.founder.linkedin} target="_blank" rel="noopener noreferrer me" className="link">LinkedIn</a>
              </div>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <div className="head"><h2 id="faq" className="d2">Questions people ask us</h2></div>
            <div className="qa">
              {HOME_FAQS.map((f, i) => (
                <div key={f.question}>
                  <h3 id={`q${i + 1}`}>{f.question}</h3>
                  <p className="speak">{f.answer}</p>
                </div>
              ))}
            </div>
            <p className="mt-12"><Link href="/faq" className="link">Read all questions</Link></p>
          </div>
        </section>

        <section className="pb-[clamp(72px,10vw,144px)]">
          <div className="wrap pairs">
            <div>
              <h2 id="journal" className="d3 mb-4">From the journal</h2>
              <ul className="plain">
                {JOURNAL.map((j) => <li key={j.href}><Link href={j.href}><strong>{j.title}</strong><span>{j.text}</span></Link></li>)}
              </ul>
              <p className="mt-6"><Link href="/blog" className="link">All articles</Link></p>
            </div>
            <div>
              <h2 id="tools" className="d3 mb-4">Free tools, no sign-up</h2>
              <ul className="plain">
                {TOOL_LINKS.map((t) => <li key={t.href}><Link href={t.href}><strong>{t.title}</strong><span>{t.text}</span></Link></li>)}
              </ul>
              <p className="mt-6"><Link href="/tools" className="link">All 50 tools</Link></p>
            </div>
          </div>
        </section>

        <ContactForm stored={hqConfigured()} />
      </main>

      <Footer />
    </>
  );
}
