import React from "react";
import Background from "../../../components/Background";
import Navigation from "../../../components/Navigation";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, Calendar, Tag, ArrowLeft, ArrowRight, MessageSquare, ChevronRight } from "lucide-react";
import { Metadata } from "next";
import Footer from "../../../components/Footer";
import blogData from "../../../data/blogData.json";
import AuthorBioCard from "../../../components/AuthorBioCard";
import ReviewMeta from "../../../components/ReviewMeta";
import {
  buildPageMetadata,
  buildArticleSchema,
  buildBreadcrumbSchema,
  getPrimaryAuthor,
  JsonLd,
  SITE,
} from "../../../lib/seo";

export const runtime = 'edge';

interface BlogPostProps {
  params: Promise<{ slug: string }>;
}

// Helper function to load compiled static blog post data
function getBlogContent(slug: string) {
  const post = (blogData as Record<string, any>)[slug];
  if (!post) return null;
  return {
    title: post.title,
    description: post.description,
    category: post.category,
    date: post.date,
    readTime: post.readTime,
    headline: post.headline,
    bodyHtml: post.bodyHtml,
    slug,
  };
}

// 2. Generate dynamic metadata for SEO optimization
export async function generateMetadata({
  params,
}: BlogPostProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogContent(slug);
  if (!post) return {};

  return buildPageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${slug}`,
    ogType: "article",
  });
}

// 3. Dynamic Blog Article Render component
export default async function BlogPost({ params }: BlogPostProps) {
  const { slug } = await params;
  const post = getBlogContent(slug);

  if (!post) {
    notFound();
  }

  const author = getPrimaryAuthor();
  const articleSchema = buildArticleSchema(post, author);
  const breadcrumbs = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.headline, path: `/blog/${slug}` },
  ]);

  return (
    <div className="relative z-10 min-h-screen flex flex-col">
      <Background />
      <Navigation activeRoute="other" />
      <JsonLd data={[articleSchema, breadcrumbs]} />

      <main className="flex-1 w-full max-w-[1200px] mx-auto px-6 py-12 pb-24 relative z-20">
        {/* Back Link */}
        <div className="mb-10">
          <Link 
            href="/blog" 
            className="inline-flex items-center gap-2 text-[12.5px] font-medium text-foreground/50 hover:text-foreground transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to Journal</span>
          </Link>
        </div>

        {/* Article Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-12 items-start">
          {/* Main Article Content */}
          <article className="glass p-8 md:p-12 rounded-[24px] border border-glass-border bg-glass-bg shadow-sm">
            {/* Header Meta */}
            <div className="flex items-center gap-4 text-[11px] font-bold text-accent tracking-wider uppercase mb-5">
              <span className="bg-accent/15 px-2.5 py-0.5 rounded-md border border-accent/25">{post.category}</span>
              <div className="flex items-center gap-1 text-foreground/40 font-normal">
                <Calendar size={11} />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center gap-1 text-foreground/40 font-normal">
                <Clock size={11} />
                <span>{post.readTime}</span>
              </div>
            </div>

            <h1 className="font-serif text-[36px] sm:text-[48px] md:text-[56px] font-normal leading-[1.1] tracking-[-1.5px] text-foreground mb-3 border-b border-glass-border pb-6">
              {post.headline}
            </h1>

            {/* E-E-A-T Trust Signals */}
            <ReviewMeta author={author} lastUpdated={post.date} />

            {/* Static HTML content injected safely */}
            <div 
              className="blog-html-content text-[15px] leading-relaxed text-foreground/80 space-y-6 mt-8"
              dangerouslySetInnerHTML={{ __html: post.bodyHtml }}
            />

            {/* Author Attribution */}
            <AuthorBioCard author={author} />
          </article>

          {/* Sticky Sidebar with high-converting CTA */}
          <aside className="lg:sticky lg:top-24 flex flex-col gap-6">
            {/* conversion widget */}
            <div 
              className="glass p-6 rounded-[20px] border border-accent/30 text-center relative overflow-hidden shadow-sm"
              style={{ background: "linear-gradient(135deg, rgba(32, 210, 190, 0.05) 0%, rgba(139, 92, 246, 0.03) 100%)" }}
            >
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-accent to-accent-glow" />
              <span className="text-[9px] font-bold text-accent tracking-widest uppercase block mb-1">Free Consultation</span>
              <h3 className="font-serif text-xl text-foreground font-normal mb-3">Ready to Scale Your Brand?</h3>
              <p className="text-[12.5px] text-foreground/60 leading-relaxed mb-6">
                Get a free, custom website and SEO audit from Talha Majid. No commitments, just growth.
              </p>
              <a 
                href="/#contact" 
                className="inline-flex items-center justify-center gap-1.5 w-full font-sans text-[13px] font-semibold text-background bg-foreground px-5 py-3 rounded-full hover:scale-[1.02] transition-transform"
              >
                <span>Book Free Audit</span>
                <ChevronRight size={14} />
              </a>
            </div>

            {/* Directory guide */}
            <div className="glass p-6 rounded-[20px] border border-glass-border bg-glass-bg shadow-sm">
              <h4 className="font-serif text-[16px] text-foreground font-normal mb-3 border-b border-glass-border pb-2">Categories</h4>
              <div className="flex flex-col gap-2.5">
                <Link href="/blog" className="inline-flex items-center justify-between text-[13px] text-foreground/60 hover:text-foreground transition-colors">
                  <span>SEO & Traffic</span>
                  <ChevronRight size={12} className="text-foreground/20" />
                </Link>
                <Link href="/blog" className="inline-flex items-center justify-between text-[13px] text-foreground/60 hover:text-foreground transition-colors">
                  <span>Paid Advertising</span>
                  <ChevronRight size={12} className="text-foreground/20" />
                </Link>
                <Link href="/blog" className="inline-flex items-center justify-between text-[13px] text-foreground/60 hover:text-foreground transition-colors">
                  <span>Web Engineering</span>
                  <ChevronRight size={12} className="text-foreground/20" />
                </Link>
              </div>
              <hr className="border-glass-border my-4" />
              <Link href="/blog" className="inline-flex items-center gap-1 text-[12.5px] font-medium text-foreground/50 hover:text-accent transition-colors">
                <span>Browse Articles</span>
                <ArrowRight size={12} />
              </Link>
            </div>
          </aside>
        </div>
      </main>

      {/* ── Footer Component ── */}
      <Footer />
    </div>
  );
}
