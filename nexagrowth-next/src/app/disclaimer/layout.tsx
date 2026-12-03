import type { Metadata } from "next";
import { SITE_CONFIG } from "../../lib/siteConfig";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "General information, third-party links, and educational project disclaimers for NexaGrowth.",
  alternates: {
    canonical: `${SITE_CONFIG.brand.domain}/disclaimer`,
  },
  openGraph: {
    title: "Disclaimer | NexaGrowth",
    description:
      "General information, third-party links, and educational project disclaimers for NexaGrowth.",
    url: `${SITE_CONFIG.brand.domain}/disclaimer`,
    images: [{ url: "/logo.png", width: 800, height: 800, alt: "NexaGrowth Logo" }],
  },
};

export default function DisclaimerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
