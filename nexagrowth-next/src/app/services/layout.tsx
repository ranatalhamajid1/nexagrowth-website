import type { Metadata } from "next";
import { SITE_CONFIG } from "../../lib/siteConfig";

const url = `${SITE_CONFIG.brand.domain}/services`;

export const metadata: Metadata = {
  title: {
    default: "Services — Web Engineering, AI Automation & Technical SEO",
    template: "%s | NexaGrowth",
  },
  description:
    "Custom Next.js web development, SaaS engineering, human-gated AI automation, Shopify storefronts, technical SEO, and Motion Studio films.",
  alternates: { canonical: url },
  openGraph: {
    title: "Services — Web Engineering, AI Automation & Technical SEO | NexaGrowth",
    description:
      "Full-service web engineering, guarded AI automation, Shopify e-commerce, technical SEO, and Motion Studio product films.",
    url,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "NexaGrowth — Web Engineering, AI Automation & Technical SEO" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Services — Web Engineering, AI Automation & Technical SEO | NexaGrowth",
    description:
      "Custom Next.js web development, SaaS software, human-gated AI workflows, Shopify storefronts, and technical SEO.",
    images: ["/opengraph-image"],
  },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
