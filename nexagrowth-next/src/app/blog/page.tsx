import React from "react";
import PageShell from "../../components/PageShell";
import PageHeader from "../../components/PageHeader";
import PostList from "../../components/PostList";
import { Cta } from "../../components/Blocks";
import { JsonLd } from "../../components/seo/JsonLd";
import { allPosts } from "../../lib/blogPosts";
import { SITE_CONFIG } from "../../lib/siteConfig";
import { BLOG_META } from "./meta";

export default function BlogHubPage() {
  const posts = allPosts();
  const base = SITE_CONFIG.brand.domain;
  return (
    <PageShell path="/blog" crumb="Journal" {...BLOG_META} published="2026-06-02" active="blog" type="CollectionPage">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          "@id": `${base}/blog#blog`,
          name: "NexaGrowth Journal",
          url: `${base}/blog`,
          description: BLOG_META.description,
          inLanguage: "en",
          publisher: { "@id": `${base}/#organization` },
          blogPost: posts.map((p) => ({
            "@type": "BlogPosting", headline: p.title, url: `${base}/blog/${p.slug}`, ...(p.iso ? { datePublished: p.iso } : {}),
            author: { "@id": `${base}/#founder` },
          })),
        }}
      />
      <PageHeader breadcrumb="Journal" title="Notes on search, ads, AI and the web" description="Practical guides for business owners. Written from work we do ourselves, with a focus on Pakistan." />
      <section className="pb-[clamp(68px,9vw,128px)]"><div className="wrap"><PostList posts={posts} /></div></section>
      <Cta title="Want this done for you?" text="Tell us your goal and send a link to your site." href="/contact" label="Start a project" second={{ href: "/resources", label: "Guides by topic" }} />
    </PageShell>
  );
}
