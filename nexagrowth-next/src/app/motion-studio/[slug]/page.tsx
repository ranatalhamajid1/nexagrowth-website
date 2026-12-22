import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navigation from "../../../components/Navigation";
import Footer from "../../../components/Footer";
import { Breadcrumbs } from "../../../components/PageHeader";
import FilmTheatre from "../../../components/studio/FilmTheatre";
import { Cta, Head, toId } from "../../../components/Blocks";
import { JsonLd, buildBreadcrumbSchema, buildVideoObjectSchema } from "../../../components/seo/JsonLd";
import { MOTION_PROJECTS, getMotionProject } from "../../../data/motionProjects";
import { pageMeta } from "../../../lib/pageMeta";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return MOTION_PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const film = getMotionProject((await params).slug);
  if (!film) return { title: "Film not found" };
  return pageMeta({
    path: `/motion-studio/${film.slug}`, title: `${film.title}: How We Made the Film | NexaMotion`,
    description: `${film.summary} See it shot by shot.`, image: film.ogImage,
  });
}

export default async function FilmPage({ params }: Props) {
  const film = getMotionProject((await params).slug);
  if (!film) notFound();
  const next = MOTION_PROJECTS[(MOTION_PROJECTS.indexOf(film) + 1) % MOTION_PROJECTS.length];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{ name: "Home", path: "/" }, { name: "NexaMotion", path: "/motion-studio" }, { name: film.title, path: `/motion-studio/${film.slug}` }])} />
      <JsonLd data={buildVideoObjectSchema({
        name: `${film.title} (${film.kind.toLowerCase()})`, description: film.summary, thumbnailPath: film.ogImage, contentPath: film.videoUrl,
        pagePath: `/motion-studio/${film.slug}`, durationIso: `PT${film.seconds}S`, uploadDate: "2026-12-21",
        clips: film.shots.map((s) => ({ name: s.label, start: s.start, end: s.end })),
      })} />
      <Navigation activeRoute="motion-studio" />
      <main id="main-content">
        <div className="night deep">
          <section className="tool-top wrap">
            <Breadcrumbs trail={[{ label: "Home", href: "/" }, { label: "NexaMotion", href: "/motion-studio" }]} current={film.title} />
            <h1 className="d1">{film.title}</h1>
            <FilmTheatre films={[film]} detail />
          </section>
        </div>
        <div className="night">
          <section className="sec">
            <div className="wrap pairs">
              <div className="grid content-start gap-5"><h2 id="the-idea" className="d2">The idea</h2><p className="lead">{film.idea}</p></div>
              <div className="grid content-start gap-5"><h2 id="how-it-moves" className="d2">How it moves</h2><p className="lead">{film.craft}</p></div>
            </div>
          </section>
          <section className="pb-[clamp(68px,9vw,128px)]">
            <div className="wrap">
              <Head title="Shot by shot" />
              <ol className="shot-list">
                {film.shots.map((s) => (
                  <li key={s.start}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- small AVIF stills, already sized */}
                    <img src={s.still} alt={`${film.title}, shot: ${s.label}`} width={640} height={360} loading="lazy" decoding="async" />
                    <div><h3 id={toId(s.label)} className="d3">{s.label}</h3><p className="body">{s.detail}</p><p className="byline">{s.start} to {s.end} seconds</p></div>
                  </li>
                ))}
              </ol>
              <p className="lead !mt-14">{film.seconds} seconds, 30 frames a second, {film.sizes}. Next film: <Link href={`/motion-studio/${next.slug}`} className="link text-[var(--fg)]">{next.title}</Link></p>
            </div>
          </section>
        </div>
        <Cta title="Want one for your product?" text="Send the product link and your launch date." href="/contact?service=motion" label="Plan a film" second={{ href: "/motion-studio", label: "Back to NexaMotion" }} />
      </main>
      <Footer />
    </>
  );
}
