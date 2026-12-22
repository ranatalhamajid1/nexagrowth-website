import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navigation from "../../../components/Navigation";
import Footer from "../../../components/Footer";
import { Breadcrumbs } from "../../../components/PageHeader";
import { Cta, toId } from "../../../components/Blocks";
import { JsonLd, buildBreadcrumbSchema } from "../../../components/seo/JsonLd";
import { getEditorialArticleBySlug } from "../../../lib/editorialArticles";
import { allPosts, clip, finishLegacyHtml, getLegacyPost, isoDate } from "../../../lib/blogPosts";
import { SITE_CONFIG } from "../../../lib/siteConfig";
import { sanitizeLegacyHtml } from "../../../lib/legacyHtmlSanitizer";
import { pageMeta } from "../../../lib/pageMeta";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return allPosts().map((p) => ({ slug: p.slug }));
}

function load(slug: string) {
  const editorial = getEditorialArticleBySlug(slug);
  if (editorial) return { ...editorial, editorial, legacy: null, iso: editorial.isoDate as string | null };
  const legacy = getLegacyPost(slug);
  return legacy ? { ...legacy, editorial: null, legacy, iso: isoDate(legacy.date) } : null;
}

/** Search results cut titles at about 60 characters, so long ones keep only their first half. */
function shortTitle(raw: string) {
  const title = raw.replace(/\s*\|\s*NexaGrowth$/, "");
  if (title.length <= 62) return title;
  if (raw.startsWith("SEO vs Facebook Ads: Which is Better")) return "SEO vs Facebook Ads: Which Is Better in Pakistan?";
  const head = title.split(/[:?] /)[0];
  const bare = title.replace(/\s*\([^)]*\)$/, "");
  return bare.length <= 62 ? bare : head.length >= 24 ? (title[head.length] === "?" ? `${head}?` : head) : title;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = load(slug);
  if (!post) return { title: "Article not found", robots: { index: false, follow: false } };
  const meta = pageMeta({ path: `/blog/${slug}`, title: shortTitle(post.title), description: clip(post.description) });
  return {
    ...meta,
    openGraph: { ...meta.openGraph, type: "article", authors: [SITE_CONFIG.founder.name], ...(post.iso ? { publishedTime: post.iso } : {}) },
  };
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = load(slug);
  if (!post) notFound();
  const { editorial, legacy, iso, headline, category, date, readTime } = post;
  const base = SITE_CONFIG.brand.domain;
  const list = allPosts();
  const topic = list.find((p) => p.slug === slug)?.topic;
  const more = [...list.filter((p) => p.topic === topic), ...list.filter((p) => p.topic !== topic)].filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{ name: "Home", path: "/" }, { name: "Journal", path: "/blog" }, { name: headline, path: `/blog/${slug}` }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline,
          description: clip(post.description),
          url: `${base}/blog/${slug}`,
          mainEntityOfPage: { "@type": "WebPage", "@id": `${base}/blog/${slug}` },
          isPartOf: { "@id": `${base}/blog#blog` },
          image: `${base}/opengraph-image`,
          articleSection: category,
          inLanguage: "en",
          author: { "@type": "Person", "@id": `${base}/#founder`, name: SITE_CONFIG.founder.name, url: SITE_CONFIG.founder.website },
          publisher: { "@id": `${base}/#organization` },
          speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".speak"] },
          ...(iso ? { datePublished: iso, dateModified: iso } : {}),
        }}
      />
      <Navigation activeRoute="blog" />
      <main id="main-content">
        <article className="post wrap">
          <Breadcrumbs trail={[{ label: "Home", href: "/" }, { label: "Journal", href: "/blog" }]} current={category} />
          <header>
            <h1 className="d2">{headline}</h1>
            <p className="lead speak">{clip(post.description, 220)}</p>
            <p className="byline">
              By <Link href="/about" rel="author" className="link">{SITE_CONFIG.founder.name}</Link>, {readTime}
              {iso ? <>, <time dateTime={iso}>{date}</time></> : null}.
            </p>
          </header>
          {editorial ? (
            <div className="prose-ng">
              {editorial.sections.map((s) => (
                <section key={s.heading}>
                  <h2 id={toId(s.heading)}>{s.heading}</h2>
                  {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
                  {s.bullets && <ul>{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
                </section>
              ))}
              <p><Link href={editorial.relatedService.href}>{editorial.relatedService.label}</Link></p>
            </div>
          ) : (
            <div className="prose-ng blog-html-content" dangerouslySetInnerHTML={{ __html: finishLegacyHtml(sanitizeLegacyHtml(legacy!.bodyHtml)) }} />
          )}
        </article>
        <section className="answer sec">
          <div className="wrap !grid-cols-1">
            <h2 id="read-next" className="d3">Read next</h2>
            <ul className="plain">{more.map((m) => <li key={m.slug}><Link href={`/blog/${m.slug}`}><strong>{m.title}</strong><span>{clip(m.text, 140)}</span></Link></li>)}</ul>
          </div>
        </section>
        <Cta title="Need a hand with this?" text="Send your link and tell us where you are stuck." href={editorial ? editorial.relatedService.href : "/contact"} label={editorial ? editorial.relatedService.label : "Ask us"} />
      </main>
      <Footer />
    </>
  );
}
