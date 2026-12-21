import type { Metadata } from "next";
import { SITE_CONFIG } from "../../lib/siteConfig";

const url = `${SITE_CONFIG.brand.domain}/pricing`;

export const metadata: Metadata = {
  title: "Transparent Pricing — Web Development, SEO & Growth Packages",
  description:
    "Review NexaGrowth's transparent project and monthly retainer structures for custom Next.js websites, Shopify stores, AI automation, and SEO growth.",
  alternates: { canonical: url },
  openGraph: {
    title: "Transparent Pricing — Web Development, SEO & Growth Packages | NexaGrowth",
    description:
      "Clear project scopes and monthly retainers for websites, e-commerce, AI automation, and SEO.",
    url,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "NexaGrowth — Web Engineering, AI Automation & Technical SEO" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Transparent Pricing — Web Development, SEO & Growth Packages | NexaGrowth",
    description:
      "Clear project scopes and monthly retainers for websites, e-commerce, AI automation, and SEO.",
    images: ["/opengraph-image"],
  },
};

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
