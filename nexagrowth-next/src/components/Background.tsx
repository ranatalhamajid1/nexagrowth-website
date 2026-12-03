"use client";
import React, { useEffect, useRef, useSyncExternalStore } from "react";
import { useTheme } from "./ThemeProvider";

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
function getReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function getReducedMotionServer() {
  return false;
}

/**
 * Ultra-lightweight 60fps GPU-composited ambient backdrop.
 * Replaces multi-megabyte video downloads with compositor-only transform/opacity
 * aurora fields, a subtle architectural micro-grid, and pointer-tracked spotlight
 * (automatically paused under prefers-reduced-motion).
 */
export default function Background() {
  const { theme } = useTheme();
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getReducedMotionServer
  );
  const pointerOrbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) return;
    let rafId = 0;
    let targetX = 0;
    let targetY = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 48;
      targetY = (e.clientY / window.innerHeight - 0.5) * 36;
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          const orb = pointerOrbRef.current;
          if (orb) {
            orb.style.transform = `translate3d(calc(-50% + ${targetX}px), calc(-50% + ${targetY}px), 0)`;
          }
          rafId = 0;
        });
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const isDark = theme === "dark";

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* 1. Base luxury radial canvas (Obsidian Dark / Warm Porcelain Light) */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          background: isDark
            ? "radial-gradient(ellipse 85% 65% at 50% -10%, #171410 0%, #0A0B0F 48%, #07080B 100%)"
            : "radial-gradient(ellipse 85% 65% at 50% -10%, #F4ECDC 0%, #FAF8F5 52%, #FCFBF9 100%)",
        }}
      />

      {/* 2. Subtle architectural precision grid with radial vignette mask */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: isDark
            ? "linear-gradient(to right, rgba(212, 175, 55, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(212, 175, 55, 0.055) 1px, transparent 1px)"
            : "linear-gradient(to right, rgba(20, 20, 24, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(20, 20, 24, 0.045) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse 75% 65% at 50% 20%, #000 35%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 75% 65% at 50% 20%, #000 35%, transparent 100%)",
        }}
      />

      {/* 3. GPU-composited drifting champagne-gold & platinum aurora orbs (transform-only 60fps) */}
      <div
        className={reducedMotion ? "absolute -top-32 -left-24 w-[680px] h-[680px] rounded-full" : "absolute -top-32 -left-24 w-[680px] h-[680px] rounded-full ng-aurora-a"}
        style={{
          background: isDark
            ? "radial-gradient(circle, rgba(212, 175, 55, 0.16) 0%, rgba(229, 193, 88, 0.06) 45%, transparent 72%)"
            : "radial-gradient(circle, rgba(197, 155, 39, 0.15) 0%, rgba(154, 114, 20, 0.06) 45%, transparent 72%)",
          willChange: reducedMotion ? "auto" : "transform",
        }}
      />

      <div
        className={reducedMotion ? "absolute top-[18%] -right-28 w-[620px] h-[620px] rounded-full" : "absolute top-[18%] -right-28 w-[620px] h-[620px] rounded-full ng-aurora-b"}
        style={{
          background: isDark
            ? "radial-gradient(circle, rgba(245, 243, 238, 0.08) 0%, rgba(212, 175, 55, 0.07) 45%, transparent 72%)"
            : "radial-gradient(circle, rgba(154, 114, 20, 0.11) 0%, rgba(212, 175, 55, 0.05) 45%, transparent 72%)",
          willChange: reducedMotion ? "auto" : "transform",
        }}
      />

      <div
        ref={pointerOrbRef}
        className="absolute left-1/2 top-[38%] w-[560px] h-[560px] rounded-full"
        style={{
          transform: "translate3d(-50%, -50%, 0)",
          background: isDark
            ? "radial-gradient(circle, rgba(229, 193, 88, 0.11) 0%, rgba(212, 175, 55, 0.04) 45%, transparent 70%)"
            : "radial-gradient(circle, rgba(197, 155, 39, 0.10) 0%, rgba(154, 114, 20, 0.03) 45%, transparent 70%)",
          willChange: reducedMotion ? "auto" : "transform",
        }}
      />

      {/* 4. Subtle top champagne-gold horizon sheen */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background: isDark
            ? "linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.48), rgba(245, 243, 238, 0.25), transparent)"
            : "linear-gradient(90deg, transparent, rgba(154, 114, 20, 0.35), rgba(197, 155, 39, 0.22), transparent)",
        }}
      />
    </div>
  );
}
