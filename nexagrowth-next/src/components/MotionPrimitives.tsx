import React from "react";

/**
 * Lightweight layout wrappers for inner routes.
 * Motion is CSS scroll-driven (see `.rise` in globals.css): it runs on the compositor,
 * ships no JavaScript, and content is always visible without support for it.
 */
type BoxProps = { children: React.ReactNode; className?: string };

export function MotionReveal({ children, className = "" }: BoxProps & { delay?: number; y?: number }) {
  return <div className={`rise ${className}`}>{children}</div>;
}

export function StaggerGrid({ children, className = "" }: BoxProps & { stagger?: number }) {
  return <div className={className}>{children}</div>;
}

export function StaggerItem({ children, className = "" }: BoxProps) {
  return <div className={`rise ${className}`}>{children}</div>;
}

export function Tilt3DCard({
  children,
  className = "",
}: BoxProps & { maxTilt?: number; sheenTone?: "dark" | "light" }) {
  return (
    <div className={`tilt-card group relative h-full ${className}`}>
      <div className="flex h-full flex-col justify-between">{children}</div>
    </div>
  );
}

export function MagneticAction({
  children,
  className = "",
}: BoxProps & { strength?: number; maxPull?: number }) {
  return <div className={`inline-block ${className}`}>{children}</div>;
}
