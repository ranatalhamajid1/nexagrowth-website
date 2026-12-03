import type { Metadata } from "next";
import { SITE_CONFIG } from "../../lib/siteConfig";

export const metadata: Metadata = {
  title: "Journal & Guides — AI Automation, Web Engineering & Technical SEO",
  description:
    "Original engineering guides and digital growth resources covering AI agents, business process automation, Next.js web development, and technical SEO fundamentals.",
  alternates: {
    canonical: `${SITE_CONFIG.brand.domain}/blog`,
  },
  openGraph: {
    title: "Journal & Guides | NexaGrowth",
    description:
      "Practical articles on AI automation, custom web engineering, and technical SEO.",
    url: `${SITE_CONFIG.brand.domain}/blog`,
    images: [{ url: "/logo.png", width: 800, height: 800, alt: "NexaGrowth Logo" }],
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
