import React from "react";
import type { Metadata } from "next";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import PageHeader from "../../components/PageHeader";
import ContactSection from "../../components/ContactSection";
import { JsonLd, buildBreadcrumbSchema } from "../../components/seo/JsonLd";
import { SITE_CONFIG } from "../../lib/siteConfig";

export const metadata: Metadata = {
  title: "Contact — Start an AI, Web, or Digital Growth Project",
  description:
    "Contact NexaGrowth to discuss AI automation, custom AI agents, Next.js web development, software, Shopify storefronts, or technical SEO. Supporting USA, UK, Canada, and Pakistan.",
  alternates: {
    canonical: `${SITE_CONFIG.brand.domain}/contact`,
  },
  openGraph: {
    title: "Contact NexaGrowth — Start an AI, Web, SEO or Motion Project",
    description:
      "Start a conversation via our structured project brief, email, WhatsApp, or official social channels.",
    url: `${SITE_CONFIG.brand.domain}/contact`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Contact NexaGrowth" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact NexaGrowth — Start an AI, Web, SEO or Motion Project",
    description:
      "Start a conversation via our structured project brief, email, WhatsApp, or official social channels.",
    images: ["/opengraph-image"],
  },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const sp = await searchParams;
  const defaultService = typeof sp.service === "string" ? sp.service : "";

  return (
    <div className="min-h-screen flex flex-col bg-[var(--st-ground)] text-[var(--st-ink)]">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <Navigation activeRoute="contact" />

      <main id="main-content" className="flex-1 w-full">
        <PageHeader
          breadcrumb="Contact"
          title="Let's Discuss Your Next Digital Initiative."
          description="Share your workflow bottlenecks, website goals, or software requirements. We work directly with founders and teams across the USA, UK, Canada, and Pakistan."
        />
        <ContactSection headingLevel="h2" id="contact-form" defaultService={defaultService} />
      </main>

      <Footer />
    </div>
  );
}
