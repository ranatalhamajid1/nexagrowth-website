"use client";
import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  sheenTone?: "dark" | "light";
}

/**
 * 60fps GPU-composited 3D perspective tilt card with pointer-following glass sheen.
 * Updates CSS variables inside requestAnimationFrame with zero React re-renders.
 */
export function Tilt3DCard({
  children,
  className = "",
  maxTilt = 6,
  sheenTone = "dark",
}: Tilt3DCardProps) {
  const reduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24, mass: 0.6 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24, mass: 0.6 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType === "touch") return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rawRotateY.set((px - 0.5) * maxTilt * 2);
    rawRotateX.set((0.5 - py) * maxTilt * 2);

    if (!rafRef.current) {
      rafRef.current = window.requestAnimationFrame(() => {
        if (cardRef.current) {
          cardRef.current.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
          cardRef.current.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
        }
        rafRef.current = 0;
      });
    }
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <div className="tilt-perspective h-full" onPointerMove={handlePointerMove} onPointerLeave={handlePointerLeave}>
      <motion.div
        ref={cardRef}
        style={reduced ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        whileHover={reduced ? undefined : { y: -4, transition: { duration: 0.22, ease: EASE_OUT } }}
        className={`tilt-card-shell group relative h-full will-change-transform ${className}`}
      >
        <div
          aria-hidden="true"
          className={`tilt-sheen pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
            sheenTone === "dark" ? "tilt-sheen-dark" : "tilt-sheen-light"
          }`}
        />
        <div className="relative z-10 h-full flex flex-col justify-between">{children}</div>
      </motion.div>
    </div>
  );
}

interface MotionRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function MotionReveal({
  children,
  className = "",
  delay = 0,
  y = 20,
}: MotionRevealProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.52, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGridProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}

export function StaggerGrid({ children, className = "", stagger = 0.065 }: StaggerGridProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20, scale: 0.985 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.46, ease: EASE_OUT },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function MagneticAction({
  children,
  className = "",
  strength = 0.22,
  maxPull = 14,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  maxPull?: number;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 240, damping: 16, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 240, damping: 16, mass: 0.35 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType === "touch" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    x.set(Math.max(-maxPull, Math.min(maxPull, dx)));
    y.set(Math.max(-maxPull, Math.min(maxPull, dy)));
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  if (reduced) {
    return <div className={`inline-block ${className}`}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`inline-block ${className}`}
    >
      <motion.div style={{ x: springX, y: springY }} whileTap={{ scale: 0.97 }}>
        {children}
      </motion.div>
    </div>
  );
}
