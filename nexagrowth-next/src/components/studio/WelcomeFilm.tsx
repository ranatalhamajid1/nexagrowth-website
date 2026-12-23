"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { FilmSources, FilmStill } from "../FilmParts";
import { useTheme } from "../ThemeProvider";
import { wantsStill } from "../../lib/motionPrefs";

const WIDE = "(min-aspect-ratio: 1/1)";
/** The page copy rises 3.5 seconds in (see .welcome-copy in globals.css). */
const COPY_AT = 3.2;
type Stage = "wait" | "intro" | "loop";

/**
 * NexaMotion opens with a five-second 3D welcome, then settles into a quiet loop.
 * It starts by itself every time the page opens. The page copy is always in the HTML, so search engines
 * and visitors without JavaScript never depend on the film.
 */
export default function WelcomeFilm({ children }: { children: React.ReactNode }) {
  const { theme } = useTheme();
  const intro = useRef<HTMLVideoElement>(null);
  const loop = useRef<HTMLVideoElement>(null);
  const root = useRef<HTMLElement>(null);
  const drift = useRef<HTMLDivElement>(null);
  const stopped = useRef<boolean | null>(null);
  const stage = useRef<Stage>("wait");
  const [view, setView] = useState<Stage>("wait");
  // Set only when the film is cut short, so finished copy is never painted twice.
  const [skipped, setSkipped] = useState(false);
  const [playing, setPlaying] = useState(false);

  const show = useCallback((s: Stage) => { stage.current = s; setView(s); }, []);
  const settle = useCallback(() => {
    show("loop");
    if ((intro.current?.currentTime ?? 0) < COPY_AT) setSkipped(true);
    intro.current?.pause();
    if (loop.current && !stopped.current) loop.current.play().catch(() => {});
  }, [show]);
  const replay = () => {
    const v = intro.current;
    if (!v) return;
    stopped.current = false;
    loop.current?.pause();
    v.currentTime = 0;
    show("intro");
    v.play().catch(settle);
  };

  useEffect(() => {
    const first = intro.current, second = loop.current, el = root.current;
    if (!first || !second || !el) return;
    stopped.current ??= wantsStill();
    let slow = 0;
    // A theme switch after the welcome swaps the loop only; it does not replay the welcome.
    if (stage.current === "loop" || stopped.current) settle();
    else {
      show("intro");
      // An interrupted play() is not a failure: the page was hidden or the theme changed.
      first.play().catch((e: DOMException) => { if (e.name !== "AbortError") settle(); });
      // The copy arrives on its own timer, so a slow connection still has a page to read while the film loads.
      slow = window.setTimeout(() => { if (stage.current === "intro" && first.currentTime < 0.1) settle(); }, 12000);
    }
    const io = new IntersectionObserver(([e]) => {
      const v = stage.current === "intro" ? first : second;
      if (e.isIntersecting && !stopped.current) v.play().catch(() => {}); else v.pause();
    });
    io.observe(el);

    // The set leans a little toward the pointer.
    let raf = 0, tx = 0, ty = 0, x = 0, y = 0;
    const step = () => {
      x += (tx - x) * 0.07; y += (ty - y) * 0.07;
      if (drift.current) drift.current.style.transform = `perspective(1400px) rotateX(${(-y * 1.6).toFixed(3)}deg) rotateY(${(x * 2.4).toFixed(3)}deg) scale(1.035)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.002 ? requestAnimationFrame(step) : 0;
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2; ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(step);
    };
    const lean = !stopped.current && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (lean) el.addEventListener("pointermove", move, { passive: true });
    return () => { window.clearTimeout(slow); io.disconnect(); cancelAnimationFrame(raf); el.removeEventListener("pointermove", move); };
  }, [settle, show, theme]);

  const toggle = () => {
    const v = loop.current;
    if (!v) return;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => {}); else v.pause();
  };

  return (
    <section ref={root} className="welcome night deep" data-intro={skipped ? "skip" : undefined}>
      <div className="welcome-film" aria-hidden="true">
        <div ref={drift}>
          <FilmStill name="welcome-tall" wide="welcome-wide" media={WIDE} alt="" width={864} height={1536} eager />
          <video key={`loop-${theme}`} ref={loop} className={view === "loop" ? "on" : ""} muted loop playsInline preload={view === "intro" ? "auto" : "none"} tabIndex={-1}
            onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
            <FilmSources theme={theme} name="welcome-tall-loop" wide="welcome-wide-loop" media={WIDE} />
          </video>
          <noscript><style>{".welcome .intro{display:none}"}</style></noscript>
          <video key={`intro-${theme}`} ref={intro} className={view === "loop" ? "intro" : "intro on"} muted playsInline preload="none" tabIndex={-1} onEnded={settle} onError={settle}>
            <FilmSources theme={theme} name="welcome-tall" wide="welcome-wide" media={WIDE} />
          </video>
        </div>
      </div>
      <div className="welcome-ctl">
        {view === "intro" && <button type="button" className="btn sm line" onClick={settle}>Skip intro</button>}
        {view === "loop" && (
          <>
            <button type="button" className="icon-btn" onClick={replay} aria-label="Replay the 3D welcome"><RotateCcw size={17} aria-hidden="true" /></button>
            <button type="button" className="icon-btn" onClick={toggle} aria-label={playing ? "Pause animation" : "Play animation"}>
              {playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
            </button>
          </>
        )}
      </div>
      <div className="wrap">{children}</div>
    </section>
  );
}
