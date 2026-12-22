"use client";
import React, { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/** Muted loop that only downloads and plays while on screen. Shows the poster for reduced motion or data saver. */
export default function LoopVideo({ src, poster, label, vertical = false, wide }: { src: string; poster: string; label: string; vertical?: boolean; wide?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) stopped.current = true;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !stopped.current) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.2 });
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
    <div className={vertical ? "screen tall" : "screen"}>
      <video ref={ref} poster={poster} muted loop playsInline preload="none" aria-label={label}
        width={vertical ? 480 : 1120} height={vertical ? 854 : 630} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
        {wide && <source src={wide} type="video/mp4" media="(min-width: 900px)" />}
        <source src={src} type="video/mp4" />
      </video>
      <button type="button" className="icon-btn absolute right-4 bottom-4" onClick={toggle} aria-label={playing ? "Pause video" : "Play video"}>
        {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
      </button>
    </div>
  );
}
