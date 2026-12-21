"use client";
import React, { useEffect, useRef } from "react";

export type ShowcaseMode = "web" | "ai" | "seo" | "commerce";

interface Hero3DEcosystemCanvasProps {
  mode: ShowcaseMode;
  onReady?: () => void;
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
  lineWidth?: number;
  alpha?: number;
}

const MODE_META: Record<
  ShowcaseMode,
  { code: string; label: string; yaw: number; pitch: number; accent: string }
> = {
  web: {
    code: "01",
    label: "WEB & SAAS ARCHITECTURE",
    yaw: -0.44,
    pitch: 0.34,
    accent: "#E63B19",
  },
  ai: {
    code: "02",
    label: "AI WORKFLOWS & GATES",
    yaw: 0.28,
    pitch: 0.38,
    accent: "#E8682C",
  },
  seo: {
    code: "03",
    label: "CREATIVE & TECHNICAL SEO",
    yaw: -0.18,
    pitch: 0.30,
    accent: "#E63B19",
  },
  commerce: {
    code: "04",
    label: "E-COMMERCE STOREFRONT",
    yaw: 0.46,
    pitch: 0.33,
    accent: "#E8682C",
  },
};

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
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

export default function Hero3DEcosystemCanvas({ mode, onReady }: Hero3DEcosystemCanvasProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const modeRef = useRef<ShowcaseMode>(mode);
  const redrawRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    modeRef.current = mode;
    if (redrawRef.current) redrawRef.current();
  }, [mode]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const isReduced = mq.matches;

    let width = 560;
    let height = 385;
    let isMobile = window.innerWidth < 640;

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      isMobile = window.innerWidth < 640;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      width = Math.max(260, Math.floor(rect.width));
      height = Math.max(200, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    if (ro) ro.observe(wrap);
    window.addEventListener("resize", resize);

    let pointerX = 0;
    let pointerY = 0;
    let targetPtrX = 0;
    let targetPtrY = 0;

    const initialMeta = MODE_META[modeRef.current];
    let camYaw = initialMeta.yaw;
    let camPitch = initialMeta.pitch;

    const weights: Record<ShowcaseMode, number> = {
      web: modeRef.current === "web" ? 1 : 0,
      ai: modeRef.current === "ai" ? 1 : 0,
      seo: modeRef.current === "seo" ? 1 : 0,
      commerce: modeRef.current === "commerce" ? 1 : 0,
    };

    let isVisible = true;
    let rafId = 0;
    let readySignaled = false;
    const startTs = performance.now();

    const onPointerMove = (e: PointerEvent) => {
      if (isReduced || e.pointerType === "touch") return;
      const r = wrap.getBoundingClientRect();
      targetPtrX = clamp(((e.clientX - r.left) / r.width - 0.5) * 2, -1, 1);
      targetPtrY = clamp(((e.clientY - r.top) / r.height - 0.5) * 2, -1, 1);
    };
    const onPointerLeave = () => {
      targetPtrX = 0;
      targetPtrY = 0;
    };

    wrap.addEventListener("pointermove", onPointerMove);
    wrap.addEventListener("pointerleave", onPointerLeave);

    let io: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.05 }
      );
      io.observe(wrap);
    }

    const LIGHT_DIR = normalize({ x: 0.45, y: -0.78, z: 0.42 });

    const renderFrame = (now: number) => {
      const elapsedSec = isReduced ? 2.4 : (now - startTs) / 1000;
      const activeMode = modeRef.current;
      const meta = MODE_META[activeMode];

      const lerpRate = isReduced ? 1 : 0.095;
      (["web", "ai", "seo", "commerce"] as ShowcaseMode[]).forEach((m) => {
        const target = m === activeMode ? 1 : 0;
        weights[m] += (target - weights[m]) * lerpRate;
        if (Math.abs(target - weights[m]) < 0.004) weights[m] = target;
      });

      pointerX += (targetPtrX - pointerX) * 0.08;
      pointerY += (targetPtrY - pointerY) * 0.08;

      const orbitBreath = isReduced ? 0 : Math.sin(elapsedSec * 0.65) * 0.14;
      const pitchBreath = isReduced ? 0 : Math.cos(elapsedSec * 0.55) * 0.035;

      const desiredYaw = meta.yaw + orbitBreath + pointerX * 0.24;
      const desiredPitch = meta.pitch + pitchBreath - pointerY * 0.12;
      camYaw += (desiredYaw - camYaw) * (isReduced ? 1 : 0.085);
      camPitch += (desiredPitch - camPitch) * (isReduced ? 1 : 0.085);

      const cosY = Math.cos(camYaw);
      const sinY = Math.sin(camYaw);
      const cosP = Math.cos(camPitch);
      const sinP = Math.sin(camPitch);

      const scaleUnit = Math.min(width / 540, height / 370);
      const fov = 560 * scaleUnit;
      const camDist = isMobile ? 640 : 570;
      const cx = width * 0.5;
      const cy = height * 0.44;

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
        const scale = fov / Math.max(120, depth);
        return {
          x: cx + tv.x * scale,
          y: cy + tv.y * scale,
          z: tv.z,
          scale,
        };
      };

      ctx.fillStyle = "#0C0F13";
      ctx.fillRect(0, 0, width, height);

      const keyGrad = ctx.createRadialGradient(
        cx,
        cy * 0.85,
        16,
        cx,
        cy,
        Math.max(width, height) * 0.72
      );
      keyGrad.addColorStop(0, "rgba(232, 104, 44, 0.11)");
      keyGrad.addColorStop(0.45, "rgba(242, 239, 233, 0.035)");
      keyGrad.addColorStop(1, "rgba(6, 8, 10, 0.55)");
      ctx.fillStyle = keyGrad;
      ctx.fillRect(0, 0, width, height);

      const floorY = 90;
      const gridHalf = isMobile ? 192 : 240;
      const gridStep = isMobile ? 64 : 48;
      ctx.lineWidth = 1;
      for (let g = -gridHalf; g <= gridHalf; g += gridStep) {
        const isAxis = g === 0;
        ctx.strokeStyle = isAxis ? "rgba(230, 59, 25, 0.28)" : "rgba(232, 236, 239, 0.065)";
        const a1 = project({ x: g, y: floorY, z: -gridHalf });
        const a2 = project({ x: g, y: floorY, z: gridHalf });
        ctx.beginPath();
        ctx.moveTo(a1.x, a1.y);
        ctx.lineTo(a2.x, a2.y);
        ctx.stroke();

        const b1 = project({ x: -gridHalf, y: floorY, z: g });
        const b2 = project({ x: gridHalf, y: floorY, z: g });
        ctx.beginPath();
        ctx.moveTo(b1.x, b1.y);
        ctx.lineTo(b2.x, b2.y);
        ctx.stroke();
      }

      const shadowC = project({ x: 0, y: floorY - 1, z: 0 });
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(
        shadowC.x,
        shadowC.y,
        92 * shadowC.scale,
        32 * shadowC.scale,
        0,
        0,
        Math.PI * 2
      );
      ctx.fillStyle = "rgba(0, 0, 0, 0.54)";
      ctx.fill();
      ctx.restore();

      if (weights.seo > 0.03) {
        const w = weights.seo;
        const gx = -126;
        const gz = -24;
        for (let r = 1; r <= (isMobile ? 2 : 3); r++) {
          const rad = (20 + r * 20 + ((elapsedSec * 16) % 20)) * w;
          ctx.beginPath();
          for (let i = 0; i <= 32; i++) {
            const a = (i / 32) * Math.PI * 2;
            const pt = project({
              x: gx + Math.cos(a) * rad,
              y: floorY - 2,
              z: gz + Math.sin(a) * rad,
            });
            if (i === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          }
          ctx.strokeStyle = `rgba(230, 59, 25, ${(0.38 - r * 0.09) * w})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }

      if (weights.ai > 0.03) {
        const w = weights.ai;
        const ringRad = 138 * (0.85 + 0.15 * w);
        const rotAngle = elapsedSec * 0.45;
        ctx.save();
        ctx.beginPath();
        const segs = 48;
        for (let i = 0; i <= segs; i++) {
          const a = (i / segs) * Math.PI * 2 + rotAngle;
          const rx = Math.cos(a) * ringRad;
          const rz = Math.sin(a) * ringRad;
          const ry = -10 + Math.sin(a) * 26;
          const p = project({ x: rx, y: ry, z: rz });
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = `rgba(232, 104, 44, ${0.58 * w})`;
        ctx.lineWidth = 1.5;
        ctx.setLineDash([6, 4]);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }

      const faces: PolyFace[] = [];

      const pushPrism = (
        verts: Vec3[],
        baseColor: string,
        strokeColor = "rgba(12,15,19,0.52)",
        alpha = 1
      ) => {
        if (alpha <= 0.02) return;
        const quads = [
          [0, 1, 2, 3],
          [5, 4, 7, 6],
          [4, 0, 3, 7],
          [1, 5, 6, 2],
          [4, 5, 1, 0],
          [3, 2, 6, 7],
        ];
        for (const q of quads) {
          const v0 = verts[q[0]];
          const v1 = verts[q[1]];
          const v2 = verts[q[2]];
          const v3 = verts[q[3]];
          const tv0 = transform(v0);
          const tv1 = transform(v1);
          const tv2 = transform(v2);
          const tv3 = transform(v3);

          const n = normalize(cross(sub(tv1, tv0), sub(tv2, tv0)));
          const diffuse = clamp(dot(n, LIGHT_DIR) * 0.48 + 0.65, 0.34, 1.18);
          const depth = (tv0.z + tv1.z + tv2.z + tv3.z) * 0.25;
          faces.push({
            pts: [project(v0), project(v1), project(v2), project(v3)],
            depth,
            fill: shadeHex(baseColor, diffuse),
            stroke: strokeColor,
            lineWidth: 0.85,
            alpha,
          });
        }
      };

      const makeBox = (cx0: number, cy0: number, cz0: number, w: number, h: number, d: number): Vec3[] => {
        const hw = w / 2;
        const hh = h / 2;
        const hd = d / 2;
        return [
          { x: cx0 - hw, y: cy0 - hh, z: cz0 - hd },
          { x: cx0 + hw, y: cy0 - hh, z: cz0 - hd },
          { x: cx0 + hw, y: cy0 + hh, z: cz0 - hd },
          { x: cx0 - hw, y: cy0 + hh, z: cz0 - hd },
          { x: cx0 - hw, y: cy0 - hh, z: cz0 + hd },
          { x: cx0 + hw, y: cy0 - hh, z: cz0 + hd },
          { x: cx0 + hw, y: cy0 + hh, z: cz0 + hd },
          { x: cx0 - hw, y: cy0 + hh, z: cz0 + hd },
        ];
      };

      const nBaseY = floorY - 14;
      const nHeight = 114;
      const nTopY = nBaseY - nHeight;
      const nDepth = 24;

      pushPrism(makeBox(0, floorY - 5, 0, 106, 10, 58), "#1A1E24", "rgba(242,239,233,0.18)", 1);
      pushPrism(makeBox(-30, (nBaseY + nTopY) / 2, 0, 18, nHeight, nDepth), "#EDE9E1", "rgba(17,17,16,0.35)", 1);
      pushPrism(makeBox(30, (nBaseY + nTopY) / 2, 0, 18, nHeight, nDepth), "#EDE9E1", "rgba(17,17,16,0.35)", 1);
      const dh = 14;
      pushPrism(
        [
          { x: -37, y: nTopY, z: -dh },
          { x: -18, y: nTopY, z: -dh },
          { x: 37, y: nBaseY, z: -dh },
          { x: 18, y: nBaseY, z: -dh },
          { x: -37, y: nTopY, z: dh },
          { x: -18, y: nTopY, z: dh },
          { x: 37, y: nBaseY, z: dh },
          { x: 18, y: nBaseY, z: dh },
        ],
        "#E63B19",
        "rgba(255,255,255,0.25)",
        1
      );

      if (weights.web > 0.02) {
        const w = weights.web;
        const bob = isReduced ? 0 : Math.sin(elapsedSec * 1.5) * 4;
        const lift = (1 - w) * 34;

        const bx = 128;
        const by = 4 + bob + lift;
        const bz = 24;
        pushPrism(makeBox(bx, by, bz, 114, 78, 8), "#1B2027", "rgba(232,236,239,0.32)", w);
        pushPrism(makeBox(bx, by - 32, bz - 5, 110, 10, 3), "#2A313C", "rgba(232,236,239,0.22)", w);
        pushPrism(makeBox(bx - 30, by + 5, bz - 11, 38, 48, 4), "#EDE9E1", "rgba(17,17,16,0.38)", w);
        pushPrism(makeBox(bx + 20, by - 7, bz - 16, 48, 22, 4), "#E63B19", "rgba(255,255,255,0.28)", w);
        pushPrism(makeBox(bx + 20, by + 20, bz - 13, 48, 18, 4), "#2C3440", "rgba(232,236,239,0.24)", w);
        pushPrism(makeBox(bx, floorY - 4, bz, 94, 7, 36), "#181C22", "rgba(232,236,239,0.14)", w);

        const lx = -124;
        const ly = -22 - bob * 0.7 + lift;
        const lz = -34;
        pushPrism(makeBox(lx, ly, lz, 96, 66, 7), "#191E25", "rgba(232,236,239,0.26)", w);
        pushPrism(makeBox(lx - 14, ly - 14, lz - 9, 52, 8, 3), "#E63B19", "rgba(255,255,255,0.24)", w);
        pushPrism(makeBox(lx - 6, ly + 1, lz - 9, 68, 8, 3), "#D8D3C8", "rgba(17,17,16,0.3)", w);
        pushPrism(makeBox(lx - 18, ly + 16, lz - 9, 44, 8, 3), "#6E7D8C", "rgba(232,236,239,0.2)", w);
      }

      if (weights.ai > 0.02) {
        const w = weights.ai;
        const lift = (1 - w) * 32;
        const pulse = isReduced ? 0 : Math.sin(elapsedSec * 2.2) * 4;

        const nodes = [
          { x: -128, y: -12 + pulse + lift, z: -26, cap: "#EDE9E1", core: "#E63B19" },
          { x: 126, y: -30 - pulse * 0.8 + lift, z: -38, cap: "#EDE9E1", core: "#E8682C" },
          { x: 108, y: 24 + pulse * 0.6 + lift, z: 68, cap: "#D6D1C7", core: "#E63B19" },
        ];
        nodes.forEach((n) => {
          pushPrism(makeBox(n.x, n.y, n.z, 46, 32, 36), "#1C2129", "rgba(232,236,239,0.28)", w);
          pushPrism(makeBox(n.x, n.y - 19, n.z, 36, 7, 28), n.cap, "rgba(17,17,16,0.35)", w);
          pushPrism(makeBox(n.x, n.y + 2, n.z - 19, 26, 10, 4), n.core, "rgba(255,255,255,0.3)", w);
          pushPrism(makeBox(n.x, floorY - 4, n.z, 38, 6, 30), "#15191F", "rgba(232,236,239,0.12)", w);
        });

        const rx = -104;
        const rz = 58;
        for (let k = 0; k < 3; k++) {
          const ky = floorY - 12 - k * 17 + lift;
          pushPrism(
            makeBox(rx, ky, rz, 56 - k * 6, 10, 40 - k * 4),
            k === 2 ? "#E63B19" : k === 1 ? "#EDE9E1" : "#28303A",
            "rgba(12,15,19,0.45)",
            w
          );
        }
      }

      if (weights.seo > 0.02) {
        const w = weights.seo;
        const lift = (1 - w) * 30;
        const floatY = isReduced ? 0 : Math.sin(elapsedSec * 1.45) * 4.5;

        const bars = [
          { x: -162, z: -8, h: 30, c: "#2C323B" },
          { x: -142, z: -18, h: 48, c: "#3E4652" },
          { x: -122, z: -28, h: 68, c: "#616B7A" },
          { x: -102, z: -38, h: 90, c: "#EDE9E1" },
          { x: -82, z: -48, h: 116, c: "#E63B19" },
        ];
        pushPrism(makeBox(-122, floorY - 4, -28, 114, 7, 62), "#171B21", "rgba(232,236,239,0.14)", w);
        bars.forEach((b) => {
          const bh = Math.max(4, b.h * w);
          pushPrism(makeBox(b.x, floorY - 8 - bh / 2, b.z, 15, bh, 15), b.c, "rgba(12,15,19,0.45)", w);
        });

        const frames = [
          { x: 96, y: -46 + floatY + lift, z: -42, c: "#181C22", edge: "rgba(232,236,239,0.42)" },
          { x: 118, y: -32 + floatY * 0.7 + lift, z: -18, c: "#242A33", edge: "rgba(230,59,25,0.8)" },
          { x: 140, y: -18 + floatY * 0.4 + lift, z: 6, c: "#EDE9E1", edge: "rgba(17,17,16,0.4)" },
        ];
        frames.forEach((f) => {
          pushPrism(makeBox(f.x, f.y, f.z, 84, 48, 3), f.c, f.edge, w);
        });
        pushPrism(makeBox(118, 24 + floatY * 0.35 + lift, -10, 108, 6, 5), "#E63B19", "rgba(255,255,255,0.28)", w);
      }

      if (weights.commerce > 0.02) {
        const w = weights.commerce;
        const lift = (1 - w) * 32;
        const bob = isReduced ? 0 : Math.sin(elapsedSec * 1.6) * 3.5;

        const sx = -122;
        const sz = 14;
        pushPrism(makeBox(sx, floorY - 5, sz, 110, 9, 68), "#1B2027", "rgba(232,236,239,0.2)", w);
        pushPrism(makeBox(sx, floorY - 82 + lift, sz - 24, 108, 12, 16), "#272E38", "rgba(232,236,239,0.28)", w);
        pushPrism(makeBox(sx, floorY - 82 + lift, sz - 33, 46, 5, 3), "#E63B19", "rgba(255,255,255,0.28)", w);
        pushPrism(makeBox(sx - 48, floorY - 44 + lift, sz - 24, 9, 72, 12), "#303844", "rgba(232,236,239,0.18)", w);
        pushPrism(makeBox(sx + 48, floorY - 44 + lift, sz - 24, 9, 72, 12), "#303844", "rgba(232,236,239,0.18)", w);
        pushPrism(makeBox(sx - 26, floorY - 26 + bob * 0.5 + lift, sz + 4, 20, 30, 20), "#EDE9E1", "rgba(17,17,16,0.38)", w);
        pushPrism(makeBox(sx, floorY - 34 - bob * 0.6 + lift, sz - 2, 24, 42, 24), "#E63B19", "rgba(255,255,255,0.28)", w);
        pushPrism(makeBox(sx + 26, floorY - 22 + bob * 0.4 + lift, sz + 8, 20, 24, 20), "#BFC6CF", "rgba(17,17,16,0.35)", w);

        const steps = [
          { x: 96, z: 42, h: 24, c: "#2A323D" },
          { x: 124, z: 16, h: 42, c: "#EDE9E1" },
          { x: 152, z: -12, h: 64, c: "#E63B19" },
        ];
        steps.forEach((st) => {
          pushPrism(makeBox(st.x, floorY - 4 - st.h / 2 + lift, st.z, 26, st.h, 26), st.c, "rgba(12,15,19,0.45)", w);
        });
      }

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
          ctx.lineWidth = face.lineWidth || 0.85;
          ctx.stroke();
        }
        ctx.restore();
      }

      const drawConduit = (p0: Vec3, ctrl: Vec3, p1: Vec3, w: number, offset: number) => {
        if (w <= 0.06) return;
        ctx.save();
        ctx.globalAlpha = w;
        ctx.beginPath();
        const steps = 24;
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const m = 1 - u;
          const pt3: Vec3 = {
            x: m * m * p0.x + 2 * m * u * ctrl.x + u * u * p1.x,
            y: m * m * p0.y + 2 * m * u * ctrl.y + u * u * p1.y,
            z: m * m * p0.z + 2 * m * u * ctrl.z + u * u * p1.z,
          };
          const p2 = project(pt3);
          if (i === 0) ctx.moveTo(p2.x, p2.y);
          else ctx.lineTo(p2.x, p2.y);
        }
        ctx.strokeStyle = "rgba(230, 59, 25, 0.72)";
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        const pu = isReduced ? 0.55 : (elapsedSec * 0.45 + offset) % 1;
        const pm = 1 - pu;
        const pkt2 = project({
          x: pm * pm * p0.x + 2 * pm * pu * ctrl.x + pu * pu * p1.x,
          y: pm * pm * p0.y + 2 * pm * pu * ctrl.y + pu * pu * p1.y,
          z: pm * pm * p0.z + 2 * pm * pu * ctrl.z + pu * pu * p1.z,
        });
        ctx.beginPath();
        ctx.arc(pkt2.x, pkt2.y, 3.6, 0, Math.PI * 2);
        ctx.fillStyle = "#F2EFE9";
        ctx.fill();
        ctx.beginPath();
        ctx.arc(pkt2.x, pkt2.y, 7, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(230, 59, 25, 0.75)";
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.restore();
      };

      drawConduit({ x: 74, y: 10, z: 20 }, { x: 48, y: 38, z: 14 }, { x: 26, y: 24, z: 0 }, weights.web, 0.1);
      drawConduit({ x: -78, y: -16, z: -26 }, { x: -46, y: -42, z: -14 }, { x: -24, y: -16, z: 0 }, weights.web, 0.55);

      drawConduit({ x: -102, y: -10, z: -24 }, { x: -58, y: -46, z: -12 }, { x: -24, y: -18, z: 0 }, weights.ai, 0.0);
      drawConduit({ x: 102, y: -24, z: -32 }, { x: 56, y: -56, z: -16 }, { x: 24, y: -26, z: 0 }, weights.ai, 0.35);
      drawConduit({ x: 86, y: 24, z: 54 }, { x: 48, y: 48, z: 28 }, { x: 24, y: 24, z: 0 }, weights.ai, 0.7);

      drawConduit({ x: -82, y: -24, z: -48 }, { x: -48, y: -52, z: -24 }, { x: -24, y: -24, z: 0 }, weights.seo, 0.15);
      drawConduit({ x: 84, y: -26, z: -16 }, { x: 48, y: -48, z: -8 }, { x: 22, y: -20, z: 0 }, weights.seo, 0.65);

      drawConduit({ x: -68, y: 34, z: 10 }, { x: -42, y: 12, z: 6 }, { x: -22, y: 18, z: 0 }, weights.commerce, 0.2);
      drawConduit({ x: 92, y: 54, z: 36 }, { x: 52, y: 30, z: 18 }, { x: 24, y: 22, z: 0 }, weights.commerce, 0.6);

      ctx.save();
      ctx.font = "600 10px 'JetBrains Mono', ui-monospace, monospace";
      const hudLeft = `${meta.code} // ${meta.label}`;
      ctx.fillStyle = "#E63B19";
      ctx.fillRect(14, 14, 6, 6);
      ctx.fillStyle = "rgba(242, 239, 233, 0.84)";
      ctx.fillText(hudLeft, 26, 20.5);

      if (!isMobile) {
        const hudRight = isReduced ? "3D STATIC VIEW" : "3D INTERACTIVE · ORBIT";
        const rw = ctx.measureText(hudRight).width;
        ctx.fillStyle = "rgba(242, 239, 233, 0.44)";
        ctx.fillText(hudRight, width - rw - 14, 20.5);
      }
      ctx.restore();

      if (!readySignaled) {
        readySignaled = true;
        onReady?.();
      }
    };

    const loop = (ts: number) => {
      if (isVisible) {
        renderFrame(ts);
      }
      rafId = requestAnimationFrame(loop);
    };

    redrawRef.current = () => {
      if (isReduced) {
        renderFrame(performance.now());
      }
    };

    if (isReduced) {
      renderFrame(performance.now());
    } else {
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      redrawRef.current = null;
      cancelAnimationFrame(rafId);
      if (ro) ro.disconnect();
      window.removeEventListener("resize", resize);
      wrap.removeEventListener("pointermove", onPointerMove);
      wrap.removeEventListener("pointerleave", onPointerLeave);
      if (io) io.disconnect();
    };
  }, [onReady]);

  return (
    <div ref={wrapRef} className="absolute inset-0 w-full h-full select-none">
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
        role="img"
        aria-label={`Interactive 3D Digital Ecosystem visualization for ${MODE_META[mode].label} centered around the NexaGrowth N monogram`}
      />
    </div>
  );
}
