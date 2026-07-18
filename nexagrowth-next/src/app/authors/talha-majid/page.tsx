import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Background from "../../../components/Background";
import Navigation from "../../../components/Navigation";
import Footer from "../../../components/Footer";
import {
  AUTHORS,
  SITE,
  buildPageMetadata,
  buildProfilePageSchema,
  buildBreadcrumbSchema,
  JsonLd,
} from "../../../lib/seo";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronRight } from "lucide-react";
import blogData from "../../../data/blogData.json";

export const runtime = "edge";

// Resolve the author from the registry
const author = AUTHORS["talha-majid"];

export function generateMetadata(): Metadata {
  if (!author) return {};
  return buildPageMetadata({
    title: `${author.name} — ${author.role}`,
    description: author.shortBio,
    path: `/authors/${author.slug}`,
    ogType: "profile",
  });
}

// Skill icons (simple emoji map keyed on expertise name)
const SKILL_ICONS: Record<string, string> = {
  "Search Engine Optimization": "🔍",
  "Facebook & Meta Ads": "📢",
  "Google Ads": "📊",
  "Web Development": "🌐",
  "Content Marketing": "✍️",
  "Social Media Marketing": "📱",
  "Analytics & Data": "📈",
  "Influencer Management": "🤝",
};

export default function AuthorPage() {
  if (!author) notFound();

  const breadcrumbs = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: author.name, path: `/authors/${author.slug}` },
  ]);

  // Pull the latest articles dynamically from compiled blog data
  const allPosts = Object.entries(blogData as Record<string, { title: string; category: string }>);
  const recentPosts = allPosts.slice(0, 6);

  return (
    <div className="relative z-10 min-h-screen flex flex-col">
      <Background />
      <Navigation activeRoute="other" />
      <JsonLd data={[buildProfilePageSchema(author), breadcrumbs]} />

      {/* Hero */}
      <header className="page-hero w-full relative pb-8">
        <div className="mx-auto max-w-[800px] px-6 py-16 text-center flex flex-col items-center">
          {/* Avatar */}
          <div className="w-28 h-28 rounded-full bg-gradient-to-br from-accent to-accent-glow flex items-center justify-center text-3xl font-extrabold text-white shadow-[0_12px_40px_rgba(32,210,190,.3)] border-2 border-white/10 mb-6 select-none">
            {author.initials}
          </div>

          <h1 className="font-serif text-[36px] sm:text-[48px] md:text-[56px] font-normal leading-[1.1] tracking-[-1.5px] text-foreground mb-2">
            {author.name}
          </h1>
          <p className="text-[14px] font-semibold text-accent mb-4">
            {author.role} at {SITE.name}
          </p>
          <p className="text-[14.5px] text-foreground/60 leading-relaxed max-w-[600px] mb-6">
            {author.bio}
          </p>

          {/* Social Links */}
          <div className="flex gap-3 flex-wrap justify-center">
            {author.socials.map((s) => (
              <a
                key={s.platform}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass border border-glass-border text-foreground/60 text-[13px] font-medium hover:text-accent hover:border-accent/25 transition-all duration-300"
              >
                {s.label}
              </a>
            ))}
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass border border-glass-border text-foreground/60 text-[13px] font-medium hover:text-accent hover:border-accent/25 transition-all duration-300"
            >
              Email
            </a>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 w-full max-w-[800px] mx-auto px-6 pb-24 relative z-20 flex flex-col gap-10">

        {/* About */}
        <section className="glass p-8 rounded-[20px] border border-glass-border bg-glass-bg">
          <h2 className="font-serif text-[18px] text-foreground font-normal mb-4 pb-3 border-b border-glass-border flex items-center gap-3">
            <span className="w-7 h-7 rounded-lg bg-accent/15 border border-accent/25 flex items-center justify-center text-[11px] font-bold text-accent">01</span>
            About Me
          </h2>
          <p className="text-[14px] text-foreground/60 leading-[1.8] mb-3">
            I started my journey as a Computer Science student fascinated by how the web works. What began as building simple HTML websites quickly evolved into a passion for understanding how businesses attract, convert, and retain customers online.
          </p>
          <p className="text-[14px] text-foreground/60 leading-[1.8] mb-3">
            After spending over two years mastering SEO, Facebook & Google Ads, content marketing, and conversion-focused web development, I founded <strong className="text-foreground/80">{SITE.name}</strong> — a digital marketing agency headquartered in {SITE.address.city}, {SITE.address.region}, Pakistan.
          </p>
          <p className="text-[14px] text-foreground/60 leading-[1.8]">
            Our clients span across {SITE.address.city}, Lahore, Karachi, and Islamabad — from e-commerce fashion brands scaling their Facebook Ads to restaurants dominating their local Google Maps rankings.
          </p>
        </section>

        {/* Skills */}
        <section className="glass p-8 rounded-[20px] border border-glass-border bg-glass-bg">
          <h2 className="font-serif text-[18px] text-foreground font-normal mb-4 pb-3 border-b border-glass-border flex items-center gap-3">
            <span className="w-7 h-7 rounded-lg bg-accent/15 border border-accent/25 flex items-center justify-center text-[11px] font-bold text-accent">02</span>
            Skills & Expertise
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mt-4">
            {author.expertise.map((skill) => (
              <div
                key={skill}
                className="p-4 rounded-xl bg-glass-bg border border-glass-border text-center hover:border-accent/25 transition-all duration-300"
              >
                <div className="text-xl mb-1">{SKILL_ICONS[skill] ?? "⚡"}</div>
                <div className="text-[12px] font-semibold text-foreground/80">{skill}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Articles */}
        <section className="glass p-8 rounded-[20px] border border-glass-border bg-glass-bg">
          <h2 className="font-serif text-[18px] text-foreground font-normal mb-4 pb-3 border-b border-glass-border flex items-center gap-3">
            <span className="w-7 h-7 rounded-lg bg-accent/15 border border-accent/25 flex items-center justify-center text-[11px] font-bold text-accent">03</span>
            Recent Articles
          </h2>
          <div className="flex flex-col gap-2.5 mt-2">
            {recentPosts.map(([slug, post]) => (
              <Link
                key={slug}
                href={`/blog/${slug}`}
                className="flex items-center gap-3 p-3.5 rounded-xl bg-glass-bg border border-glass-border hover:border-accent/25 transition-all duration-300 no-underline group"
              >
                <span className="text-[10px] font-bold text-accent bg-accent/10 border border-accent/20 px-2.5 py-0.5 rounded-md whitespace-nowrap">
                  {post.category}
                </span>
                <span className="text-[13px] font-semibold text-foreground/80 group-hover:text-foreground transition-colors truncate">
                  {post.title.replace(/ \| .*$/, "").replace(/ — .*$/, "")}
                </span>
                <ChevronRight size={12} className="text-foreground/20 ml-auto flex-shrink-0" />
              </Link>
            ))}
          </div>
        </section>

        {/* Contact CTA */}
        <section className="glass p-8 rounded-[20px] border border-accent/20 bg-accent/[0.03]">
          <h2 className="font-serif text-[18px] text-foreground font-normal mb-4 pb-3 border-b border-glass-border flex items-center gap-3">
            <span className="w-7 h-7 rounded-lg bg-accent/15 border border-accent/25 flex items-center justify-center text-[11px] font-bold text-accent">04</span>
            Get in Touch
          </h2>
          <p className="text-[14px] text-foreground/60 leading-[1.8] mb-3">
            Want to work together or have a question about digital marketing? I&apos;d love to hear from you.
          </p>
          <p className="text-[14px] text-foreground/60">📧 Email: <a href={`mailto:${SITE.email}`} className="text-accent hover:underline">{SITE.email}</a></p>
          <p className="text-[14px] text-foreground/60">📱 WhatsApp: <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">{SITE.phone}</a></p>
          <p className="text-[14px] text-foreground/60">📍 Location: {SITE.address.city}, {SITE.address.region}, Pakistan 🇵🇰</p>
        </section>

        <div>
          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-foreground/40 hover:text-accent transition-colors"
          >
            <ArrowLeft size={13} />
            <span>Back to About</span>
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
