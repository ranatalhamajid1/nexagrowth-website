import blogData from "../data/blogData.json";
import { EDITORIAL_ARTICLES } from "./editorialArticles";

export interface LegacyPost {
  title: string; description: string; category: string; date: string; readTime: string; headline: string; bodyHtml: string;
}
export interface PostCard {
  slug: string; title: string; text: string; topic: string; readTime: string; date: string | null; iso: string | null;
}

const LEGACY = blogData as Record<string, LegacyPost | undefined>;
export const getLegacyPost = (slug: string) => LEGACY[slug] ?? null;

export function isoDate(raw?: string): string | null {
  const t = raw ? Date.parse(`${raw} UTC`) : NaN;
  return Number.isNaN(t) ? null : new Date(t).toISOString().slice(0, 10);
}

/** Meta descriptions stay under 160 characters and end on a whole word. */
export function clip(text: string, max = 157): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const stop = cut.lastIndexOf(". ");
  return stop > 90 ? cut.slice(0, stop + 1) : `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]$/, "")}…`;
}

const TOPIC: Array<[RegExp, string]> = [
  [/seo/i, "SEO"], [/ads|advert/i, "Ads"], [/web/i, "Websites"], [/^ai/i, "AI"], [/social|instagram/i, "Social media"],
  [/productiv|cyber/i, "Work and safety"],
];
const topicOf = (c: string) => TOPIC.find(([re]) => re.test(c))?.[1] ?? "Marketing";

export function allPosts(): PostCard[] {
  const editorial = EDITORIAL_ARTICLES.map((a) => ({
    slug: a.slug, title: a.title, text: a.description, topic: topicOf(a.category), readTime: a.readTime, date: a.date as string | null, iso: a.isoDate as string | null,
  }));
  const seen = new Set(editorial.map((e) => e.slug));
  const legacy = Object.entries(LEGACY).flatMap(([slug, p]) => {
    if (!p || seen.has(slug)) return [];
    const iso = isoDate(p.date);
    return [{ slug, title: p.headline, text: p.description, topic: topicOf(p.category), readTime: p.readTime, date: iso ? p.date : null, iso }];
  });
  return [...editorial, ...legacy].sort((a, b) => (b.iso ?? "").localeCompare(a.iso ?? ""));
}

/** After sanitizing: light AVIF images, the real author photo, and an id on every heading. */
export function finishLegacyHtml(html: string): string {
  const used = new Set(Array.from(html.matchAll(/\sid="([^"]+)"/g), (m) => m[1]));
  return html
    .replace(/(\/images\/blog\/[a-z0-9-]+)\.png/g, "$1.avif")
    .replace(/href="\.\.\/index\.html#contact"/g, 'href="/contact"')
    .replace(/href="\.\.\/(?:index\.html)?"/g, 'href="/"')
    .replace(/href="\.\.\/tools\/index\.html"/g, 'href="/tools"')
    .replace(/href="\.\.\/([a-z0-9/-]+)\.html(#[a-z0-9-]+)?"/g, 'href="/$1"')
    .replace(/href="([a-z0-9-]+)\.html"/g, 'href="/blog/$1"')
    .replace(/<(\/?)h4\b/g, "<$1h3")
    .replace(/src="\/logo\.png"/g, 'src="/assets/founder-small.avif" width="56" height="56"')
    .replace(/<(h[23])((?:\s[^>]*)?)>([\s\S]*?)<\/\1>/g, (whole, tag: string, attrs: string, inner: string) => {
      if (/\sid=/.test(attrs)) return whole;
      const base = inner.replace(/<[^>]+>|&[a-z#0-9]+;/g, " ").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "part";
      let id = base;
      for (let i = 2; used.has(id); i++) id = `${base}-${i}`;
      used.add(id);
      return `<${tag}${attrs} id="${id}">${inner}</${tag}>`;
    });
}
