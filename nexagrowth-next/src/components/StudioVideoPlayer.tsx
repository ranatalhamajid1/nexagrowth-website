"use client";
import React, { useEffect, useRef, useState } from "react";

interface StudioVideoPlayerProps {
  src: string;
  verticalSrc?: string;
  poster: string;
  label: string;
  durationLabel: string;
  lightTheme?: boolean;
  showRatioSwitcher?: boolean;
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "00:00";
  const m = Math.floor(sec / 60)
    .toString()
    .padStart(2, "0");
  const s = Math.floor(sec % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
}

export default function StudioVideoPlayer({
  src,
  verticalSrc,
  poster,
  label,
  durationLabel,
  lightTheme = false,
  showRatioSwitcher = false,
}: StudioVideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [timeText, setTimeText] = useState(`00:00 / ${durationLabel}`);
  const [aspect, setAspect] = useState<"landscape" | "portrait">("landscape");

  const activeSrc = aspect === "portrait" && verticalSrc ? verticalSrc : src;

  useEffect(() => {
    const el = containerRef.current;
    const video = videoRef.current;
    if (!el || !video || !("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting && !video.paused) {
            video.pause();
          }
        });
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const syncMetrics = () => {
    const v = videoRef.current;
    if (!v) return;
    setIsPlaying(!v.paused && !v.ended);
    setIsMuted(v.muted);
    if (v.duration && Number.isFinite(v.duration)) {
      setProgress((v.currentTime / v.duration) * 100);
      setTimeText(`${formatTime(v.currentTime)} / ${formatTime(v.duration)}`);
    }
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused || v.ended) {
      document.querySelectorAll("video[data-studio-video]").forEach((other) => {
        const ov = other as HTMLVideoElement;
        if (ov !== v && !ov.paused) ov.pause();
      });
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  const toggleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  };

  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    v.currentTime = ratio * v.duration;
    syncMetrics();
  };

  const handleScrubKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      v.currentTime = Math.min(v.duration, v.currentTime + 2);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      v.currentTime = Math.max(0, v.currentTime - 2);
    } else if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      togglePlay();
    }
  };

  const switchAspect = (nextAspect: "landscape" | "portrait") => {
    if (nextAspect === aspect) return;
    const v = videoRef.current;
    const wasPlaying = v ? !v.paused : false;
    const curTime = v ? v.currentTime : 0;
    setAspect(nextAspect);

    setTimeout(() => {
      const nv = videoRef.current;
      if (!nv) return;
      nv.load();
      if (wasPlaying) {
        nv.addEventListener(
          "loadedmetadata",
          () => {
            nv.currentTime = Math.min(curTime, nv.duration || 0);
            nv.play().catch(() => {});
          },
          { once: true }
        );
      } else {
        setIsPlaying(false);
        setProgress(0);
      }
    }, 0);
  };

  return (
    <div className="w-full">
      {showRatioSwitcher && verticalSrc && (
        <div className="flex justify-end mb-4">
          <div
            className="inline-flex border border-white/20"
            role="group"
            aria-label="Switch video aspect ratio"
          >
            <button
              type="button"
              onClick={() => switchAspect("landscape")}
              aria-pressed={aspect === "landscape"}
              className={`px-3.5 py-2 editorial-mono transition-colors cursor-pointer ${
                aspect === "landscape"
                  ? "bg-[#F2EFE9] text-[#0E0E0D] font-semibold"
                  : "text-[#A19D93] hover:text-[#F2EFE9]"
              }`}
            >
              16:9 MASTER
            </button>
            <button
              type="button"
              onClick={() => switchAspect("portrait")}
              aria-pressed={aspect === "portrait"}
              className={`px-3.5 py-2 editorial-mono transition-colors cursor-pointer ${
                aspect === "portrait"
                  ? "bg-[#F2EFE9] text-[#0E0E0D] font-semibold"
                  : "text-[#A19D93] hover:text-[#F2EFE9]"
              }`}
            >
              9:16 VERTICAL
            </button>
          </div>
        </div>
      )}

      <div
        ref={containerRef}
        className={`relative mx-auto transition-all duration-500 ${
          aspect === "portrait" ? "max-w-[420px]" : "w-full"
        } ${
          lightTheme
            ? "border border-[#111110] bg-white"
            : "border border-white/15 bg-[#050608]"
        }`}
      >
        <div className="relative">
          <video
            ref={videoRef}
            data-studio-video="true"
            key={activeSrc}
            preload="metadata"
            playsInline
            muted={isMuted}
            poster={poster}
            width={aspect === "portrait" ? 1080 : 1920}
            height={aspect === "portrait" ? 1920 : 1080}
            onClick={togglePlay}
            onPlay={syncMetrics}
            onPause={syncMetrics}
            onEnded={syncMetrics}
            onTimeUpdate={syncMetrics}
            onLoadedMetadata={syncMetrics}
            aria-label={label}
            className={`w-full h-auto block object-cover cursor-pointer bg-[#050608] ${
              aspect === "portrait" ? "aspect-[9/16]" : "aspect-video"
            }`}
          >
            <source src={activeSrc} type="video/webm" />
          </video>

          {!isPlaying && (
            <button
              type="button"
              onClick={togglePlay}
              aria-label={`Play ${label}`}
              className="absolute inset-0 flex flex-col items-center justify-center gap-3.5 bg-black/25 hover:bg-black/15 transition-colors cursor-pointer group"
            >
              <span className="w-16 h-16 rounded-full border border-[#F2EFE9] bg-[#0E0E0D]/75 group-hover:bg-[#E63B19] group-hover:border-[#E63B19] group-hover:scale-105 flex items-center justify-center transition-all duration-300">
                <span
                  className="ml-1 w-0 h-0 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent border-l-[14px] border-l-[#F2EFE9]"
                  aria-hidden="true"
                />
              </span>
              <span className="editorial-mono bg-[#0E0E0D]/85 text-[#F2EFE9] px-3 py-1.5 border border-white/20">
                PLAY FILM · {durationLabel}
              </span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-[auto_1fr_auto_auto_auto] items-center gap-3 sm:gap-4 h-12 px-3 sm:px-4 bg-[#161614] text-[#F2EFE9] border-t border-white/15">
          <button
            type="button"
            onClick={togglePlay}
            className="editorial-mono px-1.5 py-1 hover:text-[#E63B19] transition-colors cursor-pointer"
            aria-label={isPlaying ? "Pause video" : "Play video"}
          >
            {isPlaying ? "PAUSE" : "PLAY"}
          </button>

          <div
            role="slider"
            tabIndex={0}
            aria-label="Seek timeline"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress)}
            onClick={handleScrub}
            onKeyDown={handleScrubKeyDown}
            className="py-3 cursor-pointer"
          >
            <div className="h-[3px] w-full bg-white/20 relative">
              <div
                className="h-full bg-[#E63B19] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <span className="hidden sm:inline-block editorial-mono text-[#A19D93] min-w-[92px] text-right">
            {timeText}
          </span>

          <button
            type="button"
            onClick={toggleMute}
            className="editorial-mono px-1.5 py-1 hover:text-[#E63B19] transition-colors cursor-pointer"
            aria-label={isMuted ? "Unmute video" : "Mute video"}
          >
            {isMuted ? "UNMUTE" : "MUTE"}
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="editorial-mono px-1.5 py-1 hover:text-[#E63B19] transition-colors cursor-pointer"
            aria-label="Toggle fullscreen"
          >
            FULL
          </button>
        </div>
      </div>
    </div>
  );
}
