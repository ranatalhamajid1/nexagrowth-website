import type { Metadata } from "next";
import { SITE_CONFIG } from "../../lib/siteConfig";

const url = `${SITE_CONFIG.brand.domain}/partnership`;

export const metadata: Metadata = {
  title: "Agency & Strategic Partnerships",
  description:
    "Partner with NexaGrowth for white-label web engineering, AI automation delivery, and technical SEO execution for your client portfolio.",
  alternates: { canonical: url },
  openGraph: {
    title: "Agency & Strategic Partnerships | NexaGrowth",
    description:
      "Collaborate with NexaGrowth on web engineering, AI automation, and technical SEO delivery.",
    url,
    images: [{ url: "/logo.png", width: 800, height: 800, alt: "NexaGrowth Logo" }],
  },
};

export default function PartnershipLayout({ children }: { children: React.ReactNode }) {
  return children;
}
