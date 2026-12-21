import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, ChevronRight, Clock } from "lucide-react";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import Services from "../components/Services";
import Portfolio from "../components/Portfolio";
import Trust from "../components/Trust";
import HomeInteractive from "../components/HomeInteractive";
import PricingPreview from "../components/PricingPreview";
import Testimonials from "../components/Testimonials";
import TechStack from "../components/TechStack";
import ContactForm from "../components/ContactForm";
import HeroVisualStage from "../components/HeroVisualStage";
import {
  MotionReveal,
  StaggerGrid,
  StaggerItem,
  Tilt3DCard,
  MagneticAction,
} from "../components/MotionPrimitives";
import { JsonLd, buildFaqSchema } from "../components/seo/JsonLd";
import { SITE_CONFIG } from "../lib/siteConfig";

export const metadata: Metadata = {
  title: "NexaGrowth — Web Engineering, AI Automation & Technical SEO",
  description:
    "Custom Next.js websites, SaaS software engineering, guarded AI automation, Shopify storefronts, technical SEO, and Motion Studio films for global and Pakistan teams.",
  alternates: {
    canonical: `${SITE_CONFIG.brand.domain}/`,
  },
  openGraph: {
    title: "NexaGrowth — Web Engineering, AI Automation & Technical SEO",
    description:
      "Custom Next.js websites, SaaS platforms, human-gated AI workflows, Shopify storefronts, technical SEO, and Motion Studio product films.",
    url: `${SITE_CONFIG.brand.domain}/`,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "NexaGrowth — Web Engineering, AI Automation, Technical SEO & Motion Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NexaGrowth — Web Engineering, AI Automation & Technical SEO",
    description:
      "Custom Next.js websites, SaaS engineering, guarded AI workflows, technical SEO, and Motion Studio launch films.",
    images: ["/opengraph-image"],
  },
};

const HOME_FAQS = [
  {
    question: "What does NexaGrowth do and what services do you offer?",
    answer:
      "NexaGrowth is an independent digital engineering, technical SEO, and creative technology studio based in Pakistan. We build custom Next.js websites, full-stack SaaS software, Shopify storefronts, human-gated AI workflow automations, technical SEO architectures, and SaaS product launch videos through our NEXAMOTION Motion Studio division.",
  },
  {
    question: "Does NexaGrowth build custom SaaS applications and business software?",
    answer:
      "Yes. We engineer custom React and Next.js web applications, internal dashboards, PostgreSQL/MongoDB-backed platforms, and REST APIs with clean TypeScript codebases and full repository ownership.",
  },
  {
    question: "What is included in a technical SEO and AI automation project?",
    answer:
      "Technical SEO engagements cover crawlability, canonical URL architecture, dynamic XML sitemaps, structured JSON-LD data, Core Web Vitals optimization, and topical internal linking. AI automation engagements connect your forms, CRM, and knowledge bases with deterministic validation and explicit human approval gates.",
  },
  {
    question: "How does NexaGrowth Motion Studio (NEXAMOTION) create product videos?",
    answer:
      "Our Motion Studio follows a structured 4-stage workflow—creative brief, 6-panel storyboard contact sheet, native vector UI and typography animation, and frame-level QA—delivering 16:9 widescreen and 9:16 vertical launch films without stock templates.",
  },
  {
    question: "What is the typical project delivery process?",
    answer:
      "Every engagement runs through four transparent milestones: Discover (audit workflows and technical baseline), Design (architecture, permissions, and visual direction), Build & Integrate (production code with cross-device QA), and Monitor & Improve (post-launch speed and search health reviews).",
  },
  {
    question: "Which countries does NexaGrowth serve?",
    answer:
      "Our engineering team is based in Pakistan and delivers remotely with direct engineer communication for founders and teams across the United States, United Kingdom, Canada, UAE, and Pakistan.",
  },
  {
    question: "Are NexaGrowth's 50+ browser tools free and secure?",
    answer:
      "Yes. All 50+ browser utilities run locally on your device with no signup or fees, and every web platform we ship includes strict CSP and OWASP security headers with zero hardcoded secrets.",
  },
];

