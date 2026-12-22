import React from "react";
import Image from "next/image";
import Link from "next/link";
import PageShell from "../../components/PageShell";
import PageHeader from "../../components/PageHeader";
import { Answer, Cta, Head, Questions, toId } from "../../components/Blocks";
import { DEFINITION } from "../../data/homeContent";
import { ABOUT_FAQS, TEAM, VALUES } from "../../data/siteCopy";
import { SITE_CONFIG } from "../../lib/siteConfig";
import { pageMeta } from "../../lib/pageMeta";

const META = {
  title: "About NexaGrowth: Founder, Team and How We Work",
  description: "Meet Rana Muhammad Talha Majid and the NexaGrowth team. We build websites, software and AI workflows, and we make them easy to find.",
};
export const metadata = pageMeta({ path: "/about", ...META });

export default function AboutPage() {
  const { founder } = SITE_CONFIG;
  return (
    <PageShell path="/about" crumb="About" {...META} published="2026-06-02" active="about" type="AboutPage" faqs={ABOUT_FAQS}>
      <PageHeader breadcrumb="About" title="One team for the build and the search"
        description="Many sites look good and stay hidden. Others get visits but load slowly. We started NexaGrowth to fix both in the same place." />

      <section className="pb-[clamp(68px,9vw,128px)]">
        <div className="wrap founder about">
            <div className="who">
              <Image unoptimized src="/assets/founder-small.avif" alt={`${founder.name}, founder of NexaGrowth`} width={240} height={240} preload />
              <div className="grid gap-1">
                <h2 id="founder" className="d3">{founder.name}</h2>
                <p className="body">Founder and lead developer</p>
              </div>
            </div>
            <blockquote>
              “I saw businesses pay twice: once for a slow site, then again for ads to fix it. We build the site, the search and the automation as one job.”
            </blockquote>
            <p className="body">Talha is the founder and lead developer: software in Next.js and TypeScript, AI workflows and technical SEO.</p>
            <div className="row gap-x-6">
              <a href={founder.linkedin} target="_blank" rel="noopener noreferrer me" className="link">LinkedIn</a>
              <a href={founder.website} target="_blank" rel="noopener noreferrer me" className="link">Personal website</a>
            </div>
        </div>
      </section>

      <Answer question="What is NexaGrowth?" answer={DEFINITION} />

      <section className="sec">
        <div className="wrap">
          <Head title="How we work" />
          <dl className="defs !grid-cols-1">
            {VALUES.map((v) => <div key={v.title}><dt>{v.title}</dt><dd>{v.text}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="answer sec">
        <div className="wrap !grid-cols-1">
          <Head title="The people on your project" />
          <ul className="team">
            {TEAM.map((m) => (
              <li key={m.name} style={{ "--c": m.color } as React.CSSProperties}>
                <h3 id={toId(m.name)} className="d3">{m.name}</h3>
                <div><p>{m.role}</p><p>{m.skills}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Head title="Quick facts" />
          <Questions items={ABOUT_FAQS} />
          <p className="mt-12"><Link href="/work" className="link">See what we have built</Link></p>
        </div>
      </section>

      <Cta title="Want to work with us?" text="Tell us what you are building. The first call is free." href="/contact" label="Start a project" second={{ href: "/careers", label: "Open roles" }} />
    </PageShell>
  );
}
