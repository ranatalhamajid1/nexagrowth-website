import type { Metadata } from "next";
import { SITE_CONFIG } from "../../lib/siteConfig";

const url = `${SITE_CONFIG.brand.domain}/about`;

export const metadata: Metadata = {
  title: "About NexaGrowth — Founder Story, Mission & Engineering Ethos",
  description:
    "Meet Rana Talha Majid and the NexaGrowth team. Learn how we combine full-stack software engineering, AI automation, and technical SEO for measurable growth.",
  alternates: { canonical: url },
  openGraph: {
    title: "About NexaGrowth — Founder Story, Mission & Engineering Ethos",
    description:
      "Combining full-stack engineering, AI automation, and data-backed SEO to build measurable growth systems.",
    url,
    images: [{ url: "/logo.png", width: 800, height: 800, alt: "NexaGrowth Logo" }],
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