const FEATURED_ARTICLES = [
  {
    title: "Digital Marketing Strategies in Pakistan 2026",
    desc: "Practical tactics for technical SEO, paid search, content architecture, and conversion tracking.",
    cat: "Strategy",
    time: "10 min read",
    href: "/blog/digital-marketing-strategies-pakistan-2026",
  },
  {
    title: "What Is Growth Marketing in Pakistan?",
    desc: "How acquisition, activation, retention, and organic search connect into measurable growth loops.",
    cat: "Growth",
    time: "8 min read",
    href: "/blog/what-is-growth-marketing-pakistan-2026",
  },
  {
    title: "How to Choose a Digital Marketing Agency",
    desc: "Concrete questions, red flags, and technical verification criteria before signing a retainer.",
    cat: "Guide",
    time: "7 min read",
    href: "/blog/how-to-choose-digital-marketing-agency-pakistan-2026",
  },
  {
    title: "SEO vs Paid Ads: Which Is Better?",
    desc: "Compare ramp speed, unit economics, and compounding returns to allocate acquisition budgets cleanly.",
    cat: "SEO",
    time: "9 min read",
    href: "/blog/seo-vs-paid-ads-pakistan-2026",
  },
];

const CASE_NOTES = [
  {
    index: "01",
    title: "LuxeVibe Fashion: Restructuring paid acquisition from boosted posts to conversion funnels",
    category: "E-commerce · Paid funnels",
    summary:
      "Replaced untargeted post boosts (1.4x ROAS on PKR 50,000 spend) with structured product landing pages, conversion tracking, and retargeting campaigns.",
    metrics: [
      { value: "+280%", label: "ROAS vs baseline" },
      { value: "PKR 550K", label: "Monthly revenue" },
      { value: "-42%", label: "Cost per order" },
    ],
  },
  {
    index: "02",
    title: "Multi-branch Karachi restaurant group: Local search and Google Maps recovery",
    category: "Local SEO · Short-form video",
    summary:
      "Standardized Google Business profiles across three branches, structured local schema markup, and launched consistent short-form menu coverage.",
    metrics: [
      { value: "+45%", label: "Walk-in lift (60d)" },
      { value: "320+", label: "Google reviews" },
      { value: "Top 3", label: "Local pack placement" },
    ],
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <JsonLd data={buildFaqSchema(HOME_FAQS)} />
      <Navigation activeRoute="home" />

      <main id="main-content" className="w-full flex-1">
        {/* ── 01 · AVIONICS HERO (Asymmetric Split: Stark Copy + Coded Engineering Console) ── */}
        <section
          className="band-avionics w-full border-b border-[var(--band-border)]"
          aria-labelledby="hero-heading"
        >
          <div className="mx-auto max-w-[1320px] px-5 md:px-8 py-16 md:py-24 lg:py-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left: Calm, Specific Headline + Two Crisp Magnetic Actions */}
              <div className="lg:col-span-7 flex flex-col items-start">
                <div className="fade-rise-eyebrow inline-flex items-center gap-2 font-mono text-[12px] text-[var(--band-subtle)] mb-6">
                  <span className="w-2 h-2 rounded-full bg-[var(--band-accent)]" aria-hidden="true" />
                  <span>Web engineering · AI workflows · Technical SEO</span>
                </div>

                <h1
                  id="hero-heading"
                  className="fade-rise-headline font-sans text-[40px] sm:text-[54px] lg:text-[62px] font-medium leading-[1.04] tracking-[-0.03em] text-[var(--band-fg)] mb-6 max-w-[16ch]"
                >
                  Custom web software, guarded AI workflows, and technical SEO
                </h1>

                <p className="fade-rise-subheadline text-[16px] sm:text-[17.5px] text-[var(--band-muted)] leading-[1.6] max-w-[54ch] mb-9">
                  NexaGrowth engineers server-rendered Next.js websites, custom SaaS applications, Shopify storefronts, and human-approved AI automations for teams across the USA, UK, Canada, UAE, and Pakistan.
                </p>

                <div className="fade-rise-ctas flex flex-wrap items-center gap-3 mb-10">
                  <MagneticAction strength={0.28} maxPull={16}>
                    <a
                      href="#contact"
                      className="btn-motion group inline-flex items-center justify-center gap-2.5 h-11 px-5 rounded-[4px] bg-[var(--band-btn-bg)] text-[var(--band-btn-fg)] text-[14px] font-semibold shadow-[0_10px_28px_-10px_rgba(232,104,44,0.65)] hover:shadow-[0_14px_34px_-10px_rgba(232,104,44,0.85)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--band-accent)]"
                    >
                      <span>Request diagnostic audit</span>
                      <ArrowRight
                        size={15}
                        strokeWidth={1.8}
                        className="transition-transform duration-200 ease-out group-hover:translate-x-1.5"
                      />
                    </a>
                  </MagneticAction>

                  <MagneticAction strength={0.14} maxPull={10}>
                    <Link
                      href="/work"
                      className="btn-motion group inline-flex items-center justify-center gap-2 h-11 px-5 rounded-[4px] glass-avionics border border-[var(--band-border-strong)] text-[var(--band-fg)] text-[14px] font-medium hover:border-[var(--band-accent)]"
                    >
                      <span>Inspect verified work</span>
                      <ArrowUpRight
                        size={15}
                        strokeWidth={1.5}
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  </MagneticAction>
                </div>

                <StaggerGrid className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 border-t border-[var(--band-border)] w-full max-w-[540px]">
                  {[
                    { label: "PageSpeed target", value: "95+" },
                    { label: "Free tools hub", value: "50+" },
                    { label: "Delivery regions", value: "05" },
                  ].map((stat) => (
                    <StaggerItem
                      key={stat.label}
                      className="glass-avionics hover-lift rounded-[6px] border border-[var(--band-border)] hover:border-[var(--band-accent)]/50 px-3.5 py-3"
                    >
                      <div className="font-mono text-[11px] text-[var(--band-subtle)]">{stat.label}</div>
                      <div className="font-mono text-[20px] font-medium text-[var(--band-fg)] tabular-nums mt-1">
                        {stat.value}
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerGrid>
              </div>

              {/* Right: Interactive 3D Architectural Glass Showcase */}
              <div className="lg:col-span-5">
                <HeroVisualStage />
              </div>
            </div>
          </div>
        </section>

        {/* ── 02 · FIELD GUIDE: Services & Signature Tactile Print Pillars ── */}
        <Services />

        {/* ── 03 · AVIONICS: Verified Portfolio Instrument Deck ── */}
        <Portfolio />

        {/* ── 04 · NOTEBOOK: Working Notes, 4-Stage Methodology & Industries ── */}
        <Trust />

        {/* ── 05 · FIELD GUIDE: Global Markets & 50+ Free Browser Tools ── */}
        <HomeInteractive />

        {/* ── 06 · NOTEBOOK: Founder Note, Case Records, Journal & FAQ ── */}
        <section
          id="about"
          className="band-notebook w-full py-20 md:py-28 border-t border-[var(--band-border)]"
          aria-labelledby="founder-heading"
        >
          <div className="w-full max-w-[1320px] mx-auto px-5 md:px-8">
            {/* Founder Editorial Note with 3D Tilting Portrait Frame & Motion Reveal */}
            <MotionReveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-[var(--band-border)] items-center">
                <div className="lg:col-span-4">
                  <Tilt3DCard
                    maxTilt={7}
                    sheenTone="light"
                    className="glass-notebook border border-[var(--band-border)] hover:border-[var(--band-accent)]/50 rounded-[10px] p-3 max-w-[320px]"
                  >
                    <div className="relative aspect-[4/4] w-full overflow-hidden rounded-[6px] bg-[var(--band-raised)]">
                      <Image
                        src="/founder-talha.jpg"
                        alt="Rana Muhammad Talha Majid, Founder of NexaGrowth"
                        fill
                        sizes="(max-width: 1024px) 320px, 300px"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="pt-3 px-1 flex items-center justify-between gap-2">
                      <span className="text-[13px] font-medium text-[var(--band-fg)]">
                        Rana Talha Majid
                      </span>
                      <span className="font-mono text-[11px] text-[var(--band-subtle)]">
                        Founder
                      </span>
                    </div>
                  </Tilt3DCard>
                </div>

                <div className="lg:col-span-8">
                  <div className="font-mono text-[12px] text-[var(--band-subtle)] mb-3">
                    Founder&apos;s note
                  </div>
                  <h2
                    id="founder-heading"
                    className="font-serif text-[34px] sm:text-[42px] font-normal leading-[1.1] tracking-[-0.02em] text-[var(--band-fg)] mb-5"
                  >
                    Direct engineering ownership without agency layers
                  </h2>
                  <p className="font-serif text-[20px] sm:text-[22px] leading-[1.45] text-[var(--band-fg)] mb-6 max-w-3xl">
                    &ldquo;Slow templates and disconnected ad campaigns drain growth budgets. We build modular Next.js platforms, structured databases, and grounded AI workflows that turn search demand into qualified conversations.&rdquo;
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <MagneticAction strength={0.12}>
                      <Link
                        href="/about"
                        className="btn-motion group inline-flex items-center gap-1.5 h-10 px-4 rounded-[6px] bg-[var(--band-btn-bg)] text-[var(--band-btn-fg)] text-[13px] font-medium"
                      >
                        <span>Read full story</span>
                        <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-200 group-hover:translate-x-1" />
                      </Link>
                    </MagneticAction>
                    <a
                      href={SITE_CONFIG.founder.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-motion group inline-flex items-center gap-1.5 h-10 px-4 rounded-[6px] glass-notebook border border-[var(--band-border-strong)] text-[var(--band-fg)] text-[13px] font-medium hover:border-[var(--band-accent)]"
                    >
                      <span>LinkedIn profile</span>
                      <ArrowUpRight size={14} strokeWidth={1.5} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>
              </div>
            </MotionReveal>

            {/* Case Records */}
            <div id="case-studies" className="py-16 border-b border-[var(--band-border)]">
              <MotionReveal>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                  <div>
                    <div className="font-mono text-[12px] text-[var(--band-subtle)] mb-2">
                      Case records
                    </div>
                    <h2 className="font-serif text-[32px] sm:text-[40px] font-normal text-[var(--band-fg)] m-0">
                      Documented engagement snapshots
                    </h2>
                  </div>
                  <Link
                    href="/work"
                    className="group inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--band-accent)] hover:opacity-80"
                  >
                    <span>Inspect all work</span>
                    <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </MotionReveal>

              <StaggerGrid className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {CASE_NOTES.map((cs) => (
                  <StaggerItem key={cs.index} className="h-full">
                    <Tilt3DCard
                      maxTilt={5}
                      sheenTone="light"
                      className="glass-notebook border border-[var(--band-border)] hover:border-[var(--band-border-strong)] rounded-[10px] p-6 md:p-8"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-[var(--band-border)]">
                          <span className="font-mono text-[12px] text-[var(--band-subtle)] tabular-nums">
                            Case {cs.index}
                          </span>
                          <span className="font-mono text-[11.5px] text-[var(--band-accent)]">
                            {cs.category}
                          </span>
                        </div>
                        <h3 className="font-serif text-[24px] font-normal leading-snug text-[var(--band-fg)] mb-3">
                          {cs.title}
                        </h3>
                        <p className="text-[14px] text-[var(--band-muted)] leading-relaxed m-0 mb-6">
                          {cs.summary}
                        </p>
                      </div>

                      <dl className="grid grid-cols-3 gap-4 pt-5 border-t border-[var(--band-border)] m-0">
                        {cs.metrics.map((m) => (
                          <div key={m.label}>
                            <dd className="m-0 font-serif text-[26px] leading-none text-[var(--band-fg)] tabular-nums">
                              {m.value}
                            </dd>
                            <dt className="text-[11.5px] text-[var(--band-subtle)] mt-1.5">
                              {m.label}
                            </dt>
                          </div>
                        ))}
                      </dl>
                    </Tilt3DCard>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>

            {/* Growth & Technical SEO Journal */}
            <div id="blog" className="py-16 border-b border-[var(--band-border)]">
              <MotionReveal>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                  <div>
                    <div className="font-mono text-[12px] text-[var(--band-subtle)] mb-2">
                      Growth journal
                    </div>
                    <h2 className="font-serif text-[32px] sm:text-[40px] font-normal text-[var(--band-fg)] m-0">
                      Recent SEO and engineering notes
                    </h2>
                  </div>
                  <Link
                    href="/blog"
                    className="group inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--band-accent)] hover:opacity-80"
                  >
                    <span>All journal articles</span>
                    <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </MotionReveal>

              <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {FEATURED_ARTICLES.map((post) => (
                  <StaggerItem key={post.href} className="h-full">
                    <Tilt3DCard
                      maxTilt={5.5}
                      sheenTone="light"
                      className="glass-notebook border border-[var(--band-border)] hover:border-[var(--band-accent)]/50 rounded-[10px] p-5"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <span className="font-mono text-[11px] text-[var(--band-accent)]">
                            {post.cat}
                          </span>
                          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--band-subtle)]">
                            <Clock size={11} strokeWidth={1.5} aria-hidden="true" />
                            <span>{post.time}</span>
                          </span>
                        </div>
                        <h3 className="font-serif text-[20px] font-normal leading-snug text-[var(--band-fg)] mb-2">
                          <Link href={post.href} className="hover:text-[var(--band-accent)] transition-colors">
                            {post.title}
                          </Link>
                        </h3>
                        <p className="text-[13px] text-[var(--band-muted)] leading-relaxed m-0 mb-5">
                          {post.desc}
                        </p>
                      </div>
                      <Link
                        href={post.href}
                        className="group/link inline-flex items-center gap-1 text-[13px] font-medium text-[var(--band-fg)] hover:text-[var(--band-accent)] transition-colors"
                      >
                        <span>Read article</span>
                        <ArrowRight size={13} strokeWidth={1.5} className="transition-transform duration-200 group-hover/link:translate-x-1" />
                      </Link>
                    </Tilt3DCard>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>

            {/* FAQ Section (Paired with FAQPage JSON-LD above) */}
            <MotionReveal>
              <div id="faq" className="pt-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                  <div className="lg:col-span-4">
                    <div className="font-mono text-[12px] text-[var(--band-subtle)] mb-2">
                      Common questions
                    </div>
                    <h2 className="font-serif text-[32px] sm:text-[38px] font-normal leading-[1.1] text-[var(--band-fg)] mb-4">
                      Frequently asked questions
                    </h2>
                    <p className="text-[14px] text-[var(--band-muted)] leading-relaxed mb-5">
                      Straight answers on our free utilities, remote engineering engagements, and security practices.
                    </p>
                    <Link
                      href="/faq"
                      className="group inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--band-accent)] hover:opacity-80"
                    >
                      <span>Browse full FAQ</span>
                      <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>

                  <div className="lg:col-span-8 flex flex-col divide-y divide-[var(--band-border)] border-y border-[var(--band-border)]">
                    {HOME_FAQS.map((faq) => (
                      <details
                        key={faq.question}
                        className="group py-5 px-3 -mx-3 rounded-[6px] hover:bg-[var(--band-raised)]/55 transition-colors duration-150"
                      >
                        <summary className="cursor-pointer text-[16px] font-medium text-[var(--band-fg)] flex items-center justify-between gap-4 list-none [&::-webkit-details-marker]:hidden">
                          <span>{faq.question}</span>
                          <ChevronRight
                            size={16}
                            strokeWidth={1.5}
                            className="text-[var(--band-subtle)] group-hover:text-[var(--band-accent)] group-open:rotate-90 transition-transform duration-200 shrink-0"
                            aria-hidden="true"
                          />
                        </summary>
                        <p className="mt-3 mb-0 pr-6 text-[14.5px] text-[var(--band-muted)] leading-relaxed">
                          {faq.answer}
                        </p>
                      </details>
                    ))}
                  </div>
                </div>
              </div>
            </MotionReveal>
          </div>
        </section>

        {/* ── 07 · FIELD GUIDE: Transparent Pricing Tiers ── */}
        <PricingPreview />

        {/* ── 08 · NOTEBOOK: Client Notes & Outcomes ── */}
        <Testimonials />

        {/* ── 09 · AVIONICS: Production Tech Stack Ledger ── */}
        <TechStack />

        {/* ── 10 · AVIONICS: Direct Diagnostic Intake Form ── */}
        <ContactForm />
      </main>

      <Footer />
    </div>
  );
}
