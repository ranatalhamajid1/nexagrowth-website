"use client";
import React, { useEffect, useRef, useState } from "react";

interface HeroMotionLabProps {
  title?: string;
}

export default function HeroMotionLab({ title = "BEZIER_MOTION_LAB // LIVE" }: HeroMotionLabProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState("X:0.62 Y:0.32");

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pointerX = 0.62;
    let pointerY = 0.32;
    let targetX = 0.62;
    let targetY = 0.32;
    let t = 0;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (!wrap || reducedMotion) return;
      const r = wrap.getBoundingClientRect();
      targetX = Math.min(0.92, Math.max(0.08, (e.clientX - r.left) / r.width));
      targetY = Math.min(0.92, Math.max(0.08, (e.clientY - r.top) / r.height));
      setCoords(`X:${targetX.toFixed(2)} Y:${targetY.toFixed(2)}`);
    };

    if (wrap && !reducedMotion) {
      wrap.addEventListener("pointermove", onPointerMove);
    }

    const cubicPoint = (
      p0: { x: number; y: number },
      p1: { x: number; y: number },
      p2: { x: number; y: number },
      p3: { x: number; y: number },
      u: number
    ) => {
      const m = 1 - u;
      return {
        x: m * m * m * p0.x + 3 * m * m * u * p1.x + 3 * m * u * u * p2.x + u * u * u * p3.x,
        y: m * m * m * p0.y + 3 * m * m * u * p1.y + 3 * m * u * u * p2.y + u * u * u * p3.y,
      };
    };

    const draw = () => {
      const W = canvas.width;
      const H = canvas.height;
      pointerX += (targetX - pointerX) * 0.08;
      pointerY += (targetY - pointerY) * 0.08;
      if (!reducedMotion) t += 0.012;

      ctx.fillStyle = "#0E0E0D";
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = "rgba(242, 239, 233, 0.06)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 40; x < W; x += 40) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
      }
      for (let y = 40; y < H; y += 40) {
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
      }
      ctx.stroke();

      const padX = 72;
      const padY = 76;
      const p0 = { x: padX, y: H - padY };
      const p3 = { x: W - padX, y: padY };
      const drift = reducedMotion ? 0 : Math.sin(t) * 20;
      const p1 = {
        x: padX + (W - padX * 2) * pointerX * 0.55,
        y: H - padY - (H - padY * 2) * (1 - pointerY) * 0.7 + drift,
      };
      const p2 = {
        x: padX + (W - padX * 2) * (0.45 + pointerX * 0.5),
        y: padY + (H - padY * 2) * pointerY * 0.55 - drift,
      };

      for (let g = 1; g <= 3; g++) {
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.bezierCurveTo(p1.x - g * 14, p1.y + g * 10, p2.x + g * 14, p2.y - g * 10, p3.x, p3.y);
        ctx.strokeStyle = `rgba(242, 239, 233, ${0.14 - g * 0.03})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      ctx.strokeStyle = "rgba(230, 59, 25, 0.55)";
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.moveTo(p3.x, p3.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = "#F2EFE9";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.bezierCurveTo(p1.x, p1.y, p2.x, p2.y, p3.x, p3.y);
      ctx.stroke();

      for (let i = 0; i <= 18; i++) {
        const pt = cubicPoint(p0, p1, p2, p3, i / 18);
        ctx.fillStyle = i === 0 || i === 18 ? "#E63B19" : "rgba(242, 239, 233, 0.35)";
        ctx.fillRect(pt.x - 2, pt.y - 2, 4, 4);
      }

      const uPlay = reducedMotion ? 0.58 : (t * 0.35) % 1;
      const playPt = cubicPoint(p0, p1, p2, p3, uPlay);
      ctx.beginPath();
      ctx.arc(playPt.x, playPt.y, 11, 0, Math.PI * 2);
      ctx.fillStyle = "#E63B19";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(playPt.x, playPt.y, 20, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(230, 59, 25, 0.45)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      [p1, p2].forEach((h, idx) => {
        ctx.fillStyle = "#0E0E0D";
        ctx.strokeStyle = "#E63B19";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(h.x, h.y, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "rgba(242, 239, 233, 0.65)";
        ctx.font = "11px monospace";
        ctx.fillText(`H${idx + 1}`, h.x + 11, h.y + 4);
      });

      ctx.strokeStyle = "rgba(230, 59, 25, 0.25)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(playPt.x, 24);
      ctx.lineTo(playPt.x, H - 24);
      ctx.stroke();

      if (!reducedMotion) rafId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      if (wrap) wrap.removeEventListener("pointermove", onPointerMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <aside
      className="border border-glass-border bg-[#0E0E0D] text-[#F2EFE9] flex flex-col"
      aria-label="Interactive Bezier motion lab"
    >
      <div className="flex justify-between items-center gap-3 px-4 py-3 border-b border-white/10 editorial-mono text-[#A19D93]">
        <span>{title}</span>
        <span>{coords}</span>
      </div>
      <div ref={wrapRef} className="relative aspect-[4/3] w-full overflow-hidden cursor-crosshair">
        <canvas ref={canvasRef} width={640} height={480} className="w-full h-full block" />
      </div>
      <div className="flex justify-between items-center gap-3 px-4 py-3 border-t border-white/10 editorial-mono text-[#A19D93]">
        <span>CUBIC-BEZIER(0.16, 1, 0.3, 1)</span>
        <span>MOVE POINTER</span>
      </div>
    </aside>
  );
}
