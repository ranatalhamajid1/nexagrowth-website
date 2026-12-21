"use client";
import React, { useEffect, useRef, useState } from "react";

interface NexaMotionIntroProps {
  onComplete: () => void;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Vec2 {
  x: number;
  y: number;
  z: number;
  scale: number;
}

interface PolyFace {
  pts: Vec2[];
  depth: number;
  fill: string;
  stroke?: string;
  alpha?: number;
}

interface Segment2D {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  thickness?: number;
}

const TOTAL_DURATION = 4.45;

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function easeOutExpo(x: number) {
  return x >= 1 ? 1 : 1 - Math.pow(2, -10 * x);
}

function easeInOutCubic(x: number) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function normalize(v: Vec3): Vec3 {
  const len = Math.hypot(v.x, v.y, v.z) || 1;
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}

function dot(a: Vec3, b: Vec3) {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

function cross(a: Vec3, b: Vec3): Vec3 {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
}

function sub(a: Vec3, b: Vec3): Vec3 {
  return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z };
}

function shadeHex(hex: string, factor: number): string {
  const num = parseInt(hex.replace("#", ""), 16);
  const r = clamp(Math.round(((num >> 16) & 255) * factor), 0, 255);
  const g = clamp(Math.round(((num >> 8) & 255) * factor), 0, 255);
  const b = clamp(Math.round((num & 255) * factor), 0, 255);
  return `rgb(${r},${g},${b})`;
}

const LETTER_STROKES: Record<string, { widthScale: number; segs: Segment2D[] }> = {
  N: {
    widthScale: 1.0,
    segs: [
      { x0: 0.14, y0: 0.0, x1: 0.14, y1: 1.0 },
      { x0: 0.86, y0: 0.0, x1: 0.86, y1: 1.0 },
      { x0: 0.16, y0: 0.05, x1: 0.84, y1: 0.95, thickness: 0.95 },
    ],
  },
  E: {
    widthScale: 0.92,
    segs: [
      { x0: 0.16, y0: 0.0, x1: 0.16, y1: 1.0 },
      { x0: 0.16, y0: 0.1, x1: 0.94, y1: 0.1 },
      { x0: 0.16, y0: 0.5, x1: 0.82, y1: 0.5 },
      { x0: 0.16, y0: 0.9, x1: 0.94, y1: 0.9 },
    ],
  },
  X: {
    widthScale: 0.98,
    segs: [
      { x0: 0.12, y0: 0.02, x1: 0.88, y1: 0.98, thickness: 0.98 },
      { x0: 0.88, y0: 0.02, x1: 0.12, y1: 0.98, thickness: 0.98 },
    ],
  },
  A: {
    widthScale: 1.02,
    segs: [
      { x0: 0.5, y0: 0.02, x1: 0.1, y1: 1.0, thickness: 0.95 },
      { x0: 0.5, y0: 0.02, x1: 0.9, y1: 1.0, thickness: 0.95 },
      { x0: 0.24, y0: 0.66, x1: 0.76, y1: 0.66, thickness: 0.88 },
    ],
  },
  M: {
    widthScale: 1.18,
    segs: [
      { x0: 0.12, y0: 0.0, x1: 0.12, y1: 1.0 },
      { x0: 0.88, y0: 0.0, x1: 0.88, y1: 1.0 },
      { x0: 0.14, y0: 0.05, x1: 0.5, y1: 0.62, thickness: 0.92 },
      { x0: 0.86, y0: 0.05, x1: 0.5, y1: 0.62, thickness: 0.92 },
    ],
  },
  O: {
    widthScale: 1.0,
    segs: [
      { x0: 0.15, y0: 0.04, x1: 0.15, y1: 0.96 },
      { x0: 0.85, y0: 0.04, x1: 0.85, y1: 0.96 },
      { x0: 0.12, y0: 0.1, x1: 0.88, y1: 0.1 },
      { x0: 0.12, y0: 0.9, x1: 0.88, y1: 0.9 },
    ],
  },
  T: {
    widthScale: 0.92,
    segs: [
      { x0: 0.04, y0: 0.1, x1: 0.96, y1: 0.1 },
      { x0: 0.5, y0: 0.1, x1: 0.5, y1: 1.0 },
    ],
  },
  I: {
    widthScale: 0.42,
    segs: [{ x0: 0.5, y0: 0.0, x1: 0.5, y1: 1.0 }],
  },
};

const WORDMARK_LETTERS = [
  { char: "N", group: "left", order: 3 },
  { char: "E", group: "left", order: 2 },
  { char: "X", group: "left", order: 1 },
  { char: "A", group: "left", order: 0 },
  { char: "SLASH", group: "center", order: -1 },
  { char: "M", group: "right", order: 0 },
  { char: "O", group: "right", order: 1 },
  { char: "T", group: "right", order: 2 },
  { char: "I", group: "right", order: 3 },
  { char: "O", group: "right", order: 4 },
  { char: "N", group: "right", order: 5 },
] as const;

export default function NexaMotionIntro({ onComplete }: NexaMotionIntroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const doneRef = useRef(false);
  const [exiting, setExiting] = useState(false);
  const [subtitleVisible, setSubtitleVisible] = useState(false);
  const [progressPct, setProgressPct] = useState(0);

  const finishIntro = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    setExiting(true);
    window.setTimeout(() => {
      onComplete();
    }, 520);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") finishIntro();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      onComplete();
      return;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      onComplete();
      return;
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    let isMobile = width < 640;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      isMobile = width < 640;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const startTs = performance.now();
    let rafId = 0;
    let lastUiSync = 0;
    const LIGHT_DIR = normalize({ x: 0.42, y: -0.72, z: 0.55 });

    const baseUnitW = 46;
    const letterH = 78;
    const strokeW = 10.5;
    const gap = 13;
    const slashGap = 36;

    const slots: Array<{ char: string; xStart: number; w: number; order: number; group: string }> = [];
    let cursor = 0;
    WORDMARK_LETTERS.forEach((item) => {
      if (item.char === "SLASH") {
        slots.push({ char: "SLASH", xStart: cursor, w: slashGap, order: -1, group: "center" });
        cursor += slashGap + gap;
      } else {
        const def = LETTER_STROKES[item.char];
        const w = baseUnitW * def.widthScale;
        slots.push({ char: item.char, xStart: cursor, w, order: item.order, group: item.group });
        cursor += w + gap;
      }
    });
    const totalW = cursor - gap;
    const xShift = -totalW / 2;

    const renderFrame = (now: number) => {
      const t = (now - startTs) / 1000;

      if (t >= 1.85) {
        setSubtitleVisible(true);
      }

      if (now - lastUiSync > 50) {
        lastUiSync = now;
        setProgressPct(clamp((t / (TOTAL_DURATION - 0.5)) * 100, 0, 100));
      }

      if (t >= TOTAL_DURATION - 0.5) {
        finishIntro();
      }

      let yaw = -0.38;
      let pitch = 0.24;
      if (t < 1.8) {
        const u = easeInOutCubic(clamp(t / 1.8, 0, 1));
        yaw = -0.38 + u * 0.14;
        pitch = 0.28 - u * 0.08;
      } else {
        const u = easeInOutCubic(clamp((t - 1.8) / 2.0, 0, 1));
        yaw = -0.24 + Math.sin(u * Math.PI) * 0.52 + u * 0.24;
        pitch = 0.2 - u * 0.07;
      }

      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);

      const targetSpan = totalW + 90;
      const fov = Math.min(width * 1.15, 1180);
      const camDist = clamp((targetSpan * fov) / Math.max(width * 0.84, 300), 660, 1480);
      const cx = width * 0.5;
      const cy = height * 0.46;

      const transform = (v: Vec3): Vec3 => {
        const x1 = v.x * cosY - v.z * sinY;
        const z1 = v.x * sinY + v.z * cosY;
        const y2 = v.y * cosP - z1 * sinP;
        const z2 = v.y * sinP + z1 * cosP;
        return { x: x1, y: y2, z: z2 };
      };

      const project = (v: Vec3): Vec2 => {
        const tv = transform(v);
        const depth = camDist + tv.z;
        const scale = fov / Math.max(160, depth);
        return {
          x: cx + tv.x * scale,
          y: cy + tv.y * scale,
          z: tv.z,
          scale,
        };
      };

      ctx.fillStyle = "#0B0B0A";
      ctx.fillRect(0, 0, width, height);

      const spot = ctx.createRadialGradient(cx, cy * 0.9, 24, cx, cy, Math.max(width, height) * 0.65);
      spot.addColorStop(0, "rgba(242, 239, 233, 0.075)");
      spot.addColorStop(0.38, "rgba(230, 59, 25, 0.05)");
      spot.addColorStop(1, "rgba(0, 0, 0, 0.6)");
      ctx.fillStyle = spot;
      ctx.fillRect(0, 0, width, height);

      const floorY = 74;
      const gridAlpha = easeOutExpo(clamp(t / 0.7, 0, 1)) * 0.08;
      const gridHalfX = 440;
      const gridHalfZ = 240;
      const step = isMobile ? 88 : 55;
      ctx.lineWidth = 1;
      for (let gx = -gridHalfX; gx <= gridHalfX; gx += step) {
        const p1 = project({ x: gx, y: floorY, z: -gridHalfZ });
        const p2 = project({ x: gx, y: floorY, z: gridHalfZ });
        ctx.strokeStyle = gx === 0 ? `rgba(230, 59, 25, ${gridAlpha * 3.2})` : `rgba(242, 239, 233, ${gridAlpha})`;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }
      for (let gz = -gridHalfZ; gz <= gridHalfZ; gz += step) {
        const p1 = project({ x: -gridHalfX, y: floorY, z: gz });
        const p2 = project({ x: gridHalfX, y: floorY, z: gz });
        ctx.strokeStyle = `rgba(242, 239, 233, ${gridAlpha})`;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }

      const shadowEnv = easeOutExpo(clamp((t - 0.3) / 1.1, 0, 1));
      if (shadowEnv > 0.02) {
        const sc = project({ x: 0, y: floorY - 1, z: 0 });
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(sc.x, sc.y, 285 * sc.scale * shadowEnv, 34 * sc.scale, 0, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 0, 0, ${0.62 * shadowEnv})`;
        ctx.fill();
        ctx.restore();
      }

      const faces: PolyFace[] = [];

      const pushExtrudedBar = (
        x0: number,
        y0: number,
        x1: number,
        y1: number,
        thickness: number,
        zCenter: number,
        depth: number,
        frontHex: string,
        sideHex: string,
        alpha = 1
      ) => {
        if (alpha <= 0.02) return;
        const dx = x1 - x0;
        const dy = y1 - y0;
        const len = Math.hypot(dx, dy) || 1;
        const nx = (-dy / len) * (thickness / 2);
        const ny = (dx / len) * (thickness / 2);
        const hz = depth / 2;

        const verts: Vec3[] = [
          { x: x0 - nx, y: y0 - ny, z: zCenter - hz },
          { x: x0 + nx, y: y0 + ny, z: zCenter - hz },
          { x: x1 + nx, y: y1 + ny, z: zCenter - hz },
          { x: x1 - nx, y: y1 - ny, z: zCenter - hz },
          { x: x0 - nx, y: y0 - ny, z: zCenter + hz },
          { x: x0 + nx, y: y0 + ny, z: zCenter + hz },
          { x: x1 + nx, y: y1 + ny, z: zCenter + hz },
          { x: x1 - nx, y: y1 - ny, z: zCenter + hz },
        ];

        const quads: Array<{ idx: [number, number, number, number]; isFront: boolean }> = [
          { idx: [0, 1, 2, 3], isFront: true },
          { idx: [5, 4, 7, 6], isFront: false },
          { idx: [4, 0, 3, 7], isFront: false },
          { idx: [1, 5, 6, 2], isFront: false },
          { idx: [4, 5, 1, 0], isFront: false },
          { idx: [3, 2, 6, 7], isFront: false },
        ];

        for (const q of quads) {
          const v0 = verts[q.idx[0]];
          const v1 = verts[q.idx[1]];
          const v2 = verts[q.idx[2]];
          const v3 = verts[q.idx[3]];
          const tv0 = transform(v0);
          const tv1 = transform(v1);
          const tv2 = transform(v2);
          const tv3 = transform(v3);

          const n = normalize(cross(sub(tv1, tv0), sub(tv2, tv0)));
          const diffuse = clamp(dot(n, LIGHT_DIR) * 0.45 + 0.72, 0.36, 1.18);
          const faceDepth = (tv0.z + tv1.z + tv2.z + tv3.z) * 0.25;
          const color = q.isFront ? frontHex : sideHex;

          faces.push({
            pts: [project(v0), project(v1), project(v2), project(v3)],
            depth: faceDepth,
            fill: shadeHex(color, q.isFront ? clamp(diffuse, 0.85, 1.08) : diffuse),
            stroke: q.isFront ? "rgba(255,255,255,0.16)" : "rgba(11,11,10,0.48)",
            alpha,
          });
        }
      };

      const slashSlot = slots.find((s) => s.char === "SLASH");
      const slashEnv = easeOutExpo(clamp((t - 0.08) / 0.82, 0, 1));
      if (slashSlot && slashEnv > 0.01) {
        const sxCenter = xShift + slashSlot.xStart + slashSlot.w * 0.5;
        const slashLen = 132 * slashEnv;
        const halfDx = slashLen * 0.24;
        const halfDy = slashLen * 0.52;
        pushExtrudedBar(
          sxCenter + halfDx,
          -halfDy,
          sxCenter - halfDx,
          halfDy,
          13.5,
          -4,
          36,
          "#E63B19",
          "#8E1F0A",
          slashEnv
        );
      }

      const topY = -letterH * 0.5;
      slots.forEach((slot) => {
        if (slot.char === "SLASH") return;
        const def = LETTER_STROKES[slot.char];
        if (!def) return;

        const tStart = 0.58 + slot.order * 0.13 + (slot.group === "right" ? 0.06 : 0);
        const env = easeOutExpo(clamp((t - tStart) / 0.62, 0, 1));
        if (env <= 0.01) return;

        const zSlide = (1 - env) * -110;
        const ySlide = (1 - env) * 26;
        const letterX = xShift + slot.xStart;

        const frontColor = slot.group === "left" ? "#F5F2EC" : "#E8E3D9";
        const sideColor = slot.group === "left" ? "#6F6B64" : "#5D5952";

        def.segs.forEach((seg) => {
          const sx0 = letterX + seg.x0 * slot.w;
          const sy0 = topY + seg.y0 * letterH + ySlide;
          const sx1 = letterX + seg.x1 * slot.w;
          const sy1 = topY + seg.y1 * letterH + ySlide;
          pushExtrudedBar(
            sx0,
            sy0,
            sx1,
            sy1,
            strokeW * (seg.thickness ?? 1),
            zSlide,
            26,
            frontColor,
            sideColor,
            env
          );
        });
      });

      faces.sort((a, b) => b.depth - a.depth);

      for (const face of faces) {
        ctx.save();
        ctx.globalAlpha = face.alpha ?? 1;
        ctx.beginPath();
        ctx.moveTo(face.pts[0].x, face.pts[0].y);
        for (let i = 1; i < face.pts.length; i++) {
          ctx.lineTo(face.pts[i].x, face.pts[i].y);
        }
        ctx.closePath();
        ctx.fillStyle = face.fill;
        ctx.fill();
        if (face.stroke) {
          ctx.strokeStyle = face.stroke;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }
        ctx.restore();
      }

      if (!doneRef.current) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="NEXAMOTION — Motion Studio by NexaGrowth 3D Introduction"
      className={`fixed inset-0 z-[9999] bg-[#0B0B0A] text-[#F2EFE9] overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        exiting ? "-translate-y-full opacity-0 pointer-events-none" : "translate-y-0 opacity-100"
      }`}
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />

      <div className="relative z-20 flex items-center justify-between px-6 sm:px-10 pt-6 sm:pt-8">
        <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.16em] uppercase text-[#A19D93]">
          <span className="w-2 h-2 bg-[#E63B19] inline-block" aria-hidden="true" />
          <span>NEXAGROWTH // DIVISION 03</span>
        </div>

        <button
          type="button"
          onClick={finishIntro}
          className="px-3.5 py-1.5 font-mono text-[11px] tracking-[0.14em] uppercase border border-white/25 text-[#F2EFE9] bg-[#0B0B0A]/70 backdrop-blur-sm hover:border-[#E63B19] hover:text-[#E63B19] transition-colors cursor-pointer"
          aria-label="Skip NEXAMOTION 3D intro"
        >
          Skip Intro &rarr;
        </button>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-[16%] sm:bottom-[18%] z-20 flex flex-col items-center px-6 text-center">
        <div
          className={`transition-all duration-700 ease-out ${
            subtitleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
          }`}
        >
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="w-8 h-[1px] bg-[#E63B19]" aria-hidden="true" />
            <p className="font-mono text-[11.5px] sm:text-[13px] tracking-[0.26em] uppercase text-[#F2EFE9]">
              MOTION STUDIO BY NEXAGROWTH
            </p>
            <span className="w-8 h-[1px] bg-[#E63B19]" aria-hidden="true" />
          </div>
          <p className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[#8A857C]">
            SAAS LAUNCH FILMS · UI MOTION · BRAND IDENTITY
          </p>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-6 sm:inset-x-10 bottom-6 z-20 flex items-center gap-4">
        <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#8A857C] shrink-0">
          NEXAMOTION 3D
        </span>
        <div className="h-[2px] flex-1 bg-white/12 overflow-hidden">
          <div
            className="h-full bg-[#E63B19] transition-[width] duration-75"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#8A857C] tabular-nums shrink-0">
          {Math.round(progressPct)}%
        </span>
      </div>
    </div>
  );
}
