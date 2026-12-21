import type { Metadata } from "next";
import { SITE_CONFIG } from "../../lib/siteConfig";

const url = `${SITE_CONFIG.brand.domain}/faq`;

export const metadata: Metadata = {
  title: "FAQ — Web Engineering, AI Automation, SEO & Free Tools",
  description:
    "Clear answers on NexaGrowth's web development, AI automation guardrails, technical SEO timelines, pricing models, Motion Studio, and 50 free browser tools.",
  alternates: { canonical: url },
  openGraph: {
    title: "FAQ — Web Engineering, AI Automation, SEO & Free Tools | NexaGrowth",
    description:
      "Clear answers on NexaGrowth's engineering process, SEO timelines, pricing, Motion Studio, and free browser tools.",
    url,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "NexaGrowth FAQ" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FAQ — Web Engineering, AI Automation, SEO & Free Tools | NexaGrowth",
    description:
      "Clear answers on NexaGrowth's engineering process, SEO timelines, pricing, Motion Studio, and free browser tools.",
    images: ["/opengraph-image"],
  },
};

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return children;
}
