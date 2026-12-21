import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Calendar, Clock } from "lucide-react";
import Navigation from "../../../components/Navigation";
import Footer from "../../../components/Footer";
import { JsonLd, buildBreadcrumbSchema } from "../../../components/seo/JsonLd";
import blogData from "../../../data/blogData.json";
import { getEditorialArticleBySlug } from "../../../lib/editorialArticles";
import { SITE_CONFIG } from "../../../lib/siteConfig";
import { sanitizeLegacyHtml } from "../../../lib/legacyHtmlSanitizer";

interface BlogPostProps {
  params: Promise<{ slug: string }>;
}

interface LegacyPost {
  title: string;
  description: string;
  category: string;
  date: string;
  readTime: string;
  headline: string;
  bodyHtml: string;
}

function getLegacyBlogContent(slug: string): LegacyPost | null {
  const map = blogData as Record<string, LegacyPost | undefined>;
  const post = map[slug];
  if (!post) return null;
  return post;
}

function parseIsoDate(raw?: string): string | undefined {
  if (!raw) return undefined;
  const parsed = Date.parse(raw);
  if (Number.isNaN(parsed)) return undefined;
  return new Date(parsed).toISOString().slice(0, 10);
}

export async function generateMetadata({ params }: BlogPostProps): Promise<Metadata> {
  const { slug } = await params;
  const editorial = getEditorialArticleBySlug(slug);
  if (editorial) {
    return {
      title: editorial.title,
      description: editorial.description,
      alternates: {
        canonical: `${SITE_CONFIG.brand.domain}/blog/${editorial.slug}`,
      },
      openGraph: {
        title: `${editorial.title} | NexaGrowth`,
        description: editorial.description,
        url: `${SITE_CONFIG.brand.domain}/blog/${editorial.slug}`,
        type: "article",
        publishedTime: editorial.isoDate,
        authors: [SITE_CONFIG.founder.name],
        images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: editorial.title }],
      },
      twitter: {
        card: "summary_large_image",
        title: `${editorial.title} | NexaGrowth`,
        description: editorial.description,
        images: ["/opengraph-image"],
      },
    };
  }

  const legacy = getLegacyBlogContent(slug);
  if (!legacy) return { title: "Article Not Found", robots: { index: false, follow: false } };

  const publishedIso = parseIsoDate(legacy.date);

  return {
    title: legacy.title,
    description: legacy.description,
    alternates: {
      canonical: `${SITE_CONFIG.brand.domain}/blog/${slug}`,
    },
    openGraph: {
      title: `${legacy.title} | NexaGrowth`,
      description: legacy.description,
      url: `${SITE_CONFIG.brand.domain}/blog/${slug}`,
      type: "article",
      ...(publishedIso ? { publishedTime: publishedIso } : {}),
      authors: [SITE_CONFIG.founder.name],
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: legacy.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${legacy.title} | NexaGrowth`,
      description: legacy.description,
      images: ["/opengraph-image"],
    },
  };
}

export default async function BlogPost({ params }: BlogPostProps) {
  const { slug } = await params;
  const editorial = getEditorialArticleBySlug(slug);
  const legacy = editorial ? null : getLegacyBlogContent(slug);

  if (!editorial && !legacy) {
    notFound();
  }

  const title = editorial ? editorial.headline : legacy!.headline;
  const description = editorial ? editorial.description : legacy!.description;
  const category = editorial ? editorial.category : legacy!.category;
  const date = editorial ? editorial.date : legacy!.date;
  const readTime = editorial ? editorial.readTime : legacy!.readTime;

  const publishedIso = editorial ? editorial.isoDate : parseIsoDate(legacy?.date);

  const articleSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    url: `${SITE_CONFIG.brand.domain}/blog/${slug}`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_CONFIG.brand.domain}/blog/${slug}`,
    },
    image: `${SITE_CONFIG.brand.domain}/opengraph-image`,
    articleSection: category,
    inLanguage: "en",
    author: {
      "@type": "Person",
      "@id": `${SITE_CONFIG.brand.domain}/#founder`,
      name: SITE_CONFIG.founder.name,
      url: SITE_CONFIG.founder.website,
    },
    publisher: {
      "@id": `${SITE_CONFIG.brand.domain}/#organization`,
    },
    ...(publishedIso ? { datePublished: publishedIso, dateModified: publishedIso } : {}),
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--st-ground)] text-[var(--st-ink)]">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Journal", path: "/blog" },
          { name: title, path: `/blog/${slug}` },
        ])}
      />
      <JsonLd data={articleSchema} />
      <Navigation activeRoute="other" />

      <main
        id="main-content"
        className="flex-1 w-full max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-12 py-12 pb-24"
      >
        <div className="mb-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.12em] text-[var(--st-ink-muted)] hover:text-[var(--st-accent)] transition-colors"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to Journal</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_330px] gap-10 items-start">
          {/* Main Editorial Sheet */}
          <article className="border border-[var(--st-rule)] bg-[var(--st-surface)] p-7 sm:p-10 lg:p-12">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11.5px] mb-6">
              <span className="border border-[var(--st-rule-strong)] bg-[var(--st-ground)] px-2.5 py-0.5 uppercase tracking-[0.1em] text-[var(--st-accent)]">
                {category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[var(--st-ink-subtle)]">
                <Calendar size={12} aria-hidden="true" />
                {date}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[var(--st-ink-subtle)]">
                <Clock size={12} aria-hidden="true" />
                {readTime}
              </span>
            </div>

            <h1 className="font-serif font-normal text-[36px] sm:text-[46px] lg:text-[52px] leading-[1.08] tracking-[-0.02em] text-[var(--st-ink)] mb-8 pb-6 border-b border-[var(--st-rule)]">
              {title}
            </h1>

            {editorial ? (
              <div className="space-y-8 text-[15.5px] leading-[1.78] text-[var(--st-ink-muted)]">
                {editorial.sections.map((section) => (
                  <section key={section.heading} className="space-y-4">
                    <h2 className="font-sans font-semibold text-[24px] sm:text-[28px] leading-[1.18] tracking-[-0.025em] text-[var(--st-ink)]">
                      {section.heading}
                    </h2>
                    {section.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                    {section.bullets && (
                      <ul className="space-y-2.5 pt-1 list-none">
                        {section.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-3 text-[var(--st-ink)]">
                            <span
                              className="mt-2.5 h-[1.5px] w-3.5 bg-[var(--st-accent)] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}

                <div className="mt-10 pt-6 border-t border-[var(--st-rule)] flex flex-wrap items-center justify-between gap-4">
                  <p className="font-mono text-[12px] text-[var(--st-ink-subtle)]">
                    Written by {SITE_CONFIG.founder.name}, {SITE_CONFIG.brand.name}.
                  </p>
                  <Link
                    href={editorial.relatedService.href}
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--st-accent)] hover:text-[var(--st-ink)] transition-colors"
                  >
                    <span>{editorial.relatedService.label}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ) : (
              <div
                className="blog-html-content text-[15px] leading-relaxed text-[var(--st-ink-muted)] space-y-6"
                dangerouslySetInnerHTML={{ __html: sanitizeLegacyHtml(legacy!.bodyHtml) }}
              />
            )}
          </article>

          {/* Studio Sidebar */}
          <aside className="lg:sticky lg:top-24 flex flex-col gap-6">
            <div className="border border-[var(--st-rule)] border-t-2 border-t-[var(--st-accent)] bg-[var(--st-surface)] p-6 flex flex-col gap-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--st-accent)]">
                EXPLORE OUR SERVICES
              </span>
              <h2 className="font-sans font-semibold text-[22px] leading-[1.18] tracking-[-0.025em] text-[var(--st-ink)]">
                Turn Insights Into Working Systems
              </h2>
              <p className="text-[13.5px] leading-relaxed text-[var(--st-ink-muted)]">
                Discuss AI automation, custom web engineering, or technical SEO directly with our
                team.
              </p>
              <Link
                href={editorial ? editorial.relatedService.href : "/contact"}
                className="ng-btn-primary inline-flex w-full items-center justify-center gap-2 px-5 py-3 text-[13.5px] font-medium"
              >
                <span>{editorial ? editorial.relatedService.label : "Start a Conversation"}</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <div className="border border-[var(--st-rule)] bg-[var(--st-surface)] p-6">
              <h3 className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-[var(--st-ink)] pb-3 mb-3 border-b border-[var(--st-rule)]">
                SERVICE PILLARS
              </h3>
              <ul className="flex flex-col divide-y divide-[var(--st-rule)] text-[13.5px] text-[var(--st-ink-muted)] list-none">
                <li className="py-2.5 first:pt-0 last:pb-0">
                  <Link
                    href="/services/ai-automation"
                    className="flex items-center justify-between hover:text-[var(--st-accent)] transition-colors"
                  >
                    <span>AI Automation Services</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                </li>
                <li className="py-2.5 first:pt-0 last:pb-0">
                  <Link
                    href="/services/ai-agents"
                    className="flex items-center justify-between hover:text-[var(--st-accent)] transition-colors"
                  >
                    <span>Custom AI Agents</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                </li>
                <li className="py-2.5 first:pt-0 last:pb-0">
                  <Link
                    href="/services/web-development"
                    className="flex items-center justify-between hover:text-[var(--st-accent)] transition-colors"
                  >
                    <span>Web Development</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                </li>
                <li className="py-2.5 first:pt-0 last:pb-0">
                  <Link
                    href="/services/seo-digital-marketing"
                    className="flex items-center justify-between hover:text-[var(--st-accent)] transition-colors"
                  >
                    <span>SEO &amp; Digital Marketing</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                </li>
                <li className="py-2.5 first:pt-0 last:pb-0">
                  <Link
                    href="/motion-studio"
                    className="flex items-center justify-between hover:text-[var(--st-accent)] transition-colors"
                  >
                    <span>NEXAMOTION Motion Studio</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                </li>
                <li className="py-2.5 first:pt-0 last:pb-0">
                  <Link
                    href="/tools"
                    className="flex items-center justify-between hover:text-[var(--st-accent)] transition-colors"
                  >
                    <span>50 Free Browser Tools</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
