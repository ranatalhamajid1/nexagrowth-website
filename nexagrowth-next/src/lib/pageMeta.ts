import type { Metadata } from "next";
import { SITE_CONFIG } from "./siteConfig";

/** One source for title, description, canonical, hreflang and social tags on a route. */
export function pageMeta({ path, title, description, image = "/opengraph-image" }: {
  path: string; title: string; description: string; image?: string;
}): Metadata {
  const url = `${SITE_CONFIG.brand.domain}${path}`;
  const full = title.includes("NexaGrowth") || title.includes("NexaMotion") || title.length > 52 ? title : `${title} | NexaGrowth`;
  return {
    title: { absolute: full },
    description,
    authors: [{ name: SITE_CONFIG.founder.name, url: `${SITE_CONFIG.brand.domain}/about` }],
    alternates: { canonical: url, languages: { en: url, "x-default": url } },
    openGraph: {
      title: full, description, url, siteName: "NexaGrowth", type: "website", locale: "en_US",
      images: [{ url: image, width: 1200, height: 630, alt: full }],
    },
    twitter: { card: "summary_large_image", title: full, description, images: [image] },
  };
}
