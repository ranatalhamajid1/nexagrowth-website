import type { Metadata } from "next";
import { SITE_CONFIG } from "../../lib/siteConfig";

const url = `${SITE_CONFIG.brand.domain}/services`;

export const metadata: Metadata = {
  title: "Services — Web Development, AI Automation, SEO & Digital Growth",
  description:
    "Explore NexaGrowth's full-service engineering and growth capabilities: custom Next.js web development, SaaS software, AI automation, Shopify e-commerce, and technical SEO.",
  alternates: { canonical: url },
  openGraph: {
    title: "Services — Web Development, AI Automation, SEO & Digital Growth | NexaGrowth",
    description:
      "Full-service web engineering, AI automation, e-commerce, and technical SEO tailored for ambitious brands.",
    url,
    images: [{ url: "/logo.png", width: 800, height: 800, alt: "NexaGrowth Logo" }],
  },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
