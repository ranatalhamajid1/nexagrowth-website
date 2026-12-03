import type { Metadata } from "next";
import { SITE_CONFIG } from "../../lib/siteConfig";

export const metadata: Metadata = {
  title: "Free Online Tools — SEO, Developer, Calculator & Utility Suite",
  description:
    "Explore 50 free client-side web utilities for SEO, developers, PDFs, text conversion, images, and quick business calculations built by NexaGrowth.",
  alternates: {
    canonical: `${SITE_CONFIG.brand.domain}/tools`,
  },
  openGraph: {
    title: "Free Online Tools | NexaGrowth",
    description:
      "50 free browser-based SEO, developer, image, PDF, and utility tools with zero signups required.",
    url: `${SITE_CONFIG.brand.domain}/tools`,
    images: [{ url: "/logo.png", width: 800, height: 800, alt: "NexaGrowth Logo" }],
  },
};

export default function ToolsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
