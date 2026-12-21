"use client";
import React from "react";
import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme, type Theme } from "./ThemeProvider";

const MODE_OPTIONS: { id: Theme; label: string; icon: typeof Moon }[] = [
  { id: "dark", label: "Dark", icon: Moon },
  { id: "light", label: "Light", icon: Sun },
];

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div
      className="inline-flex items-center rounded-[6px] border border-[var(--line-strong)] bg-[var(--bg-elevated)] p-0.5 gap-0.5"
      role="group"
      aria-label="Color mode"
    >
      {MODE_OPTIONS.map((opt) => {
        const Icon = opt.icon;
        const isActive = theme === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => setTheme(opt.id)}
            aria-pressed={isActive}
            className={`relative inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] text-[12px] font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
              isActive ? "text-foreground" : "text-text-muted hover:text-foreground"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="active-theme-pill"
                transition={{ type: "spring", stiffness: 360, damping: 30 }}
                className="absolute inset-0 rounded-[4px] bg-[var(--bg-mid)] border border-[var(--line-strong)]"
                aria-hidden="true"
              />
            )}
            <Icon size={13} strokeWidth={1.6} className="relative z-10 shrink-0" aria-hidden="true" />
            <span className="relative z-10">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
