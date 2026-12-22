import React from "react";
import PageShell from "../../components/PageShell";
import PageHeader from "../../components/PageHeader";
import ToolList from "../../components/ToolList";
import { Cta, Questions } from "../../components/Blocks";
import { JsonLd } from "../../components/seo/JsonLd";
import { TOOLS } from "../../data/toolCatalog";
import { SITE_CONFIG } from "../../lib/siteConfig";
import { TOOLS_META } from "./meta";

const FAQS = [
  {
    question: "Are these online tools really free?",
    answer:
      "Yes. All 50 tools are free, with no account, no trial and no watermark. The site shows some ads, and that helps to pay for hosting. You can use the results for personal or business work. If a tool saves you time, share the link with a friend who does the same job.",
  },
  {
    question: "Are my files uploaded to a server?",
    answer:
      "No. The tools do their work inside your browser, so your PDFs, images and text stay on your own device. Some PDF tools load a small code library the first time you open them. After that, the work still happens on your computer or phone and nothing is stored by NexaGrowth.",
  },
];

export default function ToolsHubPage() {
  return (
    <PageShell path="/tools" crumb="Free tools" {...TOOLS_META} published="2026-06-02" active="tools" type="CollectionPage" faqs={FAQS}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Free online tools by NexaGrowth",
          numberOfItems: TOOLS.length,
          itemListElement: TOOLS.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, url: `${SITE_CONFIG.brand.domain}/tools/${t.slug}` })),
        }}
      />
      <PageHeader breadcrumb="Free tools" title="50 small tools that just work" description="Free to use, with no sign-up. Your files stay on your own device." />
      <section className="pb-[clamp(68px,9vw,128px)]"><div className="wrap"><ToolList /></div></section>
      <section className="answer sec"><div className="wrap !grid-cols-1"><Questions items={FAQS} /></div></section>
      <Cta title="Need a tool for your own site?" text="We build calculators, forms and small web apps around your business." href="/services/software-development" label="Custom software" second={{ href: "/contact", label: "Ask for a quote" }} />
    </PageShell>
  );
}
