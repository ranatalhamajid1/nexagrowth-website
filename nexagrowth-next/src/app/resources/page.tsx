import React from "react";
import Link from "next/link";
import PageShell from "../../components/PageShell";
import PageHeader from "../../components/PageHeader";
import { Cta } from "../../components/Blocks";
import { TOOL_LINKS } from "../../data/homeContent";
import { pageMeta } from "../../lib/pageMeta";

const META = {
  title: "Free Marketing and Web Guides",
  description: "Free guides and browser tools on SEO, Google Business Profile, ads, online stores and websites. No sign-up and no download needed.",
};
export const metadata = pageMeta({ path: "/resources", ...META });

const SHELVES = [
  { id: "get-found", title: "Get found on Google", items: [
    ["/blog/beginner-seo-guide", "SEO for beginners", "How search works and what to fix first."],
    ["/blog/local-seo-pakistani-businesses", "Local SEO, step by step", "Show up when people search near you."],
    ["/blog/google-my-business-pakistan", "Set up your Google Business Profile", "Get your business on the map."],
    ["/blog/technical-seo-fundamentals", "Technical SEO basics", "Help search engines read your site."],
  ] },
  { id: "run-ads", title: "Run better ads", items: [
    ["/blog/how-to-start-facebook-ads-pakistan", "Start with Facebook ads", "From an empty account to your first campaign."],
    ["/blog/google-ads-vs-facebook-ads-pakistan", "Google Ads or Facebook Ads", "Choose the right place for your budget."],
    ["/blog/digital-marketing-cost-pakistan", "What digital marketing costs", "Plan a budget that makes sense."],
  ] },
  { id: "build", title: "Build your site or store", items: [
    ["/blog/nextjs-vs-traditional-website-development", "Next.js or a traditional website", "What changes for speed and ownership."],
    ["/blog/html-vs-wordpress", "HTML or WordPress", "Which one fits your website."],
    ["/blog/ecommerce-marketing-pakistan", "Grow an online store", "Bring shoppers in and help them buy."],
  ] },
];

export default function ResourcesPage() {
  return (
    <PageShell path="/resources" crumb="Resources" {...META} published="2026-06-03" type="CollectionPage">
      <PageHeader breadcrumb="Resources" title="Learn it, then do it yourself" description="Our best guides in one place, sorted by the job you want to do. Everything is free to read." />
      <section className="pb-[clamp(68px,9vw,128px)]">
        <div className="wrap pairs">
          {[...SHELVES, { id: "tools", title: "Use a free tool", items: TOOL_LINKS.map((t) => [t.href, t.title, t.text]) }].map((s) => (
            <div key={s.id}>
              <h2 id={s.id} className="d3 mb-4">{s.title}</h2>
              <ul className="plain">{s.items.map(([href, t, d]) => <li key={href}><Link href={href}><strong>{t}</strong><span>{d}</span></Link></li>)}</ul>
            </div>
          ))}
        </div>
      </section>
      <Cta title="Rather have us do it?" text="Send your link and your goal." href="/contact" label="Start a project" second={{ href: "/blog", label: "All articles" }} />
    </PageShell>
  );
}
