import type { MetadataRoute } from "next";
import toolsData from "../data/toolsData.json";
import blogData from "../data/blogData.json";
import { EDITORIAL_ARTICLES } from "../lib/editorialArticles";
import { PORTFOLIO_PROJECTS } from "../lib/portfolioProjects";
import { SITE_CONFIG } from "../lib/siteConfig";

const BASE = SITE_CONFIG.brand.domain;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString();

  // Strictly canonical HTTP 200 URLs only (redirected legacy routes like /portfolio and /case-studies are excluded)
  const corePages: MetadataRoute.Sitemap = [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE}/services`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${BASE}/services/ai-automation`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${BASE}/services/ai-agents`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/services/web-development`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/services/software-development`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/services/ecommerce`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/services/seo-digital-marketing`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/services/creative-content`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/industries`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/work`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/pricing`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE}/tools`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE}/resources`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/careers`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE}/partnership`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/referral`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/disclaimer`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const caseStudyPages: MetadataRoute.Sitemap = PORTFOLIO_PROJECTS.filter((p) => p.hasCaseStudy).map(
    (p) => ({
      url: `${BASE}/work/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })
  );

  const editorialSlugs = new Set(EDITORIAL_ARTICLES.map((a) => a.slug));
  const editorialBlogPages: MetadataRoute.Sitemap = EDITORIAL_ARTICLES.map((a) => ({
    url: `${BASE}/blog/${a.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const legacyBlogPages: MetadataRoute.Sitemap = Object.keys(blogData)
    .filter((slug) => !editorialSlugs.has(slug))
    .map((slug) => ({
      url: `${BASE}/blog/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.65,
    }));

  const toolPages: MetadataRoute.Sitemap = Object.keys(toolsData).map((slug) => ({
    url: `${BASE}/tools/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  return [
    ...corePages,
    ...caseStudyPages,
    ...editorialBlogPages,
    ...legacyBlogPages,
    ...toolPages,
  ];
}
