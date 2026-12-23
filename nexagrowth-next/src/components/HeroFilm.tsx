"use client";
import React, { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { SCENES, type SceneKey } from "./scenes";
import { FilmSources, FilmStill } from "./FilmParts";
import { useTheme, type Theme } from "./ThemeProvider";
import { wantsStill } from "../lib/motionPrefs";

const ORDER: SceneKey[] = ["website", "workflow", "search", "film"];
/** The film holds each scene for 2.7 seconds, then takes 1.5 seconds to rebuild it as the next one. */
const SEGMENT = 4.2;
const REBUILD = 1.5;
const LENGTH = SEGMENT * ORDER.length;

/** Full-bleed hero film: one set of 3D blocks becomes a website, a workflow, a search page and a film. */
export default function HeroFilm() {
  const { theme } = useTheme();
  const video = useRef<HTMLVideoElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const stopped = useRef<boolean | null>(null);
  const holdAt = useRef<number | null>(null);
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [seen, setSeen] = useState<Theme | null>(null);

  useEffect(() => {
    const v = video.current;
    if (!v || !root.current) return;
    stopped.current ??= wantsStill();
    holdAt.current = null;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !stopped.current) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.15 });
    // The still paints first; the film waits until the page itself has loaded.
    const start = () => io.observe(root.current as HTMLDivElement);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => { io.disconnect(); window.removeEventListener("load", start); };
  }, [theme]);

  const onTime = () => {
    const v = video.current;
    if (!v) return;
    // While a chosen scene is being rebuilt, its tab stays selected.
    if (holdAt.current === null) setScene(Math.floor(((v.currentTime + REBUILD / 2) % LENGTH) / SEGMENT));
    if (holdAt.current !== null && v.currentTime >= holdAt.current && v.currentTime < holdAt.current + 1) {
      holdAt.current = null;
      stopped.current = true;
      v.pause();
    }
  };

  /** Play the rebuild into the chosen scene, then rest there. */
  const pick = (i: number) => {
    const v = video.current;
    if (!v) return;
    const still = wantsStill();
    setScene(i);
    stopped.current = still;
    holdAt.current = still ? null : i * SEGMENT + SEGMENT - REBUILD - 0.35;
    const from = still ? i * SEGMENT + 0.4 : (i * SEGMENT - REBUILD + 0.05 + LENGTH) % LENGTH;
    const go = () => { v.currentTime = from; setSeen(theme); if (!still) v.play().catch(() => {}); };
    if (v.readyState >= 1) go();
    else { v.addEventListener("loadedmetadata", go, { once: true }); v.preload = "auto"; v.load(); }
  };

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    holdAt.current = null;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => {}); else v.pause();
  };

  return (
    <>
      <div ref={root} className="hero-film">
        <FilmStill name="hero-square" wide="hero-wide" media="(min-width: 900px)" alt={SCENES.website.alt} width={1000} height={1000} eager />
        <video key={theme} ref={video} className={seen === theme ? "on" : ""} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1}
          onPlaying={() => { setSeen(theme); setPlaying(true); }} onPause={() => setPlaying(false)} onTimeUpdate={onTime}>
          <FilmSources theme={theme} name="hero-square" wide="hero-wide" media="(min-width: 900px)" />
        </video>
      </div>
      <div className="stage-tabs" role="group" aria-label="See what the blocks can become">
        {ORDER.map((k, i) => (
          <button key={k} type="button" aria-pressed={i === scene} onClick={() => pick(i)}>{SCENES[k].name}</button>
        ))}
        <button type="button" aria-label={playing ? "Pause animation" : "Play animation"} onClick={toggle}>
          {playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
        </button>
      </div>
    </>
  );
}
