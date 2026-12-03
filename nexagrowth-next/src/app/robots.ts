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

  return {
    rules: [
      {
        userAgent: "Mediapartners-Google",
        allow: "/",
      },
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/", "/admin/", "/private/", "/design-preview", "/thank-you"],
      },
    ],
    sitemap: `${SITE_CONFIG.brand.domain}/sitemap.xml`,
    host: SITE_CONFIG.brand.domain,
  };
}
