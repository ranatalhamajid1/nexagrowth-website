"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";

type Curve = [number, number, number, number];
const PRESETS: Array<{ name: string; curve: Curve; feel: string }> = [
  { name: "Settle", curve: [0.16, 1, 0.3, 1], feel: "Fast start, soft landing. We use it when a screen arrives." },
  { name: "Overshoot", curve: [0.34, 1.2, 0.5, 1.2], feel: "Goes a little too far, then comes back. Good for a button or a badge." },
  { name: "Heavy", curve: [0.8, 0, 0.2, 1], feel: "Slow, fast, slow. Good for a big camera move." },
  { name: "Snap", curve: [0.9, 0, 1, 0.6], feel: "Waits, then goes. Good for a hard cut." },
];
const S = 260, PAD = 60;
const px = (x: number) => PAD + x * S;
const py = (y: number) => PAD + S - y * S;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const r2 = (v: number) => Math.round(v * 100) / 100;

/** A working easing editor: drag the two handles and compare the move with a plain linear one. */
export default function CurveBench() {
  const [curve, setCurve] = useState<Curve>(PRESETS[0].curve);
  const [copied, setCopied] = useState(false);
  const svg = useRef<SVGSVGElement>(null);
  const plain = useRef<HTMLSpanElement>(null);
  const eased = useRef<HTMLSpanElement>(null);
  const forward = useRef(true);
  const css = `cubic-bezier(${curve.join(", ")})`;
  const preset = PRESETS.find((p) => p.curve.join() === curve.join());

  const run = useCallback((c: Curve) => {
    const go = forward.current;
    forward.current = !go;
    ([[plain.current, "linear"], [eased.current, `cubic-bezier(${c.join(", ")})`]] as const).forEach(([el, easing]) => {
      if (!el?.parentElement) return;
      const end = `translateX(${el.parentElement.clientWidth - el.clientWidth}px)`;
      const zero = "translateX(0px)";
      el.getAnimations().forEach((a) => a.cancel());
      el.animate([{ transform: go ? zero : end }, { transform: go ? end : zero }], { duration: 1100, easing, fill: "forwards" });
    });
  }, []);

  // Play once when the bench first comes into view.
  useEffect(() => {
    const el = svg.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { run(PRESETS[0].curve); io.disconnect(); } }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [run]);

  const move = (which: 0 | 2, x: number, y: number) => setCurve((c) => {
    const n = [...c] as Curve;
    n[which] = r2(clamp(x, 0, 1)); n[which + 1] = r2(clamp(y, -0.2, 1.2));
    return n;
  });
  const drag = (which: 0 | 2) => (e: React.PointerEvent) => {
    if (e.buttons !== 1 || !svg.current) return;
    const b = svg.current.getBoundingClientRect(), k = (S + PAD * 2) / b.width;
    move(which, ((e.clientX - b.left) * k - PAD) / S, (PAD + S - (e.clientY - b.top) * k) / S);
  };
  const keys = (which: 0 | 2) => (e: React.KeyboardEvent) => {
    const d: Record<string, [number, number]> = { ArrowLeft: [-0.05, 0], ArrowRight: [0.05, 0], ArrowUp: [0, 0.05], ArrowDown: [0, -0.05] };
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); run(curve); return; }
    if (!d[e.key]) return;
    e.preventDefault();
    move(which, curve[which] + d[e.key][0], curve[which + 1] + d[e.key][1]);
  };
  const handle = (which: 0 | 2, name: string) => (
    <circle cx={px(curve[which])} cy={py(curve[which + 1])} r={13} className="knob" tabIndex={0} role="button"
      aria-label={`${name} handle, at ${curve[which]} across and ${curve[which + 1]} up. Use the arrow keys to move it.`}
      onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={drag(which)} onPointerUp={() => run(curve)} onKeyDown={keys(which)} />
  );
  const copy = async () => {
    try { await navigator.clipboard.writeText(css); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch { /* clipboard is blocked */ }
  };

  return (
    <div className="bench">
      <svg ref={svg} viewBox={`0 0 ${S + PAD * 2} ${S + PAD * 2}`} role="group" aria-label="Motion curve editor">
        <rect x={PAD} y={PAD} width={S} height={S} rx={6} className="plot" />
        <line x1={px(0)} y1={py(0)} x2={px(1)} y2={py(1)} className="ref" />
        <line x1={px(0)} y1={py(0)} x2={px(curve[0])} y2={py(curve[1])} className="arm" />
        <line x1={px(1)} y1={py(1)} x2={px(curve[2])} y2={py(curve[3])} className="arm" />
        <path d={`M${px(0)} ${py(0)}C${px(curve[0])} ${py(curve[1])} ${px(curve[2])} ${py(curve[3])} ${px(1)} ${py(1)}`} className="curve" />
        {handle(0, "Start")}{handle(2, "End")}
      </svg>
      <div className="grid content-center gap-7">
        <div className="stage-tabs !mt-0" role="group" aria-label="Ready-made curves">
          {PRESETS.map((p) => <button key={p.name} type="button" aria-pressed={p === preset} onClick={() => { setCurve(p.curve); run(p.curve); }}>{p.name}</button>)}
        </div>
        <p className="lead !text-[var(--fg)] min-h-[3.2em]">{preset?.feel ?? "Your own curve. Let go of a handle to see it move."}</p>
        <div className="lanes" aria-hidden="true">
          <p>No curve</p><div className="lane"><span ref={plain} /></div>
          <p>With your curve</p><div className="lane mine"><span ref={eased} /></div>
        </div>
        <div className="row">
          <button type="button" className="btn" onClick={() => run(curve)}>Play the move</button>
          <button type="button" className="btn line" onClick={copy}>{copied ? "Copied" : "Copy the CSS"}</button>
        </div>
        <code className="css-line">{css}</code>
      </div>
    </div>
  );
}
