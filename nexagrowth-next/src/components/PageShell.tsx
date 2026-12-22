import React from "react";
import Navigation from "./Navigation";
import Footer from "./Footer";
import { JsonLd, buildBreadcrumbSchema, buildFaqSchema, buildWebPageSchema } from "./seo/JsonLd";
import { SITE_UPDATED } from "../data/homeContent";

interface PageShellProps {
  path: string;
  crumb: string;
  title: string;
  description: string;
  published: string;
  active?: React.ComponentProps<typeof Navigation>["activeRoute"];
  type?: string;
  faqs?: Array<{ question: string; answer: string }>;
  children: React.ReactNode;
}

/** Navigation, footer and the page-level structured data every company route shares. */
export default function PageShell({ path, crumb, title, description, published, active = "other", type, faqs, children }: PageShellProps) {
  return (
    <>
      <JsonLd data={buildWebPageSchema({ path, name: title, description, datePublished: published, dateModified: SITE_UPDATED.iso, type })} />
      <JsonLd data={buildBreadcrumbSchema([{ name: "Home", path: "/" }, { name: crumb, path }])} />
      {faqs && <JsonLd data={buildFaqSchema(faqs, { description: title, dateCreated: SITE_UPDATED.iso })} />}
      <Navigation activeRoute={active} />
      <main id="main-content">{children}</main>
      <Footer />
    </>
  );
}
