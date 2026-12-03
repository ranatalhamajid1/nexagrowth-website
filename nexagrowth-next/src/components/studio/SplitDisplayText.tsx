"use client";

/**
 * SplitDisplayText
 * Adapted from: DavidHDev/react-bits (Split Text pattern)
 * License: MIT + Commons Clause (application use inside NexaGrowth; not redistributed standalone)
 * Dependencies: Existing framer-motion (12.40.0)
 *
 * 60fps WAAPI-accelerated word-masked editorial reveal using explicit transform strings
 * (translate3d + opacity) for off-main-thread GPU compositing, with 100% SSR/client
 * prefers-reduced-motion hydration parity.
 */

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../../lib/utils";

interface SplitDisplayTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}

export function SplitDisplayText({
  text,
  className,
  delay = 0.04,
  stagger = 0.042,
}: SplitDisplayTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(" ");

  return (
    <span className={cn("inline", className)} aria-label={text}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em] mr-[0.23em] last:mr-0"
          aria-hidden="true"
        >
          <motion.span
            className="inline-block"
            initial={{ transform: "translate3d(0, 105%, 0)", opacity: 0 }}
            animate={{ transform: "translate3d(0, 0%, 0)", opacity: 1 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : {
                    duration: 0.62,
                    delay: delay + idx * stagger,
                    ease: [0.22, 1, 0.36, 1],
                  }
            }
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
