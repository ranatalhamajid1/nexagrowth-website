"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { SCENES, type SceneKey } from "./scenes";
import { wantsStill } from "../lib/motionPrefs";

/** A slow 3D camera move around one block scene. Shows the still first, and loads the film only on screen. */
export default function SceneFilm({ scene, preload = false }: { scene: SceneKey; preload?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    stopped.current = wantsStill();
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !stopped.current) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => {}); else v.pause();
  };

  return (
    <div className="scene-film">
      <Image unoptimized src={`/scenes/${scene}.avif`} alt={SCENES[scene].alt} width={1000} height={800} preload={preload} loading={preload ? undefined : "lazy"} />
      <video ref={ref} className={seen ? "on" : ""} src={`/scenes/${scene}.mp4`} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1}
        onPlaying={() => { setSeen(true); setPlaying(true); }} onPause={() => setPlaying(false)} />
      <button type="button" className="icon-btn" onClick={toggle} aria-label={`${playing ? "Pause" : "Play"} the ${SCENES[scene].name} animation`}>
        {playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
      </button>
    </div>
  );
}
