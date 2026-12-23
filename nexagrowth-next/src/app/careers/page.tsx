import React from "react";
import PageShell from "../../components/PageShell";
import PageHeader from "../../components/PageHeader";
import { Cta, Head, Steps, toId } from "../../components/Blocks";
import { SITE_CONFIG } from "../../lib/siteConfig";
import { pageMeta } from "../../lib/pageMeta";

const META = {
  title: "Careers: Remote Jobs in Web, Video and Social",
  description: "Remote roles at NexaGrowth for React developers, Shopify developers, video editors and social media managers. Apply by email with your work.",
};
export const metadata = pageMeta({ path: "/careers", ...META });

const ROLES = [
  { title: "React and Next.js developer", type: "Full time or contract, remote", text: "Build fast web apps in React, Next.js and TypeScript. Show us work you are proud of." },
  { title: "Shopify developer", type: "Contract, remote", text: "Set up, change and look after Shopify stores with custom theme sections." },
  { title: "Video editor for Reels and TikTok", type: "Freelance, remote", text: "Cut short videos with strong openings. You know Premiere Pro, After Effects or CapCut well." },
  { title: "Social media manager", type: "Full time, remote", text: "Plan content and talk to the community for our clients. You have at least two years of experience." },
];

const APPLY = [
  { title: "Pick a role", text: "Not on the list? Write to us anyway." },
  { title: "Send three links", text: "Choose your best work and tell us what you did in each one." },
  { title: "Talk with Talha", text: "A short call about how you work and what you want to learn." },
];

export default function CareersPage() {
  const mail = (subject: string) => `${SITE_CONFIG.contact.email.href}?subject=${encodeURIComponent(subject)}`;
  return (
    <PageShell path="/careers" crumb="Careers" {...META} published="2026-06-03">
      <PageHeader breadcrumb="Careers" title="Good work, from wherever you are" description="NexaGrowth is a small remote studio that builds websites, software and films. We care about your work more than your degree." />
      <section className="pb-[clamp(68px,9vw,128px)]">
        <div className="wrap">
          <Head title="Open roles" />
          <dl className="defs !grid-cols-1">
            {ROLES.map((r) => (
              <div key={r.title}>
                <dt id={toId(r.title)}>{r.title}<span className="block text-[1rem] font-normal tracking-normal text-[var(--muted)] mt-2">{r.type}</span></dt>
                <dd className="grid gap-3">{r.text}<a href={mail(`Application: ${r.title}`)} className="link justify-self-start text-[var(--fg)]">Apply by email</a></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="answer sec"><div className="wrap !grid-cols-1"><Head title="How to apply" /><Steps items={APPLY} /></div></section>
      <Cta title="No role that fits?" text="Send your portfolio and tell us what you would like to do here." href={mail("General application")} label="Send your work" />
    </PageShell>
  );
}
