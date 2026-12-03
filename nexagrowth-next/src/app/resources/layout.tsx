import type { Metadata } from "next";
import { SITE_CONFIG } from "../../lib/siteConfig";

const url = `${SITE_CONFIG.brand.domain}/resources`;

export const metadata: Metadata = {
  title: "Free Resources, Playbooks & Growth Templates",
  description:
    "Access NexaGrowth's free technical SEO checklists, conversion playbooks, engineering guides, and browser-based utilities for founders and marketers.",
  alternates: { canonical: url },
  openGraph: {
    title: "Free Resources, Playbooks & Growth Templates | NexaGrowth",
    description:
      "Actionable SEO checklists, playbooks, and free digital growth utilities.",
    url,
    images: [{ url: "/logo.png", width: 800, height: 800, alt: "NexaGrowth Logo" }],
  },
};

export default function ResourcesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
