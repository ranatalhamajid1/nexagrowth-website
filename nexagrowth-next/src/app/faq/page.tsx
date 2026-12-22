import React from "react";
import PageShell from "../../components/PageShell";
import PageHeader from "../../components/PageHeader";
import { Byline, Cta, Head, Questions, toId } from "../../components/Blocks";
import { FAQ_GROUPS } from "../../data/siteCopy";
import { SITE_CONFIG } from "../../lib/siteConfig";
import { pageMeta } from "../../lib/pageMeta";

const META = {
  title: "Questions About Our Services, Prices and SEO",
  description: "Short, clear answers about NexaGrowth: services, prices, contracts, payment methods, SEO, paid ads and how long the work takes.",
};
export const metadata = pageMeta({ path: "/faq", ...META });

export default function FaqPage() {
  return (
    <PageShell path="/faq" crumb="Questions" {...META} published="2026-06-02" type="WebPage" faqs={FAQ_GROUPS.flatMap((g) => g.items)}>
      <PageHeader breadcrumb="Questions" title="Answers before you ask" description="Fifteen questions people send us most, answered in a few lines each.">
        <nav aria-label="Topics" className="row">
          {FAQ_GROUPS.map((g) => <a key={g.title} href={`#${toId(g.title)}`} className="btn line sm">{g.title}</a>)}
        </nav>
        <Byline />
      </PageHeader>
      {FAQ_GROUPS.map((g, i) => (
        <section key={g.title} className={i % 2 ? "sec" : "sec answer"}>
          <div className="wrap !grid-cols-1">
            <Head title={g.title} />
            <Questions items={g.items} />
          </div>
        </section>
      ))}
      <Cta title="Still not sure?" text="Send your question on WhatsApp. Talha reads and answers the messages." href={SITE_CONFIG.contact.whatsapp.href} label="Ask on WhatsApp" second={{ href: "/contact", label: "Use the form" }} />
    </PageShell>
  );
}
