import type { Metadata } from "next";
import { SITE_CONFIG } from "../../lib/siteConfig";

const url = `${SITE_CONFIG.brand.domain}/referral`;

export const metadata: Metadata = {
  title: "Client Referral Program",
  description:
    "Refer businesses looking for custom web development, AI automation, or technical SEO to NexaGrowth and earn transparent referral rewards.",
  alternates: { canonical: url },
  openGraph: {
    title: "Client Referral Program | NexaGrowth",
    description:
      "Introduce founders and brands to NexaGrowth and earn transparent referral rewards.",
    url,
    images: [{ url: "/logo.png", width: 800, height: 800, alt: "NexaGrowth Logo" }],
  },
};

export default function ReferralLayout({ children }: { children: React.ReactNode }) {
  return children;
}
