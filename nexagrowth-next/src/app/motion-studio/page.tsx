import React from "react";
import Link from "next/link";
import PageShell from "../../components/PageShell";
import { Breadcrumbs } from "../../components/PageHeader";
import WelcomeFilm from "../../components/studio/WelcomeFilm";
import LoopVideo from "../../components/LoopVideo";
import FilmTheatre from "../../components/studio/FilmTheatre";
import CurveBench from "../../components/studio/CurveBench";
import { Answer, DataTable, Head, Questions, Steps } from "../../components/Blocks";
import { JsonLd, buildServiceSchema, buildVideoObjectSchema } from "../../components/seo/JsonLd";
import { MOTION_PROJECTS } from "../../data/motionProjects";
import { FILM_TYPES, MOTION_ANSWER, MOTION_FAQS, MOTION_META, MOTION_STEPS } from "../../data/motionCopy";
import { pageMeta } from "../../lib/pageMeta";

export const metadata = pageMeta({ path: "/motion-studio", ...MOTION_META, image: "/motion-studio/thumbnails/flowtask_thumb.png" });

export default function MotionStudioPage() {
  return (
    <PageShell path="/motion-studio" crumb="NexaMotion" {...MOTION_META} published="2026-12-22" active="motion-studio" faqs={MOTION_FAQS}>
      <JsonLd data={buildServiceSchema({ name: "NexaMotion launch films and UI animation", serviceType: "Product video production and motion design", description: MOTION_META.description, path: "/motion-studio" })} />
      {MOTION_PROJECTS.map((p) => (
        <JsonLd key={p.slug} data={buildVideoObjectSchema({
          name: `${p.title} (${p.kind.toLowerCase()})`, description: p.summary, thumbnailPath: p.ogImage, contentPath: p.videoUrl,
          pagePath: `/motion-studio/${p.slug}`, durationIso: `PT${p.seconds}S`, uploadDate: "2026-12-21",
          clips: p.shots.map((s) => ({ name: s.label, start: s.start, end: s.end })),
        })} />
      ))}

      <WelcomeFilm>
        <Breadcrumbs trail={[{ label: "Home", href: "/" }]} current="NexaMotion" />
        <div className="welcome-copy">
          <h1 className="d1">Show what your software does before they scroll away</h1>
          <div className="welcome-side">
            <p className="lead speak">NexaMotion makes short launch films for software. Fifteen to forty-five seconds, clear with the sound off.</p>
            <div className="row">
              <a href="#films" className="btn">Watch the films</a>
              <Link href="/contact?service=motion" className="btn line">Plan a film</Link>
            </div>
          </div>
        </div>
      </WelcomeFilm>

      <div className="night deep">
        <div className="wrap pt-[clamp(48px,6vw,96px)]">
          <div className="screen-grow">
            <LoopVideo src="/motion-studio/videos/showreel-loop.mp4" wide="/motion-studio/videos/showreel-wide.mp4" poster="/motion-studio/posters/flowtask.avif" label="Showreel with clips from the FLOWTASK and PulseSync concept films" />
          </div>
        </div>
      </div>

      <div className="night">
        <section id="films" className="sec scroll-mt-16">
          <div className="wrap">
            <Head id="three-films" title="Three films, open on the table" text="Press play, or click any shot to jump into it. The first two are concepts we made for apps that do not exist." />
            <FilmTheatre films={MOTION_PROJECTS} />
          </div>
        </section>
      </div>

      <div className="night deep">
        <Answer question="What is NexaMotion?" answer={MOTION_ANSWER} />
      </div>

      <div className="night">
        <section className="sec">
          <div className="wrap">
            <Head title="Timing is the difference" text="Both blocks travel the same distance in the same time. Drag the handles and see why one of them feels alive." />
            <CurveBench />
          </div>
        </section>
      </div>

      <div className="night deep">
        <section className="sec">
          <div className="wrap">
            <Head title="One story, drawn twice" text="Cropping a wide film ruins it on a phone. We lay out every scene again for the tall screen." />
            <div className="duo">
              <LoopVideo src="/motion-studio/videos/flowtask-wide-loop.mp4" poster="/motion-studio/shots/flowtask-4.avif" label="FLOWTASK in the wide format" />
              <LoopVideo vertical src="/motion-studio/videos/flowtask-vertical-loop.mp4" poster="/motion-studio/posters/flowtask-vertical-loop.avif" label="FLOWTASK in the vertical format" />
            </div>
          </div>
        </section>
      </div>

      <div className="night">
        <section className="sec">
          <div className="wrap">
            <Head title="Which film do you need?" />
            <DataTable caption="Film types and the usual working time after you approve the script." head={["Film", "What it is for", "Where it goes", "Usual time"]} rows={FILM_TYPES} />
          </div>
        </section>
        <section className="pb-[clamp(68px,9vw,128px)]">
          <div className="wrap">
            <Head title="How we make a film" />
            <Steps items={MOTION_STEPS} />
          </div>
        </section>
      </div>

      <div className="night deep">
        <section className="sec"><div className="wrap"><Head title="Questions about films" /><Questions items={MOTION_FAQS} /></div></section>
      </div>

      <section className="cta">
        <div className="wrap">
          <div className="grid gap-5">
            <h2 id="next-step" className="d2">Launching something soon?</h2>
            <p className="lead">Send the product link and the date. We reply with an idea, a plan and a fixed price.</p>
          </div>
          <div className="row">
            <Link href="/contact?service=motion" className="btn">Plan a film</Link>
            <Link href="/services/creative-content" className="btn line">Video editing</Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
