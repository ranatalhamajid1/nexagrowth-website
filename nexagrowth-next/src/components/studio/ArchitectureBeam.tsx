"use client";

/**
 * ArchitectureBeam
 * Adapted from: magicuidesign/magicui (Animated Beam)
 * License: MIT License
 * Dependencies: Existing framer-motion (12.40.0), native SVG
 *
 * Connects two DOM nodes inside a shared relative container with a crisp quadratic
 * Bezier SVG path and a restrained terracotta data-packet pulse. Degrades to a clean
 * static architectural line under prefers-reduced-motion.
 */

import React, { useEffect, useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface ArchitectureBeamProps {
  containerRef: React.RefObject<HTMLElement | null>;
  fromRef: React.RefObject<HTMLElement | null>;
  toRef: React.RefObject<HTMLElement | null>;
  curvature?: number;
  delay?: number;
  duration?: number;
  active?: boolean;
}

export function ArchitectureBeam({
  containerRef,
  fromRef,
  toRef,
  curvature = 0,
  delay = 0,
  duration = 3.2,
  active = true,
}: ArchitectureBeamProps) {
  const id = useId();
  const prefersReducedMotion = useReducedMotion();
  const [pathData, setPathData] = useState("");
  const [svgSize, setSvgSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updatePath = () => {
      const container = containerRef.current;
      const fromEl = fromRef.current;
      const toEl = toRef.current;
      if (!container || !fromEl || !toEl) return;

      const cRect = container.getBoundingClientRect();
      const fRect = fromEl.getBoundingClientRect();
      const tRect = toEl.getBoundingClientRect();

      const startX = fRect.left - cRect.left + fRect.width / 2;
      const startY = fRect.top - cRect.top + fRect.height / 2;
      const endX = tRect.left - cRect.left + tRect.width / 2;
      const endY = tRect.top - cRect.top + tRect.height / 2;

      const controlX = (startX + endX) / 2;
      const controlY = (startY + endY) / 2 - curvature;

      setSvgSize({ width: cRect.width, height: cRect.height });
      setPathData(`M ${startX},${startY} Q ${controlX},${controlY} ${endX},${endY}`);
    };

    updatePath();
    const observer = new ResizeObserver(updatePath);
    if (containerRef.current) observer.observe(containerRef.current);
    window.addEventListener("resize", updatePath);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updatePath);
    };
  }, [containerRef, fromRef, toRef, curvature]);

  if (!pathData || svgSize.width === 0 || svgSize.height === 0) {
    return null;
  }

  return (
    <svg
      aria-hidden="true"
      width={svgSize.width}
      height={svgSize.height}
      viewBox={`0 0 ${svgSize.width} ${svgSize.height}`}
      fill="none"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <path
        d={pathData}
        stroke="var(--st-rule-strong)"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      {!prefersReducedMotion && active && (
        <>
          <path
            d={pathData}
            stroke={`url(#beam-${id})`}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <defs>
            <motion.linearGradient
              id={`beam-${id}`}
              gradientUnits="userSpaceOnUse"
              initial={{ x1: "0%", x2: "0%", y1: "0%", y2: "0%" }}
              animate={{
                x1: ["-10%", "110%"],
                x2: ["10%", "130%"],
                y1: ["0%", "0%"],
                y2: ["0%", "0%"],
              }}
              transition={{
                repeat: Infinity,
                repeatDelay: 0.9,
                duration,
                delay,
                ease: "easeInOut",
              }}
            >
              <stop offset="0%" stopColor="var(--st-accent)" stopOpacity="0" />
              <stop offset="50%" stopColor="var(--st-accent)" stopOpacity="0.95" />
              <stop offset="100%" stopColor="var(--st-brass)" stopOpacity="0" />
            </motion.linearGradient>
          </defs>
        </>
      )}
    </svg>
  );
}
