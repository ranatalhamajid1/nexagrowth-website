import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "../lib/siteConfig";

export default function robots(): MetadataRoute.Robots {
  const isNonProduction =
    Boolean(process.env.VERCEL_ENV) && process.env.VERCEL_ENV !== "production";

  if (isNonProduction) {
    return {
      rules: [{ userAgent: "*", disallow: "/" }],
    };
  }

  const privateDisallows = [
    "/api/",
    "/admin/",
    "/private/",
    "/design-preview",
    "/thank-you",
  ];

  return {
    rules: [
      {
        userAgent: "Mediapartners-Google",
        allow: "/",
      },
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: privateDisallows,
      },
      {
        userAgent: "Bingbot",
        allow: "/",
        disallow: privateDisallows,
      },
      // AI search discovery crawlers (configured independently from foundation-model training bots)
      {
        userAgent: "OAI-SearchBot",
        allow: "/",
        disallow: privateDisallows,
      },
      {
        userAgent: "PerplexityBot",
        allow: "/",
        disallow: privateDisallows,
      },
      {
        userAgent: "Claude-SearchBot",
        allow: "/",
        disallow: privateDisallows,
      },
      // OpenAI model-training crawler — explicitly separated from OAI-SearchBot; preserves existing allow preference
      {
        userAgent: "GPTBot",
        allow: "/",
        disallow: privateDisallows,
      },
      {
        userAgent: "*",
        allow: "/",
        disallow: privateDisallows,
      },
    ],
    sitemap: `${SITE_CONFIG.brand.domain}/sitemap.xml`,
    host: SITE_CONFIG.brand.domain,
  };
}
