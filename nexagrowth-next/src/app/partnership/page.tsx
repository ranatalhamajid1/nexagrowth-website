import React from "react";
import PageShell from "../../components/PageShell";
import PageHeader from "../../components/PageHeader";
import { Cta, Head } from "../../components/Blocks";
import { SITE_CONFIG } from "../../lib/siteConfig";
import { pageMeta } from "../../lib/pageMeta";

const META = {
  title: "Partner With Us: White-Label Web and Video Work",
  description: "Partner with NexaGrowth. White-label websites, Shopify stores and video for agencies, plus steady project work for skilled freelancers.",
};
export const metadata = pageMeta({ path: "/partnership", ...META });

const TYPES = [
  { title: "Agencies", text: "You keep the client. We build the website, store or video under your name.", color: "var(--s1)" },
  { title: "Software companies", text: "You make a tool or host websites. We connect it to our projects or plan content together.", color: "var(--s3)" },
  { title: "Freelancers", text: "You code, design, edit or write. We bring you into projects that fit your skill.", color: "var(--s2)" },
];
const GET = [
  { title: "Shared income", text: "A share of the revenue on projects you bring." },
  { title: "Delivery under your brand", text: "Your client sees your name, not ours." },
  { title: "Regular projects", text: "Partners hear about new client work first." },
  { title: "One contact", text: "A person who knows your deals and answers your messages." },
  { title: "Shared case studies", text: "We can publish finished work together, when the client agrees." },
];

export default function PartnershipPage() {
  return (
    <PageShell path="/partnership" crumb="Partnerships" {...META} published="2026-06-03">
      <PageHeader breadcrumb="Partnerships" title="You bring the client, we bring the build" description="We work behind agencies, beside software companies and with skilled freelancers." />
      <section className="pb-[clamp(68px,9vw,128px)]">
        <div className="wrap tiles">
          {TYPES.map((t) => (
            <article key={t.title} className="tile third" style={{ "--c": t.color } as React.CSSProperties}>
              <div><h2 id={t.title.toLowerCase().replace(/ /g, "-")} className="d3">{t.title}</h2><p>{t.text}</p></div>
            </article>
          ))}
        </div>
      </section>
      <section className="answer sec">
        <div className="wrap !grid-cols-1">
          <Head title="What partners get" />
          <dl className="defs !grid-cols-1">{GET.map((g) => <div key={g.title}><dt>{g.title}</dt><dd>{g.text}</dd></div>)}</dl>
        </div>
      </section>
      <Cta title="Tell us how you work" text="A short email is enough to start." href={`${SITE_CONFIG.contact.email.href}?subject=${encodeURIComponent("Partnership")}`} label="Email us" second={{ href: "/referral", label: "Refer a client" }} />
    </PageShell>
  );
}
