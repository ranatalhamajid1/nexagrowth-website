import type { Metadata } from "next";
import { SITE_CONFIG } from "../../lib/siteConfig";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How NexaGrowth handles inquiry information, analytics, cookies, and data privacy across nexagrowth.xyz.",
  alternates: {
    canonical: `${SITE_CONFIG.brand.domain}/privacy`,
  },
  openGraph: {
    title: "Privacy Policy | NexaGrowth",
    description:
      "How NexaGrowth handles inquiry information, analytics, cookies, and data privacy across nexagrowth.xyz.",
    url: `${SITE_CONFIG.brand.domain}/privacy`,
    images: [{ url: "/logo.png", width: 800, height: 800, alt: "NexaGrowth Logo" }],
  },
};

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
