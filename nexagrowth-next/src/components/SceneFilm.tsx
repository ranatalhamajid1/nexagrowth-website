"use client";
import React, { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { SCENES, type SceneKey } from "./scenes";
import { FilmSources, FilmStill } from "./FilmParts";
import { useTheme, type Theme } from "./ThemeProvider";
import { wantsStill } from "../lib/motionPrefs";

/** A slow 3D camera move around one block scene. Shows the still first, and loads the film only on screen. */
export default function SceneFilm({ scene, preload = false }: { scene: SceneKey; preload?: boolean }) {
  const { theme } = useTheme();
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef<boolean | null>(null);
  const [playing, setPlaying] = useState(false);
  const [seen, setSeen] = useState<Theme | null>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    stopped.current ??= wantsStill();
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !stopped.current) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, [theme]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => {}); else v.pause();
  };

  return (
    <div className="scene-film">
      <FilmStill name={scene} alt={SCENES[scene].alt} width={1200} height={960} eager={preload} />
      <video key={theme} ref={ref} className={seen === theme ? "on" : ""} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1}
        onPlaying={() => { setSeen(theme); setPlaying(true); }} onPause={() => setPlaying(false)}>
        <FilmSources theme={theme} name={scene} />
      </video>
      <button type="button" className="icon-btn" onClick={toggle} aria-label={`${playing ? "Pause" : "Play"} the ${SCENES[scene].name} animation`}>
        {playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
      </button>
    </div>
  );
}
