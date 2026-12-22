import React from "react";
import Link from "next/link";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import PageHeader from "../../components/PageHeader";
import Image from "next/image";
import { SCENES } from "../../components/scenes";
import { Answer, Cta, DataTable, Head } from "../../components/Blocks";
import { JsonLd, buildBreadcrumbSchema, buildFaqSchema, buildWebPageSchema } from "../../components/seo/JsonLd";
import { SERVICE_ORDER, SERVICE_PAGES } from "../../data/servicePages";
import { NEEDS, SITE_UPDATED } from "../../data/homeContent";
import { SITE_CONFIG } from "../../lib/siteConfig";
import { SERVICES_META } from "./meta";

const WHAT = {
  question: "Which services does NexaGrowth offer?",
  answer:
    "NexaGrowth offers seven services: web development, custom software, AI automation, AI agents, SEO, online stores, and video. Our NexaMotion studio also makes animated launch films. You can order one service or join several into one plan. The same team handles the work, so your site, search and automation fit together.",
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={buildWebPageSchema({ path: "/services", name: SERVICES_META.title, description: SERVICES_META.description, datePublished: "2026-06-02", dateModified: SITE_UPDATED.iso, type: "CollectionPage" })} />
      <JsonLd data={buildBreadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
      <JsonLd data={buildFaqSchema([WHAT], { description: "NexaGrowth services", dateCreated: SITE_UPDATED.iso })} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "NexaGrowth services",
          itemListElement: SERVICE_ORDER.map((slug, i) => ({
            "@type": "ListItem", position: i + 1, name: SERVICE_PAGES[slug].name, url: `${SITE_CONFIG.brand.domain}/services/${slug}`,
          })),
        }}
      />
      <Navigation activeRoute="services" />
      <main id="main-content">
        <PageHeader breadcrumb="Services" title="Pick the job, we bring the team"
          description="Websites, software, AI, search, stores and video. Start with the one that hurts most and add the rest when you need them." />

        <section className="pb-[clamp(68px,9vw,128px)]">
          <div className="wrap tiles">
            {SERVICE_ORDER.map((slug, i) => {
              const s = SERVICE_PAGES[slug];
              return (
                <Link key={slug} href={`/services/${slug}`} className={`tile pic dim${i > 3 ? " third" : ""}`}>
                  <div>
                    <h2 id={slug} className="d3">{s.name}</h2>
                    <p>{s.intro}</p>
                  </div>
                  <div className="scene-film"><Image unoptimized src={`/scenes/${s.scene}.avif`} alt={SCENES[s.scene].alt} width={1000} height={800} loading={i < 2 ? "eager" : "lazy"} /></div>
                </Link>
              );
            })}
          </div>
        </section>

        <Answer question={WHAT.question} answer={WHAT.answer} />

        <section className="sec">
          <div className="wrap">
            <Head title="Which service do you need?" />
            <DataTable caption="Match your goal to the right service." head={["Your goal", "Service", "What you get"]}
              rows={NEEDS.map((n) => [n.need, <Link key={n.href} className="link" href={n.href}>{n.service}</Link>, n.get])} />
          </div>
        </section>

        <Cta title="Not sure where to start?" text="Send your website and your biggest problem. We will tell you which step makes sense first."
          href="/contact" label="Ask us" second={{ href: "/work", label: "See our work" }} />
      </main>
      <Footer />
    </>
  );
}
