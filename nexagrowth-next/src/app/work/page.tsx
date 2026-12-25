import React from "react";
import Link from "next/link";
import PageShell from "../../components/PageShell";
import PageHeader from "../../components/PageHeader";
import { Answer, Cta, WorkList } from "../../components/Blocks";
import { workItems } from "../../data/workSummaries";
import { pageMeta } from "../../lib/pageMeta";
import { PORTFOLIO_PROJECTS } from "../../lib/portfolioProjects";

const META = {
  title: "Our Work: Software, Websites and Security Labs",
  description: "Software and websites built by NexaGrowth and its founder. Each project has an honest label, and all six have a live demo and public code.",
};
export const metadata = pageMeta({ path: "/work", ...META });

const WHAT = {
  question: "Are these client projects?",
  answer:
    "No. These are projects that NexaGrowth and its founder built to learn, test and show skills. Each one has a clear label, such as our own product, demo bank or practice project. You can open the live versions and read the code on GitHub, and decide for yourself. We do not show invented client results.",
};

export default function WorkPage() {
  return (
    <PageShell path="/work" crumb="Work" {...META} published="2026-12-22" active="work" type="CollectionPage" faqs={[WHAT]}>
      <PageHeader breadcrumb="Work" title="Open it, click it, read the code" description="Six builds with honest labels. No made-up numbers and no borrowed logos." />
      <section className="pb-[clamp(68px,9vw,128px)]">
        <div className="wrap">
          <WorkList as="h2" eager items={workItems(PORTFOLIO_PROJECTS.map((p) => p.slug))} />
          <p className="body !mt-16">
            The founder’s personal site is built in Next.js too:{" "}
            <a className="link text-[var(--fg)]" href="https://www.talhamajid.me" target="_blank" rel="noopener noreferrer">talhamajid.me</a>. For animated films, see{" "}
            <Link className="link text-[var(--fg)]" href="/motion-studio">NexaMotion</Link>.
          </p>
        </div>
      </section>
      <Answer question={WHAT.question} answer={WHAT.answer} />
      <Cta title="Want something like this?" text="Tell us which project is closest to your idea." href="/contact" label="Start a project" second={{ href: "/services", label: "See services" }} />
    </PageShell>
  );
}
