import type { Metadata } from "next";
import { SITE_CONFIG } from "../../lib/siteConfig";

export const metadata: Metadata = {
  title: "50 Free Online Tools — SEO, Developer & Utility Suite",
  description:
    "Explore 50 free browser-based tools for SEO, developers, PDFs, text conversion, images, and quick calculations—zero signup, 100% client-side.",
  alternates: {
    canonical: `${SITE_CONFIG.brand.domain}/tools`,
  },
  openGraph: {
    title: "50 Free Online Tools — SEO, Developer & Utility Suite | NexaGrowth",
    description:
      "50 free client-side SEO, developer, image, PDF, and calculator utilities running locally in your browser.",
    url: `${SITE_CONFIG.brand.domain}/tools`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "NexaGrowth 50 Free Browser Tools" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "50 Free Online Tools — SEO, Developer & Utility Suite | NexaGrowth",
    description:
      "50 free client-side SEO, developer, image, PDF, and calculator utilities running locally in your browser.",
    images: ["/opengraph-image"],
  },
};

export default function ToolsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
