"use client";

/**
 * ArchiveFrame
 * Adapted from: nolly-studio/cult-ui (Shift Card / editorial surface framing)
 * License: MIT License
 * Dependencies: next/image, Tailwind CSS v4
 *
 * Tactile 16px-radius Obsidian studio frame with top specular hairline,
 * non-flickering child-surface hover elevation (-2px), and 60fps image zoom.
 */

import React from "react";
import Image from "next/image";
import { cn } from "../../lib/utils";

interface ArchiveFrameProps {
  imageSrc: string;
  imageAlt: string;
  aspectClass?: string;
  sizes?: string;
  captionLeft: string;
  captionRight: string;
  className?: string;
  priority?: boolean;
}

export function ArchiveFrame({
  imageSrc,
  imageAlt,
  aspectClass = "aspect-[16/10]",
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 60vw, 760px",
  captionLeft,
  captionRight,
  className,
  priority = false,
}: ArchiveFrameProps) {
  return (
    <figure className={cn("ng-card-interactive group relative", className)}>
      <div className="ng-card-surface overflow-hidden rounded-2xl border border-[var(--st-rule)] bg-[var(--st-surface)] shadow-[var(--glass-shadow-sm)]">
        <div className={cn("relative w-full overflow-hidden bg-[var(--st-elevated)]", aspectClass)}>
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            priority={priority}
            sizes={sizes}
            className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.028] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>
        <figcaption className="flex items-center justify-between gap-4 border-t border-[var(--st-rule)] bg-[var(--st-surface)] px-4 py-3 font-mono text-[15.5px] text-[var(--st-ink-subtle)]">
          <span className="truncate">{captionLeft}</span>
          <span className="shrink-0 text-[var(--st-ink-muted)]">{captionRight}</span>
        </figcaption>
      </div>
    </figure>
  );
}
