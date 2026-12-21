import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import HeroMotionLab from "../../components/HeroMotionLab";
import StudioVideoPlayer from "../../components/StudioVideoPlayer";
import MotionStudioAccordion from "../../components/MotionStudioAccordion";
import MotionStudioIntroController, {
  ReplayIntroButton,
} from "../../components/MotionStudioIntroController";
import { MOTION_PROJECTS } from "../../data/motionProjects";
import {
  buildBreadcrumbSchema,
  buildServiceSchema,
  buildVideoObjectSchema,
  JsonLd,
} from "../../components/seo/JsonLd";
import { SITE_CONFIG } from "../../lib/siteConfig";

const MOTION_STUDIO_FAQS = [
  {
    question: "How does NEXAMOTION (NexaGrowth Motion Studio) create product launch videos?",
    answer:
      "Every film follows a four-stage deterministic workflow: (1) Creative brief and brand-token alignment, (2) 6-panel visual storyboard contact sheet, (3) native vector UI/typography animation with calibrated cubic-bezier easing, and (4) frame-level QA before delivering 16:9 and 9:16 video masters.",
  },
  {
    question: "Are the featured Motion Studio videos real client campaigns or concept films?",
    answer:
      "FLOWTASK and PulseSync 2.0 are self-initiated concept films produced in-house to demonstrate our 2D/2.5D SaaS launch craft, and NexaGrowth Brand Reveal is our own agency identity film. We never present concept work as commissioned client case studies.",
  },
  {
    question: "What video formats and aspect ratios are delivered for SaaS launches?",
    answer:
      "We deliver 1920x1080 widescreen (16:9) 30 FPS masters for websites, Product Hunt, and YouTube alongside optional 1080x1920 vertical (9:16) social adaptations and custom high-contrast poster frames.",
  },
  {
    question: "Which countries does NexaGrowth Motion Studio work with?",
    answer:
      "NEXAMOTION operates remotely from Pakistan with async milestone reviews for SaaS startups, software teams, and digital brands across the United States, United Kingdom, Canada, UAE, and Pakistan.",
  },
];

