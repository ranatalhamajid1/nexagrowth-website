import type { MetadataRoute } from "next";
import toolsData from "../data/toolsData.json";
import blogData from "../data/blogData.json";
import { EDITORIAL_ARTICLES } from "../lib/editorialArticles";
import { PORTFOLIO_PROJECTS } from "../lib/portfolioProjects";
import { MOTION_PROJECTS } from "../data/motionProjects";
import { SITE_CONFIG } from "../lib/siteConfig";

const BASE = SITE_CONFIG.brand.domain;

// Verified factual content modification dates (never stamped with runtime new Date())
const DATES = {
  stagingUpgrade: "2026-12-21",
  liveCoreBaseline: "2026-12-08",
  toolsRelease: "2026-11-15",
  legalBaseline: "2026-10-01",
};

function parseArticleDate(raw?: string): string {
  if (!raw) return DATES.liveCoreBaseline;
  const parsed = Date.parse(raw);
  if (!Number.isNaN(parsed)) {
    return new Date(parsed).toISOString().slice(0, 10);
  }
  return DATES.liveCoreBaseline;
}

export default function sitemap(): MetadataRoute.Sitemap {
  // Strictly canonical HTTP 200 URLs only (redirected legacy routes like /portfolio and /case-studies are excluded)
  const corePages: MetadataRoute.Sitemap = [
    { url: `${BASE}/`, lastModified: DATES.stagingUpgrade, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE}/services`, lastModified: DATES.stagingUpgrade, changeFrequency: "weekly", priority: 0.95 },
    { url: `${BASE}/services/ai-automation`, lastModified: DATES.liveCoreBaseline, changeFrequency: "weekly", priority: 0.95 },
    { url: `${BASE}/services/ai-agents`, lastModified: DATES.liveCoreBaseline, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/services/web-development`, lastModified: DATES.liveCoreBaseline, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/services/software-development`, lastModified: DATES.liveCoreBaseline, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/services/ecommerce`, lastModified: DATES.liveCoreBaseline, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/services/seo-digital-marketing`, lastModified: DATES.liveCoreBaseline, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/services/creative-content`, lastModified: DATES.liveCoreBaseline, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/industries`, lastModified: DATES.stagingUpgrade, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/work`, lastModified: DATES.liveCoreBaseline, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/motion-studio`, lastModified: DATES.stagingUpgrade, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/pricing`, lastModified: DATES.liveCoreBaseline, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/faq`, lastModified: DATES.stagingUpgrade, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/about`, lastModified: DATES.stagingUpgrade, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/contact`, lastModified: DATES.liveCoreBaseline, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/blog`, lastModified: DATES.stagingUpgrade, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE}/tools`, lastModified: DATES.stagingUpgrade, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE}/resources`, lastModified: DATES.liveCoreBaseline, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/careers`, lastModified: DATES.legalBaseline, changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE}/partnership`, lastModified: DATES.legalBaseline, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/referral`, lastModified: DATES.legalBaseline, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/privacy`, lastModified: DATES.legalBaseline, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/terms`, lastModified: DATES.legalBaseline, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/disclaimer`, lastModified: DATES.legalBaseline, changeFrequency: "yearly", priority: 0.3 },
  ];

  const motionStudioPages: MetadataRoute.Sitemap = MOTION_PROJECTS.map((project) => ({
    url: `${BASE}/motion-studio/${project.slug}`,
    lastModified: DATES.stagingUpgrade,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const caseStudyPages: MetadataRoute.Sitemap = PORTFOLIO_PROJECTS.filter((p) => p.hasCaseStudy).map(
    (p) => ({
      url: `${BASE}/work/${p.slug}`,
      lastModified: DATES.liveCoreBaseline,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })
  );

  const editorialSlugs = new Set(EDITORIAL_ARTICLES.map((a) => a.slug));
  const editorialBlogPages: MetadataRoute.Sitemap = EDITORIAL_ARTICLES.map((a) => ({
    url: `${BASE}/blog/${a.slug}`,
    lastModified: a.isoDate,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const legacyBlogMap = blogData as Record<string, { date?: string }>;
  const legacyBlogPages: MetadataRoute.Sitemap = Object.keys(legacyBlogMap)
    .filter((slug) => !editorialSlugs.has(slug))
    .map((slug) => ({
      url: `${BASE}/blog/${slug}`,
      lastModified: parseArticleDate(legacyBlogMap[slug]?.date),
      changeFrequency: "monthly" as const,
      priority: 0.65,
    }));

  const toolPages: MetadataRoute.Sitemap = Object.keys(toolsData).map((slug) => ({
    url: `${BASE}/tools/${slug}`,
    lastModified: DATES.toolsRelease,
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  return [
    ...corePages,
    ...motionStudioPages,
    ...caseStudyPages,
    ...editorialBlogPages,
    ...legacyBlogPages,
    ...toolPages,
  ];
}
