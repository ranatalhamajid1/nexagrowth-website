import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navigation from "../../../components/Navigation";
import Footer from "../../../components/Footer";
import StudioVideoPlayer from "../../../components/StudioVideoPlayer";
import { MOTION_PROJECTS, getMotionProject } from "../../../data/motionProjects";
import {
  buildBreadcrumbSchema,
  buildVideoObjectSchema,
  JsonLd,
} from "../../../components/seo/JsonLd";
import { SITE_CONFIG } from "../../../lib/siteConfig";

export function generateStaticParams() {
  return MOTION_PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getMotionProject(slug);
  if (!project) {
    return {
      title: "Motion Project Not Found | NexaMotion",
      description: "Requested motion studio project could not be found.",
      robots: { index: false, follow: false },
    };
  }
  return {
    title: `${project.title} — ${project.subtitle} | NEXAMOTION`,
    description: project.summary,
    alternates: {
      canonical: `${SITE_CONFIG.brand.domain}/motion-studio/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — ${project.subtitle} | NEXAMOTION`,
      description: project.summary,
      url: `${SITE_CONFIG.brand.domain}/motion-studio/${project.slug}`,
      type: "video.other",
      images: [
        {
          url: project.posterUrl,
          width: 1920,
          height: 1080,
          alt: `${project.title} — ${project.subtitle} poster frame`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — ${project.subtitle} | NEXAMOTION`,
      description: project.summary,
      images: [project.posterUrl],
    },
  };
}

export default async function MotionProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getMotionProject(slug);
  if (!project) notFound();

  const breadcrumbs = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Motion Studio", path: "/motion-studio" },
    { name: project.title, path: `/motion-studio/${project.slug}` },
  ]);

  const videoSchema = buildVideoObjectSchema({
    name: `${project.title} — ${project.subtitle} (${project.classification})`,
    description: `${project.concept} ${project.motionApproach}`,
    thumbnailPath: project.posterUrl,
    contentPath: project.videoUrl,
    pagePath: `/motion-studio/${project.slug}`,
    durationIso: `PT${project.duration.replace(/[^0-9]/g, "")}S`,
    uploadDate: "2026-12-21",
  });

  const otherProjects = MOTION_PROJECTS.filter((p) => p.slug !== project.slug);

  return (
    <div className="relative z-10 min-h-screen flex flex-col bg-background text-foreground">
      <Navigation activeRoute="motion-studio" />
      <JsonLd data={breadcrumbs} />
      <JsonLd data={videoSchema} />

      <main id="main-content" className="flex-1 relative z-20">
        <section className="bg-[#0E0E0D] text-[#F2EFE9] pt-12 pb-16 border-b border-white/10">
          <div className="mx-auto max-w-[1320px] px-5 md:px-10">
            <Link
              href="/motion-studio"
              className="inline-flex items-center gap-2 editorial-mono text-[#A19D93] hover:text-[#F2EFE9] mb-8 transition-colors"
            >
              <ArrowLeft size={14} />
              <span>BACK TO MOTION STUDIO</span>
            </Link>

            <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
              <div>
                <span className="editorial-mono text-[#E63B19] block mb-2">
                  {project.index} · {project.classification}
                </span>
                <h1 className="text-4xl sm:text-6xl font-semibold tracking-[-0.03em]">
                  {project.title}{" "}
                  <em className="editorial-serif-italic font-normal text-[#A19D93]">
                    — {project.subtitle}
                  </em>
                </h1>
              </div>
              <span className="editorial-mono border border-white/20 px-3 py-1.5 text-[#A19D93]">
                {project.format}
              </span>
            </div>

            <StudioVideoPlayer
              src={project.videoUrl}
              verticalSrc={project.verticalVideoUrl}
              poster={project.posterUrl}
              label={`${project.title} — ${project.subtitle}`}
              durationLabel={project.duration}
              showRatioSwitcher={Boolean(project.verticalVideoUrl)}
            />
          </div>
        </section>

        <section className="py-16 md:py-24 border-b border-glass-border">
          <div className="mx-auto max-w-[1320px] px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 flex flex-col gap-8">
              <div>
                <span className="editorial-mono text-accent block mb-3">01 / CONCEPT &amp; CONTEXT</span>
                <p className="text-[16px] text-foreground leading-relaxed">{project.concept}</p>
              </div>
              <div>
                <span className="editorial-mono text-accent block mb-3">02 / MOTION DIRECTION</span>
                <p className="text-[15.5px] text-text-muted leading-relaxed">{project.motionApproach}</p>
              </div>

              <div>
                <span className="editorial-mono text-accent block mb-4">03 / SHOT-BY-SHOT TIMELINE</span>
                <ol className="border-t border-foreground">
                  {project.shots.map((shot) => (
                    <li
                      key={shot.timecode}
                      className="grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-2 sm:gap-6 py-4 border-b border-glass-border"
                    >
                      <span className="editorial-mono text-accent">{shot.timecode}</span>
                      <div>
                        <strong className="block text-[15px] font-semibold text-foreground mb-1">
                          {shot.label}
                        </strong>
                        <p className="text-[14px] text-text-muted leading-relaxed">{shot.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <aside className="lg:col-span-5 flex flex-col gap-6">
              <div className="glass p-7">
                <span className="editorial-mono text-accent block mb-5">TECHNICAL SHEET</span>
                <dl className="flex flex-col gap-3 editorial-mono">
                  <div className="flex justify-between pb-3 border-b border-glass-border">
                    <dt className="text-text-muted">CLASSIFICATION</dt>
                    <dd className="text-foreground">{project.classification}</dd>
                  </div>
                  <div className="flex justify-between pb-3 border-b border-glass-border">
                    <dt className="text-text-muted">CATEGORY</dt>
                    <dd className="text-foreground">{project.category}</dd>
                  </div>
                  <div className="flex justify-between pb-3 border-b border-glass-border">
                    <dt className="text-text-muted">DURATION</dt>
                    <dd className="text-foreground">{project.duration} ({project.frames} Frames)</dd>
                  </div>
                  <div className="flex justify-between pb-3 border-b border-glass-border">
                    <dt className="text-text-muted">RESOLUTION</dt>
                    <dd className="text-foreground">{project.resolution}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-text-muted">FRAME RATE</dt>
                    <dd className="text-foreground">{project.fps} FPS</dd>
                  </div>
                </dl>

                <div className="mt-6 pt-6 border-t border-glass-border">
                  <span className="editorial-mono text-text-muted block mb-3">TECHNIQUES APPLIED</span>
                  <div className="flex flex-wrap gap-2">
                    {project.techniques.map((t) => (
                      <span key={t} className="editorial-mono text-[11px] px-2.5 py-1 border border-glass-border">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-[#0E0E0D] text-[#F2EFE9] p-7">
                <h2 className="text-2xl font-semibold mb-3">Commission a similar film</h2>
                <p className="text-[14px] text-[#A19D93] leading-relaxed mb-6">
                  Want a bespoke 15–30 second product launch film or brand identity animation built for your company?
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-[#E63B19] hover:bg-[#CC3112] text-[#F2EFE9] px-5 py-3 text-[13.5px] font-semibold transition-colors"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </aside>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-[1320px] px-5 md:px-10">
            <span className="editorial-mono text-text-muted block mb-6">MORE FROM MOTION STUDIO</span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {otherProjects.map((op) => (
                <Link
                  key={op.slug}
                  href={`/motion-studio/${op.slug}`}
                  className="glass p-6 flex items-center justify-between gap-4 hover:border-foreground transition-colors group"
                >
                  <div>
                    <span className="editorial-mono text-accent block mb-1">{op.index} · {op.subtitle}</span>
                    <span className="text-2xl font-semibold text-foreground group-hover:text-accent transition-colors">
                      {op.title}
                    </span>
                  </div>
                  <ArrowUpRight size={20} className="text-text-muted group-hover:text-accent transition-colors" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
