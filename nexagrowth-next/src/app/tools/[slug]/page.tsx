import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navigation from "../../../components/Navigation";
import Footer from "../../../components/Footer";
import { Breadcrumbs } from "../../../components/PageHeader";
import { Cta, Head, Questions, Steps } from "../../../components/Blocks";
import ToolIframe from "../../../components/ToolIframe";
import { buildBreadcrumbSchema, buildFaqSchema, JsonLd } from "../../../components/seo/JsonLd";
import { getTool, TOOLS, TOOL_FAQS, TOOL_GROUPS } from "../../../data/toolCatalog";
import { SITE_CONFIG } from "../../../lib/siteConfig";
import { pageMeta } from "../../../lib/pageMeta";
import { clip } from "../../../lib/blogPosts";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

const CATEGORY: Record<string, string> = {
  dev: "DeveloperApplication", image: "MultimediaApplication", safety: "SecurityApplication", seo: "BusinessApplication",
};
const describe = (text: string) => clip(text.length < 105 ? `${text} Free, with no sign-up, and it runs in your browser.` : text);

export function generateStaticParams() {
  return TOOLS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tool = getTool((await params).slug);
  if (!tool) return { title: "Tool not found" };
  return pageMeta({ path: `/tools/${tool.slug}`, title: `${tool.name}: Free Online Tool`, description: describe(tool.text) });
}

export default async function ToolPage({ params }: Props) {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) notFound();
  const group = TOOL_GROUPS.find((g) => g.id === tool.group)!;
  const others = TOOLS.filter((t) => t.group === tool.group && t.slug !== slug);
  const faqs = TOOL_FAQS[slug];
  const url = `${SITE_CONFIG.brand.domain}/tools/${slug}`;

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{ name: "Home", path: "/" }, { name: "Free tools", path: "/tools" }, { name: tool.name, path: `/tools/${slug}` }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "@id": `${url}#app`,
          name: tool.name,
          url,
          description: tool.text,
          applicationCategory: CATEGORY[tool.group] ?? "UtilitiesApplication",
          operatingSystem: "Any",
          browserRequirements: "Requires JavaScript",
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          publisher: { "@id": `${SITE_CONFIG.brand.domain}/#organization` },
        }}
      />
      {faqs && <JsonLd data={buildFaqSchema(faqs)} />}
      <Navigation activeRoute="tools" />
      <main id="main-content">
        <div className="wrap tool-top">
          <Breadcrumbs trail={[{ label: "Home", href: "/" }, { label: "Free tools", href: "/tools" }]} current={tool.name} />
          <h1 className="d2">{tool.name}</h1>
          <p className="lead speak">{tool.text}</p>
          <ToolIframe slug={slug} title={tool.name} />
        </div>
        <section className="answer sec">
          <div className="wrap !grid-cols-1">
            <Head title={`How to use the ${/^[A-Z]{2}/.test(tool.name) ? tool.name : tool.name.toLowerCase()}`} />
            <Steps items={tool.steps.map((s) => ({ title: s, text: "" }))} />
          </div>
        </section>
        {faqs && <section className="sec"><div className="wrap"><Questions items={faqs} /></div></section>}
        <section className={faqs ? "pb-[clamp(68px,9vw,128px)]" : "sec"}>
          <div className="wrap">
            <h2 id="more-tools" className="d3 mb-6">More in {group.title}</h2>
            <ul className="plain">{others.map((t) => <li key={t.slug}><Link href={`/tools/${t.slug}`}><strong>{t.name}</strong><span>{t.text}</span></Link></li>)}</ul>
            <p className="mt-8"><Link href="/tools" className="link">See all 50 tools</Link></p>
          </div>
        </section>
        <Cta title="Want a tool like this on your site?" text="We build calculators, forms and small web apps." href="/services/software-development" label="Custom software" />
      </main>
      <Footer />
    </>
  );
}
