import React from "react";
import type { Metadata } from "next";
import ServiceDetailLayout, {
  type ServiceDetailConfig,
} from "../../../components/services/ServiceDetailLayout";
import { SITE_CONFIG } from "../../../lib/siteConfig";
import { ArchiveFrame } from "../../../components/studio/ArchiveFrame";

export const metadata: Metadata = {
  title: "Creative & Content Production — Video Editing & Short-Form Media",
  description:
    "Commercial video editing, short-form social reels, social media creatives, brand storytelling, and AI-assisted media production workflows.",
  alternates: {
    canonical: `${SITE_CONFIG.brand.domain}/services/creative-content`,
  },
  openGraph: {
    title: "Creative, Video & Motion Production Services | NexaGrowth",
    description:
      "Video editing, short-form content, social media creatives, and brand storytelling aligned with your digital growth strategy.",
    url: `${SITE_CONFIG.brand.domain}/services/creative-content`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "NexaGrowth Creative & Content Production" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Creative, Video & Motion Production Services | NexaGrowth",
    description:
      "Video editing, short-form content, social media creatives, and brand storytelling aligned with your digital growth strategy.",
    images: ["/opengraph-image"],
  },
};

const CONFIG: ServiceDetailConfig = {
  slug: "creative-content",
  breadcrumb: "Creative & Content Production",
  badge: "Video Editing & Brand Storytelling",
  serviceType: "Creative & Content Production",
  layoutVariant: "editorial-ledger",
  customVisual: (
    <div className="grid grid-cols-1 gap-8 border border-[var(--st-rule)] bg-[var(--st-surface)] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
      <div className="space-y-5 lg:col-span-7">
        <p className="font-mono text-[11.5px] text-[var(--st-accent)]">
          Four-beat editorial cut structure
        </p>
        <h2 className="font-serif text-[28px] font-normal leading-[1.12] text-[var(--st-ink)] sm:text-[32px]">
          Pacing and typography designed for attention—not noisy templates.
        </h2>
        <div className="grid grid-cols-1 gap-3 border-t border-[var(--st-rule)] pt-5 sm:grid-cols-2">
          {[
            ["01 · 0–3s Hook", "Immediate visual premise without slow intro logos"],
            ["02 · Demonstration", "Product UI, real workflow proof, and clean callouts"],
            ["03 · Legible Captions", "Safe-zone typography readable on mute in vertical feeds"],
            ["04 · Deliberate Cut", "Tight sound design ending on one unmistakable CTA"],
          ].map(([beat, desc]) => (
            <div key={beat} className="border border-[var(--st-rule)] bg-[var(--st-elevated)] p-3.5">
              <span className="block font-mono text-[11px] text-[var(--st-brass)]">{beat}</span>
              <span className="mt-1 block text-[13px] text-[var(--st-ink-muted)]">{desc}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="lg:col-span-5">
        <ArchiveFrame
          imageSrc="/assets/services/creative-content.webp"
          imageAlt="Creative production and video editing studio visual"
          aspectClass="aspect-[4/3]"
          captionLeft="Premiere Pro + structured motion systems"
          captionRight="Web & social formats"
        />
      </div>
    </div>
  ),
  headline: "Sharp Video Editing and Brand Storytelling Built for",
  headlineItalic: "Modern Feeds.",
  supportingCopy:
    "Strong websites and campaigns need visual communication that holds attention. We deliver disciplined video editing, short-form reels, social creative systems, and AI-assisted media production.",
  primaryCtaLabel: "Start Creative Production",
  contactServiceParam: "Creative & Content Production",
  secondaryCtaLabel: "Explore SEO & Marketing",
  secondaryCtaHref: "/services/seo-digital-marketing",
  principlesTitle: "Creative Production Approach",
  principles: [
    "Pacing, hooks, captions, and sound design edited for viewer retention—not cluttered templates",
    "Consistent visual language aligned with your website and brand identity",
    "Hands-on commercial editing backed by Adobe Premiere Pro and modern AI media tools",
    "Repeatable production formats that keep weekly publishing predictable",
  ],
  honestNote:
    "Portfolio note: Video and creative work samples are shared directly during discovery calls or via our founder's portfolio upon request, rather than displaying unrelated stock placeholders on this page.",
  capabilitiesTitle: "Creative & Content Capabilities",
  capabilitiesSubtitle:
    "From short-form vertical edits to campaign visuals and explainers supporting product launches.",
  capabilities: [
    {
      title: "Commercial & Social Video Editing",
      description:
        "Clean narrative assembly, pacing, motion typography, color grading, and crisp audio polish for web and social.",
    },
    {
      title: "Short-Form Vertical Content",
      description:
        "Reels, YouTube Shorts, and TikTok edits structured around clear visual hooks, readable subtitles, and concise storytelling.",
    },
    {
      title: "Social Media Creatives",
      description:
        "Cohesive static carousels, launch visuals, and channel graphics built from reusable brand templates.",
    },
    {
      title: "Brand Storytelling",
      description:
        "Translate technical products, founder stories, and service value into clear scripts and visual narratives.",
    },
    {
      title: "AI-Assisted Media Workflows",
      description:
        "Accelerate voiceovers, visual concepts, and production iterations using modern generative tools where appropriate.",
    },
    {
      title: "Marketing & Campaign Content",
      description:
        "Creative variations structured to support product launches, landing pages, and digital campaigns.",
    },
  ],
  sectionsTitle: "How Creative Connects to Digital Growth",
  sectionsSubtitle:
    "Content works best when treated as a repeatable system rather than disconnected one-off posts.",
  deepSections: [
    {
      title: "Short-Form Retention Craft",
      summary: "Respect viewer attention within the first three seconds.",
      points: [
        "Clear opening hook and purposeful visual rhythm",
        "Clean, legible typography safe for mobile UI overlays",
        "Balanced audio mixing and pacing without gimmick overload",
      ],
    },
    {
      title: "Brand Consistency Across Channels",
      summary: "Keep your website, LinkedIn, Instagram, and video edits unmistakably unified.",
      points: [
        "Shared typography, color accents, and framing standards",
        "Reusable graphics kits for recurring announcements",
        "Clear formatting across 9:16, 1:1, and 16:9 aspect ratios",
      ],
    },
    {
      title: "Dependable Production Cadence",
      summary: "Structured handoffs from raw footage or briefs to review-ready cuts.",
      points: [
        "Clear scripting and asset intake checklists",
        "Focused revision rounds with timestamped feedback",
        "Organized final exports ready to publish",
      ],
    },
  ],
  stackCategories: [
    {
      label: "Editing & Post-Production",
      items: ["Adobe Premiere Pro", "Motion graphics & kinetic captions", "Color & audio polish"],
    },
    {
      label: "AI-Assisted Media Tools",
      items: ["Runway ML", "ElevenLabs", "Modern generative concept & workflow tools"],
    },
    {
      label: "Formats & Deliverables",
      items: ["9:16 Reels / Shorts / TikTok", "16:9 Web & YouTube cuts", "Social carousels & launch assets"],
    },
  ],
  relatedLinks: [
    { label: "About Our Founder & Background", href: "/about" },
    { label: "SEO & Digital Marketing Services", href: "/services/seo-digital-marketing" },
    { label: "E-commerce & Shopify Services", href: "/services/ecommerce" },
  ],
  faqs: [
    {
      question: "Do we need to provide raw video footage, or can you work from scripts and screen recordings?",
      answer:
        "Both work. We edit client-recorded footage, product demos, screen captures, and founder talking-head clips, and can supplement with structured motion graphics or AI-assisted visuals where fitting.",
    },
    {
      question: "Can we bundle video editing with website or social marketing work?",
      answer:
        "Yes—pairing landing page refreshes with matching short-form product videos keeps messaging consistent from social feed to conversion page.",
    },
    {
      question: "How are revisions handled?",
      answer:
        "Every project scope defines clear draft review milestones and revision rounds upfront so delivery stays fast and predictable.",
    },
  ],
  ctaTitle: "Ready to Upgrade Your Video and Social Creative?",
  ctaDescription:
    "Tell us your content format, publishing cadence, and goals. We will propose a clear production workflow.",
  ctaLabel: "Discuss Creative Production",
};

export default function CreativeContentPage() {
  return <ServiceDetailLayout config={CONFIG} />;
}
