import React from "react";

interface BrandMarkProps {
  tone?: "auto" | "light" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function BrandMark({
  tone = "auto",
  size = "md",
  className = "",
}: BrandMarkProps) {
  const color =
    tone === "light"
      ? "text-[#F2F5FA]"
      : tone === "dark"
      ? "text-[#0A1324]"
      : "text-[var(--fg)]";

  const regColor =
    tone === "light"
      ? "text-white/45"
      : tone === "dark"
      ? "text-[#0A1324]/45"
      : "text-[var(--muted)]";

  const scale =
    size === "lg"
      ? "text-[30px] sm:text-[34px]"
      : size === "sm"
      ? "text-[22px]"
      : "text-[25px] sm:text-[26px]";

  return (
    <span
      className={`font-serif font-normal leading-none tracking-[-0.02em] inline-flex items-baseline select-none ${scale} ${color} ${className}`}
    >
      NexaGrowth
      <span
        className={`font-sans text-[10px] font-normal align-super ml-0.5 ${regColor}`}
        aria-hidden="true"
      >
        ®
      </span>
    </span>
  );
}
