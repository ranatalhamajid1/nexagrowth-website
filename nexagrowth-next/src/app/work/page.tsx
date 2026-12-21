import React from "react";
import type { Metadata } from "next";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import PageHeader from "../../components/PageHeader";
import WorkGallery from "../../components/work/WorkGallery";
import CtaBanner from "../../components/CtaBanner";
import { JsonLd, buildBreadcrumbSchema } from "../../components/seo/JsonLd";
import { SITE_CONFIG } from "../../lib/siteConfig";

export const metadata: Metadata = {
  title: "Work & Portfolio — Verified Software, AI & Web Builds",
  description:
    "Explore verified web platforms, full-stack software applications, security labs, and concept builds engineered by NexaGrowth and its founder.",
  alternates: {
    canonical: `${SITE_CONFIG.brand.domain}/work`,
  },
  openGraph: {
    title: "Work & Portfolio — Verified Software, AI & Web Builds | NexaGrowth",
    description:
      "Real full-stack builds, concept websites, and technical architecture breakdowns—clearly labelled with verified stacks and repositories.",
    url: `${SITE_CONFIG.brand.domain}/work`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "NexaGrowth — Web Engineering, AI Automation & Technical SEO" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Work & Portfolio — Verified Software, AI & Web Builds | NexaGrowth",
    description:
      "Real full-stack builds, concept websites, and technical architecture breakdowns—clearly labelled with verified stacks and repositories.",
    images: ["/opengraph-image"],
  },
};

export default function WorkPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--st-ground)] text-[var(--st-ink)]">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
        ])}
      />
      <Navigation activeRoute="work" />

      <main id="main-content" className="flex-1 w-full">
        <PageHeader
          breadcrumb="Work"
          title="Verified Engineering Builds & Technical Architecture."
          description="Inspect real full-stack applications, concept sites, educational security labs, and live deployments—with honest project labels and verified repositories."
        />

        <WorkGallery />
        <CtaBanner ctaHref="/contact" />
      </main>

      <Footer />
    </div>
  );
}