export const metadata: Metadata = {
  title: "NEXAMOTION — Motion Studio for SaaS Launch Films & UI Animation",
  description:
    "NEXAMOTION is NexaGrowth's motion design division crafting bespoke 2D SaaS product launch videos, UI animations, brand identity reveals, and 9:16 social video ads.",
  alternates: {
    canonical: `${SITE_CONFIG.brand.domain}/motion-studio`,
  },
  openGraph: {
    title: "NEXAMOTION — Motion Studio by NexaGrowth",
    description:
      "Specialist motion production division crafting bespoke SaaS launch films, UI animations, and brand identity reveals.",
    url: `${SITE_CONFIG.brand.domain}/motion-studio`,
    images: [
      {
        url: "/motion-studio/thumbnails/flowtask_thumb.png",
        width: 1920,
        height: 1080,
        alt: "FLOWTASK SaaS Product Motion Film — NEXAMOTION by NexaGrowth",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NEXAMOTION — Motion Studio by NexaGrowth",
    description:
      "Bespoke 2D SaaS product launch films, UI motion design, and brand identity reveals built in-house.",
    images: ["/motion-studio/thumbnails/flowtask_thumb.png"],
  },
};

export default function MotionStudioPage() {
  const [flowtask, pulsesync, brandReveal] = MOTION_PROJECTS;

  const breadcrumbs = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Motion Studio", path: "/motion-studio" },
  ]);

  const studioServiceSchema = buildServiceSchema({
    name: "NEXAMOTION — SaaS Product Motion & Brand Animation",
    serviceType: "Motion Design & SaaS Product Launch Video Production",
    description:
      "Bespoke 2D/2.5D SaaS product launch videos, UI animations, brand identity films, and vertical 9:16 social video adaptations.",
    path: "/motion-studio",
  });

  const videoSchemas = MOTION_PROJECTS.map((project) =>
    buildVideoObjectSchema({
      name: `${project.title} — ${project.subtitle} (${project.classification})`,
      description: `${project.summary} Produced by NEXAMOTION, the Motion Studio division of NexaGrowth.`,
      thumbnailPath: project.posterUrl,
      contentPath: project.videoUrl,
      pagePath: `/motion-studio/${project.slug}`,
      durationIso: `PT${project.duration.replace(/[^0-9]/g, "")}S`,
      uploadDate: "2026-12-21",
    })
  );

  return (
    <div className="relative z-10 min-h-screen flex flex-col bg-background text-foreground">
      <MotionStudioIntroController />
      <Navigation activeRoute="motion-studio" />
      <JsonLd data={breadcrumbs} />
      <JsonLd data={studioServiceSchema} />
      {videoSchemas.map((schema) => (
        <JsonLd key={schema.embedUrl} data={schema} />
      ))}

      <main id="main-content" className="flex-1 relative z-20">
        <section className="border-b border-glass-border pt-12 md:pt-20">
          <div className="mx-auto max-w-[1320px] px-5 md:px-10 pb-14 md:pb-20 grid grid-cols-1 lg:grid-cols-[1.3fr_0.95fr] gap-10 lg:gap-16 items-end">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-6 fade-rise-eyebrow">
                <p className="editorial-mono text-text-muted flex items-center gap-2.5 m-0">
                  <span className="w-2 h-2 rounded-full bg-[#E63B19] inline-block" aria-hidden="true" />
                  NEXAMOTION · MOTION STUDIO BY NEXAGROWTH
                </p>
              </div>

              <h1 className="text-[44px] sm:text-[62px] lg:text-[84px] font-semibold leading-[0.98] tracking-[-0.035em] text-foreground mb-8 fade-rise-headline">
                Software moves fast.{" "}
                <br />
                Most launches{" "}
                <br />
                still <em className="editorial-serif-italic text-[#E63B19]">sit still.</em>
              </h1>

              <p className="text-[16px] md:text-[18px] text-text-muted leading-relaxed max-w-[560px] mb-9 fade-rise-subheadline">
                NEXAMOTION is NexaGrowth&apos;s specialist motion production division for software companies,
                startups, and digital brands—crafting bespoke 2D product launch films, UI animations,
                and architectural brand reveals without stock templates or AI-garbled typography.
              </p>

              <div className="flex flex-wrap items-center gap-4 fade-rise-ctas">
                <a
                  href="#featured-films"
                  className="inline-flex items-center gap-3 bg-foreground text-background px-6 py-3.5 text-[14px] font-semibold hover:bg-[#E63B19] hover:text-white transition-colors"
                >
                  <span>Watch Featured Films</span>
                  <ArrowDown size={15} />
                </a>
                <Link
                  href="/contact"
                  className="text-[14px] font-semibold text-foreground pb-1 border-b border-foreground hover:text-[#E63B19] hover:border-[#E63B19] transition-colors"
                >
                  Commission a Film ↗
                </Link>
                <ReplayIntroButton />
              </div>
            </div>

            <HeroMotionLab title="NEXAMOTION // MOTION_LAB" />
          </div>

          <div className="border-t border-glass-border">
            <div className="mx-auto max-w-[1320px] px-5 md:px-10 py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 editorial-mono text-text-muted">
              <span>03 VERIFIED V2 MOTION FILMS</span>
              <span>16:9 &amp; 9:16 MASTER EXPORTS</span>
              <span>100% NATIVE VECTOR TYPOGRAPHY</span>
              <span>PART OF NEXAGROWTH.XYZ</span>
            </div>
          </div>
        </section>

        <section id="featured-films" className="bg-[#0E0E0D] text-[#F2EFE9] border-b border-white/10">
          <div className="mx-auto max-w-[1320px] px-5 md:px-10 py-16 md:py-24">
            <p className="editorial-mono text-[#E63B19] mb-4">01 / FEATURED FILMS</p>
            <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] gap-8 items-end">
              <h2 className="text-[34px] sm:text-[48px] md:text-[58px] font-semibold leading-[1.03] tracking-[-0.03em]">
                Three films. Three distinct <em className="editorial-serif-italic">visual systems.</em>
              </h2>
              <p className="text-[15px] text-[#A19D93] leading-relaxed">
                Every film below is a real exported 30 FPS master rendered in-house. Self-initiated
                concept films are clearly labeled and never presented as commissioned client work.
              </p>
            </div>
          </div>
        </section>

        <article className="bg-[#0E0E0D] text-[#F2EFE9] py-14 md:py-20">
          <div className="mx-auto max-w-[1320px] px-5 md:px-10">
            <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
              <div className="flex flex-wrap items-baseline gap-4">
                <span className="editorial-mono text-[#E63B19]">{flowtask.index}</span>
                <h3 className="text-3xl md:text-4xl font-semibold tracking-tight">{flowtask.title}</h3>
                <span className="editorial-mono text-[#A19D93] border border-white/15 px-2.5 py-1">
                  {flowtask.classification}
                </span>
              </div>
              <Link
                href={`/motion-studio/${flowtask.slug}`}
                className="editorial-mono text-[#E63B19] hover:text-[#F2EFE9] transition-colors inline-flex items-center gap-1"
              >
                <span>FULL FILM BREAKDOWN</span>
                <ArrowUpRight size={13} />
              </Link>
            </div>

            <StudioVideoPlayer
              src={flowtask.videoUrl}
              verticalSrc={flowtask.verticalVideoUrl}
              poster={flowtask.posterUrl}
              label={`${flowtask.title} — ${flowtask.subtitle}`}
              durationLabel={flowtask.duration}
              showRatioSwitcher
            />

            <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr_1fr] gap-8 pt-8 mt-8 border-t border-white/15">
              <div>
                <span className="editorial-mono text-[#A19D93] block mb-2.5">CREATIVE CONCEPT</span>
                <p className="text-[15px] text-[#D4D0C8] leading-relaxed">{flowtask.concept}</p>
              </div>
              <div>
                <span className="editorial-mono text-[#A19D93] block mb-2.5">MOTION APPROACH</span>
                <p className="text-[15px] text-[#D4D0C8] leading-relaxed">{flowtask.motionApproach}</p>
              </div>
              <div className="editorial-mono">
                <span className="text-[#A19D93] block mb-2.5">SPECIFICATIONS</span>
                <ul className="flex flex-col gap-2.5">
                  <li className="flex justify-between pb-2 border-b border-white/10">
                    <span className="text-[#A19D93]">CLASSIFICATION</span>
                    <span>Concept Film</span>
                  </li>
                  <li className="flex justify-between pb-2 border-b border-white/10">
                    <span className="text-[#A19D93]">DURATION</span>
                    <span>{flowtask.duration} ({flowtask.frames}f)</span>
                  </li>
                  <li className="flex justify-between pb-2 border-b border-white/10">
                    <span className="text-[#A19D93]">FORMAT</span>
                    <span>{flowtask.format}</span>
                  </li>
                  <li className="flex justify-between pb-2 border-b border-white/10">
                    <span className="text-[#A19D93]">RATIOS</span>
                    <span>16:9 &amp; 9:16</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </article>

        <article className="bg-[#F2EFE9] text-[#111110] py-20 md:py-28 border-y border-black/15">
          <div className="mx-auto max-w-[1320px] px-5 md:px-10 grid grid-cols-1 lg:grid-cols-[0.85fr_1.25fr] gap-10 lg:gap-16 items-center">
            <div>
              <span className="editorial-mono text-[#E63B19] block mb-3">
                {pulsesync.index} · {pulsesync.subtitle}
              </span>
              <h3 className="text-4xl md:text-5xl font-semibold tracking-tight mb-3">
                PulseSync <em className="editorial-serif-italic">2.0</em>
              </h3>
              <span className="inline-block editorial-mono border border-black/20 px-2.5 py-1 text-[#5A5750] mb-6">
                {pulsesync.classification}
              </span>
              <p className="text-[15.5px] text-[#5A5750] leading-relaxed mb-7">{pulsesync.concept}</p>

              <dl className="grid grid-cols-2 gap-4 py-5 border-y border-black/15 editorial-mono mb-6">
                <div>
                  <dt className="text-[#5A5750] mb-1">DURATION</dt>
                  <dd className="text-[#111110] font-semibold">{pulsesync.duration} · 30 FPS</dd>
                </div>
                <div>
                  <dt className="text-[#5A5750] mb-1">RESOLUTION</dt>
                  <dd className="text-[#111110] font-semibold">{pulsesync.resolution}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-[#5A5750] mb-1">MOTION APPROACH</dt>
                  <dd className="text-[#111110] normal-case tracking-normal text-[13px] font-sans">
                    {pulsesync.motionApproach}
                  </dd>
                </div>
              </dl>

              <Link
                href={`/motion-studio/${pulsesync.slug}`}
                className="editorial-mono text-[#111110] pb-1 border-b border-[#111110] hover:text-[#E63B19] hover:border-[#E63B19] transition-colors inline-flex items-center gap-1.5"
              >
                <span>INSPECT SHOT-BY-SHOT BREAKDOWN</span>
                <ArrowUpRight size={13} />
              </Link>
            </div>

            <StudioVideoPlayer
              src={pulsesync.videoUrl}
              poster={pulsesync.posterUrl}
              label={`${pulsesync.title} — ${pulsesync.subtitle}`}
              durationLabel={pulsesync.duration}
              lightTheme
            />
          </div>
        </article>

        <article className="bg-[#0E0E0D] text-[#F2EFE9] py-20 md:py-28">
          <div className="mx-auto max-w-[1320px] px-5 md:px-10 grid grid-cols-1 lg:grid-cols-[0.72fr_1.35fr] gap-10 lg:gap-14 items-start">
            <div>
              <span className="editorial-mono text-[#E63B19] block mb-3">
                {brandReveal.index} · {brandReveal.classification}
              </span>
              <h3 className="text-4xl md:text-5xl font-semibold tracking-tight leading-[1.04] mb-5">
                NexaGrowth <em className="editorial-serif-italic">Brand Reveal</em>
              </h3>
              <p className="text-[15px] text-[#A19D93] leading-relaxed mb-7">{brandReveal.concept}</p>

              <div className="border-t border-white/15 editorial-mono mb-6">
                <div className="flex justify-between py-3 border-b border-white/15">
                  <span className="text-[#A19D93]">DURATION</span>
                  <span>{brandReveal.duration} ({brandReveal.frames} Frames)</span>
                </div>
                <div className="flex justify-between py-3 border-b border-white/15">
                  <span className="text-[#A19D93]">RESOLUTION</span>
                  <span>{brandReveal.resolution}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-white/15">
                  <span className="text-[#A19D93]">STYLE</span>
                  <span>Diagonal Slash · Polarity</span>
                </div>
              </div>

              <Link
                href={`/motion-studio/${brandReveal.slug}`}
                className="editorial-mono text-[#E63B19] hover:text-[#F2EFE9] transition-colors inline-flex items-center gap-1.5"
              >
                <span>VIEW IDENTITY FILM NOTES</span>
                <ArrowUpRight size={13} />
              </Link>
            </div>

            <StudioVideoPlayer
              src={brandReveal.videoUrl}
              poster={brandReveal.posterUrl}
              label={`${brandReveal.title} — ${brandReveal.subtitle}`}
              durationLabel={brandReveal.duration}
            />
          </div>
        </article>

        <section className="py-20 md:py-28 border-b border-glass-border">
          <div className="mx-auto max-w-[1320px] px-5 md:px-10">
            <p className="editorial-mono text-accent mb-4">02 / MOTION SERVICES</p>
            <h2 className="text-4xl md:text-6xl font-semibold tracking-[-0.03em] leading-[1.02] max-w-[920px] mb-4">
              Six motion disciplines for <em className="editorial-serif-italic">product teams &amp; brands.</em>
            </h2>
            <p className="text-[15.5px] text-text-muted max-w-[540px] mb-12 md:ml-24">
              Open any row below to inspect scope, formats, and realistic turnaround windows.
            </p>
            <MotionStudioAccordion />
          </div>
        </section>

        <section className="bg-bg-mid py-20 md:py-28 border-b border-glass-border">
          <div className="mx-auto max-w-[1320px] px-5 md:px-10">
            <p className="editorial-mono text-accent mb-4">03 / PRODUCTION PROCESS</p>
            <div className="grid grid-cols-1 lg:grid-cols-[0.72fr_1.28fr] gap-8 items-end mb-16">
              <p className="text-[15px] text-text-muted leading-relaxed">
                Async-first, milestone-driven, and frame-verified before delivery. Built to integrate
                cleanly with your product launch schedule.
              </p>
              <h2 className="text-4xl md:text-6xl font-semibold tracking-[-0.03em] leading-[1.03]">
                From rough brief to <em className="editorial-serif-italic">verified master.</em>
              </h2>
            </div>

            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t-2 border-accent pt-8">
              {[
                {
                  num: "01 — BRIEF",
                  title: "Core Message & Tokens",
                  desc: "We align on your single product narrative, target viewer, and brand tokens (palette, type, vector mark) within 24 hours.",
                  out: "OUTPUT: CREATIVE BRIEF & SCRIPT",
                },
                {
                  num: "02 — CREATIVE DIRECTION",
                  title: "Storyboard & Contact Sheet",
                  desc: "Before rendering a full sequence, we lock composition, pacing, and keyframe contrast using a 6-panel visual contact sheet.",
                  out: "OUTPUT: APPROVED STORYBOARD",
                },
                {
                  num: "03 — DESIGN & ANIMATION",
                  title: "Vector Craft & Timing",
                  desc: "Every UI frame, headline mask, and transition is built natively as crisp vector geometry with calibrated cubic-bezier easing.",
                  out: "OUTPUT: MOTION CUT + REVISIONS",
                },
                {
                  num: "04 — REVIEW & DELIVERY",
                  title: "Frame QA & Multi-Ratio",
                  desc: "Stream and visual frame QA across opening, middle, and ending beats before delivering 16:9 / 9:16 masters and custom posters.",
                  out: "OUTPUT: VERIFIED MASTERS + POSTERS",
                },
              ].map((step) => (
                <li key={step.num} className="flex flex-col gap-3">
                  <span className="editorial-mono text-accent">{step.num}</span>
                  <h3 className="text-xl font-semibold tracking-tight text-foreground">{step.title}</h3>
                  <p className="text-[14.5px] text-text-muted leading-relaxed">{step.desc}</p>
                  <span className="mt-auto pt-4 border-t border-glass-border editorial-mono text-foreground text-[11px]">
                    {step.out}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="py-16 md:py-20 border-b border-glass-border">
          <div className="mx-auto max-w-[1320px] px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <p className="editorial-mono text-accent mb-3">04 / STUDIO QUESTIONS</p>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.025em] leading-[1.08] mb-4">
                Common questions about <em className="editorial-serif-italic">NEXAMOTION.</em>
              </h2>
              <p className="text-[14.5px] text-text-muted leading-relaxed mb-5">
                Direct answers on production process, deliverables, and how our Motion Studio connects with NexaGrowth&apos;s{" "}
                <Link href="/services/web-development" className="underline hover:text-accent">
                  web engineering
                </Link>{" "}
                and{" "}
                <Link href="/services/creative-content" className="underline hover:text-accent">
                  creative production
                </Link>{" "}
                practices.
              </p>
            </div>
            <div className="lg:col-span-8 divide-y divide-glass-border border-y border-glass-border">
              {MOTION_STUDIO_FAQS.map((item) => (
                <details key={item.question} className="group py-5">
                  <summary className="cursor-pointer text-[16px] font-medium text-foreground flex items-center justify-between gap-4 list-none [&::-webkit-details-marker]:hidden">
                    <span>{item.question}</span>
                    <span className="editorial-mono text-accent shrink-0 group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="mt-3 mb-0 text-[14.5px] text-text-muted leading-relaxed">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#0E0E0D] text-[#F2EFE9] py-20 md:py-28">
          <div className="mx-auto max-w-[1320px] px-5 md:px-10">
            <span className="editorial-mono text-[#E63B19] block mb-4">05 / START A MOTION PROJECT</span>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-semibold tracking-[-0.035em] leading-[1.0] max-w-[900px] mb-6">
              Need a launch film or UI animation for your <em className="editorial-serif-italic text-[#E63B19]">next release?</em>
            </h2>
            <p className="text-[16px] text-[#A19D93] max-w-[600px] leading-relaxed mb-9">
              Share your product link, launch window, and target aspect ratios through our primary inquiry
              system. Founder Rana Talha Majid responds personally within 24 hours.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 bg-[#E63B19] hover:bg-[#CC3112] text-[#F2EFE9] px-7 py-4 text-[14.5px] font-semibold transition-colors"
              >
                <span>Start a Motion Project</span>
                <ArrowUpRight size={16} />
              </Link>
              <a
                href={SITE_CONFIG.contact.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 border border-white/25 hover:border-white text-[#F2EFE9] px-7 py-4 text-[14.5px] font-medium transition-colors"
              >
                <span>WhatsApp Direct ({SITE_CONFIG.contact.whatsapp.label})</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
