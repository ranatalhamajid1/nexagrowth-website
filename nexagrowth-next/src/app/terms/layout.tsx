import type { Metadata } from "next";
import { SITE_CONFIG } from "../../lib/siteConfig";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms governing the use of NexaGrowth's website, free web tools, and service inquiry channels.",
  alternates: {
    canonical: `${SITE_CONFIG.brand.domain}/terms`,
  },
  openGraph: {
    title: "Terms of Service | NexaGrowth",
    description:
      "Terms governing the use of NexaGrowth's website, free web tools, and service inquiry channels.",
    url: `${SITE_CONFIG.brand.domain}/terms`,
    images: [{ url: "/logo.png", width: 800, height: 800, alt: "NexaGrowth Logo" }],
  },
};

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
