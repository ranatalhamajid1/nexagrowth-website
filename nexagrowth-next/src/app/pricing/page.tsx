import React from "react";
import PageShell from "../../components/PageShell";
import PageHeader from "../../components/PageHeader";
import Link from "next/link";
import { Cta, DataTable, Head, Questions } from "../../components/Blocks";
import { PRICE_ADDONS, PRICE_FAQS, PRICE_PLANS } from "../../data/siteCopy";
import { pageMeta } from "../../lib/pageMeta";

const META = {
  title: "Website and SEO Prices in Pakistan",
  description: "NexaGrowth prices for websites, SEO, stores and AI automation. Plans from PKR 45,000, with no long contract and full ownership.",
};
export const metadata = pageMeta({ path: "/pricing", ...META });

export default function PricingPage() {
  return (
    <PageShell path="/pricing" crumb="Pricing" {...META} published="2026-06-03" active="pricing" faqs={PRICE_FAQS}>
      <PageHeader breadcrumb="Pricing" title="Clear prices before any work starts"
        description="Four plans, no long contract. Pick the one that fits today and change it when your business changes." />

      <section className="pb-[clamp(68px,9vw,128px)]">
        <div className="wrap plans">
          {PRICE_PLANS.map((p) => (
            <article key={p.name} className="plan">
              <div className="plan-top" style={{ background: p.color }}>
                <h2 id={p.name.toLowerCase()}>{p.name}</h2>
                <p className="d2">{p.price}</p>
                <p>{p.period}</p>
              </div>
              <div className="plan-body">
                <p className="lead !text-[var(--fg)]">{p.text}</p>
                <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
                <Link href="/contact" className="link">Ask about {p.name}</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="answer sec">
        <div className="wrap !grid-cols-1">
          <Head title="Need only one thing?" text="Order a single job without a plan." />
          <DataTable caption="Single jobs and their prices" head={["Job", "Price"]} rows={PRICE_ADDONS} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Head title="Questions about prices" />
          <Questions items={PRICE_FAQS} />
        </div>
      </section>

      <Cta title="Need a price for something else?" text="Send the list of features. We reply with a scope, stages and a fixed price for the first one." href="/contact" label="Get a quote" second={{ href: "/services", label: "See services" }} />
    </PageShell>
  );
}
