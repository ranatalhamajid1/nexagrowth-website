import type { Metadata } from "next";
import { SITE_CONFIG } from "../../lib/siteConfig";

const url = `${SITE_CONFIG.brand.domain}/faq`;

export const metadata: Metadata = {
  title: "Frequently Asked Questions — Services, Pricing, SEO & Free Tools",
  description:
    "Answers to common questions about NexaGrowth's web development, AI automation, technical SEO timelines, pricing models, and 50+ free browser utilities.",
  alternates: { canonical: url },
  openGraph: {
    title: "Frequently Asked Questions | NexaGrowth",
    description:
      "Clear answers on NexaGrowth's engineering process, SEO timelines, pricing, and free browser tools.",
    url,
    images: [{ url: "/logo.png", width: 800, height: 800, alt: "NexaGrowth Logo" }],
  },
};

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return children;
}
