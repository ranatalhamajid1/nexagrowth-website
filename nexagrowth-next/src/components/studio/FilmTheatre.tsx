"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Maximize, Pause, Play } from "lucide-react";
import type { MotionProject } from "../../data/motionProjects";

const clock = (s: number) => `0:${String(Math.floor(s)).padStart(2, "0")}`;

/** Film player whose timeline is made of the real shots. Click a shot to jump to it. */
export default function FilmTheatre({ films, detail = false }: { films: MotionProject[]; detail?: boolean }) {
  const [index, setIndex] = useState(0);
  const [tall, setTall] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [shot, setShot] = useState(0);
  const [started, setStarted] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const fills = useRef<Array<HTMLSpanElement | null>>([]);
  const time = useRef<HTMLSpanElement>(null);
  const seekTo = useRef<number | null>(null);

  const film = films[index];
  const vertical = tall && Boolean(film.verticalVideoUrl);
  const src = vertical ? film.verticalVideoUrl! : film.videoUrl;

  const paint = useCallback(() => {
    const t = video.current?.currentTime ?? 0;
    film.shots.forEach((s, i) => {
      const p = Math.min(1, Math.max(0, (t - s.start) / (s.end - s.start)));
      fills.current[i]?.style.setProperty("transform", `scaleX(${p})`);
    });
    const now = film.shots.findIndex((s) => t < s.end);
    setShot(now === -1 ? film.shots.length - 1 : now);
    if (time.current) time.current.textContent = `${clock(t)} / ${clock(film.seconds)}`;
  }, [film]);

  useEffect(() => {
    if (!playing) return;
    let id = requestAnimationFrame(function tick() { paint(); id = requestAnimationFrame(tick); });
    return () => cancelAnimationFrame(id);
  }, [playing, paint]);

  const play = () => { setStarted(true); video.current?.play().catch(() => {}); };
  const seek = useCallback((t: number) => {
    const v = video.current;
    if (!v) return;
    if (v.readyState < 1) { seekTo.current = t; v.preload = "metadata"; v.load(); } else v.currentTime = t;
  }, []);

  // Search engines can link straight to a shot with ?t=12.6
  useEffect(() => {
    if (!detail) return;
    const t = Number(new URLSearchParams(window.location.search).get("t"));
    if (t > 0 && t < film.seconds) seek(t + 0.05);
  }, [detail, film.seconds, seek]);

  const pick = (i: number) => { video.current?.pause(); seekTo.current = null; setIndex(i); setTall(false); setShot(0); setPlaying(false); setStarted(false); };
  const swap = (next: boolean) => {
    if (next === vertical) return;
    seekTo.current = video.current?.currentTime ?? 0;
    setTall(next);
  };
  // A new shape is a new file: load it now if a time is waiting.
  useEffect(() => {
    const v = video.current;
    if (v && seekTo.current !== null && v.readyState < 1) { v.preload = "auto"; v.load(); }
  }, [src]);
  const ready = () => {
    const v = video.current;
    if (!v) return;
    if (seekTo.current !== null) { v.currentTime = seekTo.current; seekTo.current = null; }
    if (started) v.play().catch(() => {});
    paint();
  };

  return (
    <div className="theatre">
      {films.length > 1 && (
        <div className="film-tabs" role="group" aria-label="Choose a film">
          {films.map((f, i) => <button key={f.slug} type="button" aria-pressed={i === index} onClick={() => pick(i)}>{f.title}</button>)}
        </div>
      )}
      <div className={vertical ? "screen is-tall" : "screen"}>
        <video key={src} ref={video} src={src} poster={vertical ? film.verticalPosterUrl : film.posterUrl} playsInline muted preload="none"
          width={vertical ? 720 : 1920} height={vertical ? 1280 : 1080} aria-label={`${film.title}. ${film.summary} The film has no sound.`}
          onLoadedMetadata={ready} onSeeked={paint} onPlay={() => { setPlaying(true); setStarted(true); }} onPause={() => { setPlaying(false); paint(); }}
          onEnded={() => setStarted(false)} onClick={() => (playing ? video.current?.pause() : play())} />
        {!started && <button type="button" className="big-play" onClick={play}><Play size={26} fill="currentColor" aria-hidden="true" />Play {film.title}</button>}
      </div>
      <div className="deck">
        <button type="button" className="icon-btn" onClick={() => (playing ? video.current?.pause() : play())} aria-label={playing ? "Pause film" : "Play film"}>
          {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
        </button>
        <span ref={time} className="time">{`0:00 / ${clock(film.seconds)}`}</span>
        {film.verticalVideoUrl && (
          <div className="stage-tabs !mt-0 !ml-auto" role="group" aria-label="Film shape">
            <button type="button" aria-pressed={!vertical} onClick={() => swap(false)}>Wide</button>
            <button type="button" aria-pressed={vertical} onClick={() => swap(true)}>Vertical</button>
          </div>
        )}
        <button type="button" className={film.verticalVideoUrl ? "icon-btn" : "icon-btn ml-auto"} onClick={() => video.current?.requestFullscreen?.().catch(() => {})} aria-label="Full screen">
          <Maximize size={18} aria-hidden="true" />
        </button>
      </div>
      <ol className="shots" style={{ "--cols": film.shots.map((s) => `${s.end - s.start}fr`).join(" ") } as React.CSSProperties}>
        {film.shots.map((s, i) => (
          <li key={film.slug + s.start}>
            <button type="button" aria-current={i === shot && started ? "true" : undefined} onClick={() => { seek(s.start + 0.05); play(); }}>
              {/* eslint-disable-next-line @next/next/no-img-element -- tiny AVIF stills, already sized */}
              <img src={s.still} alt="" width={640} height={360} loading="lazy" decoding="async" />
              <span className="bar"><span ref={(el) => { fills.current[i] = el; }} /></span>
              <span className="name">{s.label}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="film-note">
        <div>
          <p className="kind">{film.kind}</p>
          <p className="lead !text-[var(--fg)]">{film.summary}</p>
          {!detail && <p><Link href={`/motion-studio/${film.slug}`} className="link">How we made {film.title}</Link></p>}
        </div>
        <div>
          <p className="name">{film.shots[shot].label}</p>
          <p className="body">{film.shots[shot].detail}</p>
        </div>
      </div>
    </div>
  );
}
