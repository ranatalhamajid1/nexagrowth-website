"use client";
import React, { useState } from "react";

const MOTION_SERVICES = [
  {
    num: "01",
    name: "Product Launch Films",
    tag: "20–45s · 16:9 + 9:16",
    desc: "Narrative launch films for software releases, Product Hunt launches, and homepage hero slots. We sanitize dense interfaces into crisp vector scenes that explain your product in seconds.",
    deliverables: [
      "Shot-by-shot storyboard & styleframes",
      "1920×1080 master + 1080×1920 vertical cut",
      "Typical turnaround: 5–10 business days",
    ],
  },
  {
    num: "02",
    name: "UI Motion Design",
    tag: "MICRO-INTERACTIONS · FLOWS",
    desc: "Precision interface choreography, state transitions, animated dashboards, and cursor micro-interactions built to make abstract software workflows immediately legible.",
    deliverables: [
      "Vector-drawn UI cards & interactive curves",
      "Web-ready looping video or code exports",
      "Typical turnaround: 3–5 business days",
    ],
  },
  {
    num: "03",
    name: "SaaS Animation",
    tag: "EXPLAINERS · FEATURE CLIPS",
    desc: "Short 15–30 second feature announcements and workflow animations tailored for B2B SaaS teams releasing updates across landing pages and LinkedIn.",
    deliverables: [
      "Problem → UI Reveal → Payoff structure",
      "High-contrast typography without voiceover dependency",
      "Typical turnaround: 4–6 business days",
    ],
  },
  {
    num: "04",
    name: "Brand Identity Films",
    tag: "15–30s · IDENTITY IN MOTION",
    desc: "Cohesive brand motion systems deriving every transition, grid, and kinetic headline directly from your brand's core geometry and color polarity.",
    deliverables: [
      "Custom motion language & rhythm",
      "Polarity shifts & masked typography",
      "Typical turnaround: 5–7 business days",
    ],
  },
  {
    num: "05",
    name: "Logo Animation",
    tag: "5–12s · GEOMETRIC REVEALS",
    desc: "Architectural vector logo reveals engineered from clean geometry and custom easing—never recycled template presets.",
    deliverables: [
      "Built directly from client SVG/vector marks",
      "Safe-margin horizontal & vertical lockups",
      "Typical turnaround: 3 business days",
    ],
  },
  {
    num: "06",
    name: "Social Video Advertisements",
    tag: "9:16 · 1:1 · PAID CREATIVE",
    desc: "Native vertical (9:16) and square (1:1) motion ads recomposed specifically for mobile feeds rather than awkwardly cropping widescreen edits.",
    deliverables: [
      "Safe-zone framing for social UI overlays",
      "1.5-second visual hook pacing",
      "Typical turnaround: 2–4 business days",
    ],
  },
];

export default function MotionStudioAccordion() {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <div className="border-t border-foreground">
      {MOTION_SERVICES.map((svc, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={svc.num}
            className="border-b border-glass-border transition-colors hover:bg-glass-hover"
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              className="w-full grid grid-cols-[44px_1fr_auto] md:grid-cols-[56px_1fr_auto_28px] items-center gap-4 md:gap-6 py-6 px-2 text-left cursor-pointer group"
            >
              <span className="editorial-mono text-accent">{svc.num}</span>
              <span className="text-xl md:text-3xl font-semibold tracking-tight text-foreground group-hover:translate-x-1.5 transition-transform duration-300">
                {svc.name}
              </span>
              <span className="hidden md:inline-block editorial-mono text-text-muted">
                {svc.tag}
              </span>
              <span className="w-5 h-5 relative justify-self-end" aria-hidden="true">
                <span className="absolute top-1/2 left-0 w-full h-[1.5px] bg-foreground" />
                <span
                  className={`absolute top-1/2 left-0 w-full h-[1.5px] bg-foreground transition-transform duration-300 ${
                    isOpen ? "rotate-0 opacity-0" : "rotate-90 opacity-100"
                  }`}
                />
              </span>
            </button>

            {isOpen && (
              <div className="grid grid-cols-1 md:grid-cols-[1.3fr_1fr] gap-6 pb-7 pl-[44px] md:pl-[76px] pr-2">
                <p className="text-[15px] text-text-muted leading-relaxed">{svc.desc}</p>
                <ul className="flex flex-col gap-2 editorial-mono text-foreground">
                  {svc.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <span className="text-accent">+</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
