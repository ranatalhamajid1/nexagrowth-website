"use client";

/**
 * StudioPrimitives (StudioTabs, StudioStatusPill, ProvenanceTag)
 * Adapted from:
 * - shadcn-ui/ui (WAI-ARIA Tabs roving keyboard navigation pattern, MIT)
 * - github.com/shadcnblocks/kibo (Kibo UI, originally created by Hayden Bleasel — Status Pill pattern, MIT)
 * - Apple Fluid Interfaces (critically damped spring shared-element indicator, bounce: 0, duration: 0.34)
 */

import React, { useId, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../../lib/utils";

export interface StudioTabItem {
  id: string;
  label: string;
  meta?: string;
}

interface StudioTabsProps {
  items: StudioTabItem[];
  activeId: string;
  onChange: (id: string) => void;
  ariaLabel: string;
  className?: string;
}

export function StudioTabs({
  items,
  activeId,
  onChange,
  ariaLabel,
  className,
}: StudioTabsProps) {
  const groupId = useId();
  const prefersReducedMotion = useReducedMotion();
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (e.key === "ArrowRight") nextIndex = (index + 1) % items.length;
    else if (e.key === "ArrowLeft") nextIndex = (index - 1 + items.length) % items.length;
    else if (e.key === "Home") nextIndex = 0;
    else if (e.key === "End") nextIndex = items.length - 1;
    else return;

    e.preventDefault();
    const next = items[nextIndex];
    if (next) {
      onChange(next.id);
      buttonRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        "inline-flex flex-wrap items-center gap-1 rounded-full border border-[var(--st-rule)] bg-[var(--st-surface)] p-1 shadow-[var(--glass-shadow-sm)]",
        className
      )}
    >
      {items.map((item, idx) => {
        const selected = item.id === activeId;
        return (
          <button
            key={item.id}
            ref={(el) => {
              buttonRefs.current[idx] = el;
            }}
            type="button"
            role="tab"
            id={`studio-tab-${item.id}`}
            aria-selected={selected}
            aria-controls={`studio-panel-${item.id}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(item.id)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={cn(
              "relative cursor-pointer rounded-full px-4 py-2 text-left text-[15.5px] font-medium transition-colors duration-150 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--st-accent)]",
              selected
                ? "text-[var(--st-ink)]"
                : "text-[var(--st-ink-muted)] hover:text-[var(--st-ink)]"
            )}
          >
            {selected && (
              <motion.span
                layoutId={`studio-tab-pill-${groupId}`}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { type: "spring", bounce: 0, duration: 0.34 }
                }
                className="pointer-events-none absolute inset-0 rounded-full border border-[var(--st-rule-strong)] bg-[var(--st-elevated)] shadow-[var(--shadow-sm)]"
              />
            )}
            <span className="relative z-10 inline-flex items-center">
              <span>{item.label}</span>
              {item.meta && (
                <span className="ml-2 font-mono text-[15.5px] tabular-nums text-[var(--st-accent)]">
                  {item.meta}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}

interface StudioStatusPillProps {
  tone: "live" | "paused" | "info";
  label: string;
  className?: string;
}

export function StudioStatusPill({ tone, label, className }: StudioStatusPillProps) {
  const dotColor =
    tone === "live"
      ? "bg-[var(--st-ok)]"
      : tone === "paused"
        ? "bg-[var(--st-warn)]"
        : "bg-[var(--st-brass)]";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-[var(--st-rule)] bg-[var(--st-elevated)] px-3 py-1 font-mono text-[15.5px] text-[var(--st-ink-muted)]",
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", dotColor)} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

interface ProvenanceTagProps {
  visible: boolean;
  repo: string;
  component: string;
  license: string;
}

export function ProvenanceTag({ visible, repo, component, license }: ProvenanceTagProps) {
  if (!visible) return null;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--st-accent)] bg-[var(--st-accent-tint)] px-2.5 py-0.5 font-mono text-[15.5px] text-[var(--st-accent)]">
      <span>{repo}</span>
      <span aria-hidden="true">/</span>
      <span>{component}</span>
      <span className="opacity-75">({license})</span>
    </span>
  );
}
