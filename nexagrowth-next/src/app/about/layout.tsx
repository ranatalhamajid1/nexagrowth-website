import type { Metadata } from "next";
import { SITE_CONFIG } from "../../lib/siteConfig";

const url = `${SITE_CONFIG.brand.domain}/about`;

export const metadata: Metadata = {
  title: "About — Founder Story, Mission & Engineering Ethos",
  description:
    "Meet Rana Talha Majid and the NexaGrowth team. Learn how we combine full-stack software engineering, AI automation, and technical SEO for measurable growth.",
  alternates: { canonical: url },
  openGraph: {
    title: "About — Founder Story, Mission & Engineering Ethos | NexaGrowth",
    description:
      "Combining full-stack engineering, AI automation, technical SEO, and motion design to build durable digital platforms.",
    url,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "NexaGrowth — Web Engineering, AI Automation & Technical SEO" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About — Founder Story, Mission & Engineering Ethos | NexaGrowth",
    description:
      "Combining full-stack engineering, AI automation, technical SEO, and motion design to build durable digital platforms.",
    images: ["/opengraph-image"],
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
