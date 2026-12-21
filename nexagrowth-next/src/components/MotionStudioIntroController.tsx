"use client";
import React, { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import dynamic from "next/dynamic";
import { Play } from "lucide-react";

const NexaMotionIntro = dynamic(() => import("./NexaMotionIntro"), {
  ssr: false,
});

const SESSION_KEY = "nexamotion_intro_seen";
const REPLAY_EVENT = "nexamotion:replay-intro";

export default function MotionStudioIntroController() {
  const [showIntro, setShowIntro] = useState(false);
  const [playCount, setPlayCount] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) {
      let alreadySeen = false;
      try {
        alreadySeen = window.sessionStorage.getItem(SESSION_KEY) === "1";
      } catch {
        alreadySeen = false;
      }
      if (!alreadySeen) {
        setShowIntro(true);
      }
    }

    const onReplay = () => {
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (isReduced) return;
      setPlayCount((c) => c + 1);
      setShowIntro(true);
    };

    window.addEventListener(REPLAY_EVENT, onReplay);
    return () => window.removeEventListener(REPLAY_EVENT, onReplay);
  }, []);

  const handleComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage errors in private contexts
    }
    setShowIntro(false);
  }, []);

  if (!showIntro || typeof document === "undefined") return null;

  return createPortal(
    <NexaMotionIntro key={playCount} onComplete={handleComplete} />,
    document.body
  );
}

export function ReplayIntroButton() {
  const handleReplay = () => {
    window.dispatchEvent(new CustomEvent(REPLAY_EVENT));
  };

  return (
    <button
      type="button"
      onClick={handleReplay}
      className="inline-flex items-center gap-2 editorial-mono px-3.5 py-2 border border-glass-border hover:border-[#E63B19] text-text-muted hover:text-foreground transition-colors cursor-pointer"
      aria-label="Replay NEXAMOTION 3D opening animation"
    >
      <Play size={11} className="fill-current text-[#E63B19]" aria-hidden="true" />
      <span>Replay 3D Intro</span>
    </button>
  );
}
