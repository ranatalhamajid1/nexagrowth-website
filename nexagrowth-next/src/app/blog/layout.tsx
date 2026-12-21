import type { Metadata } from "next";
import { SITE_CONFIG } from "../../lib/siteConfig";

export const metadata: Metadata = {
  title: "Journal — AI Automation, Web Engineering & Technical SEO",
  description:
    "Original engineering guides and growth playbooks covering AI agents, business workflow automation, Next.js development, and technical SEO.",
  alternates: {
    canonical: `${SITE_CONFIG.brand.domain}/blog`,
  },
  openGraph: {
    title: "Journal — AI Automation, Web Engineering & Technical SEO | NexaGrowth",
    description:
      "Practical guides on AI workflow automation, custom web engineering, and technical SEO fundamentals.",
    url: `${SITE_CONFIG.brand.domain}/blog`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "NexaGrowth Engineering & SEO Journal" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Journal — AI Automation, Web Engineering & Technical SEO | NexaGrowth",
    description:
      "Practical guides on AI workflow automation, custom web engineering, and technical SEO fundamentals.",
    images: ["/opengraph-image"],
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
