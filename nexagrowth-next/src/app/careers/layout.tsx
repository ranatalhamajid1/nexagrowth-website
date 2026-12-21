import type { Metadata } from "next";
import { SITE_CONFIG } from "../../lib/siteConfig";

const url = `${SITE_CONFIG.brand.domain}/careers`;

export const metadata: Metadata = {
  title: "Careers at NexaGrowth — Remote Engineering & Growth Roles",
  description:
    "Join NexaGrowth's remote-first digital engineering and growth team. Explore open opportunities in Next.js, AI automation, technical SEO, and creative production.",
  alternates: { canonical: url },
  openGraph: {
    title: "Careers at NexaGrowth — Remote Engineering & Growth Roles",
    description:
      "Build high-performance web platforms, AI workflows, and SEO systems with NexaGrowth.",
    url,
    images: [{ url: "/logo.png", width: 800, height: 800, alt: "NexaGrowth Logo" }],
  },
};

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return children;
}
