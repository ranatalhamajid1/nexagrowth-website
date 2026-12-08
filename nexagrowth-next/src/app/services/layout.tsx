import type { Metadata } from "next";
import { SITE_CONFIG } from "../../lib/siteConfig";

const url = `${SITE_CONFIG.brand.domain}/services`;

export const metadata: Metadata = {
  title: "Services — Web Development, AI Automation & Technical SEO",
  description:
    "Custom Next.js web development, SaaS engineering, human-gated AI automation, Shopify storefronts, and technical SEO tailored for ambitious teams.",
  alternates: { canonical: url },
  openGraph: {
    title: "Services — Web Development, AI Automation & Technical SEO | NexaGrowth",
    description:
      "Full-service web engineering, guarded AI automation, Shopify e-commerce, and technical SEO.",
    url,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "NexaGrowth — Web Engineering, AI Automation & Technical SEO" }],
  },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
