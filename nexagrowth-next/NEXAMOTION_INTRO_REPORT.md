# NEXAMOTION 3D INTRO REPORT

**Date:** 2026-12-21  
**Sub-Brand Identity:** `NEXAMOTION — MOTION STUDIO BY NEXAGROWTH`  
**Route:** `/motion-studio`  
**Components:**
- `src/components/NexaMotionIntro.tsx` (lazy-loaded 3D extruded title engine)
- `src/components/MotionStudioIntroController.tsx` (session-once portal controller + `ReplayIntroButton`)
- `src/app/motion-studio/page.tsx` (preserved Swiss Editorial Motion Studio homepage)

---

## 1. Cinematic Art Direction & 4.45s Choreography

1. **0.00s – 0.85s (Dark Architectural Void & Signal Slash):** Deep matte charcoal stage (`#0B0B0A`) with controlled overhead spotlight and perspective floor grid. A sculpted 3D **Signal Vermilion (`#E63B19`)** 45° diagonal slash slices through center axis (`z = -4`, depth `36`) casting a grounded studio shadow.
2. **0.58s – 2.05s (3D Extruded Letterform Assembly):** Genuine 8-vertex 3D prism geometry constructs **`N E X A`** (Archival White `#F5F2EC` front faces, brushed charcoal bevel sides) and **`M O T I O N`** (warm Bone Ivory `#E8E3D9`) outward from the central slash with staggered `easeOutExpo` Z-depth entrance and directional Lambertian studio lighting.
3. **1.80s – 3.80s (Cinematic Camera Orbit):** Smooth S-curve yaw/pitch camera sweep exposes the real 3D extrusion thickness, shaded bevel walls, and floor contact shadow beneath the sculptural wordmark.
4. **1.85s – 3.95s (Sub-Brand Reveal):** Tracked monospace lockup **`— MOTION STUDIO BY NEXAGROWTH —`** and discipline line (`SAAS LAUNCH FILMS · UI MOTION · BRAND IDENTITY`) reveal cleanly below the wordmark alongside a precision bottom progress hairline.
5. **3.95s – 4.45s (Curtain Transition):** Full-viewport overlay glides upward (`-translate-y-full`) into the live `/motion-studio` homepage.

---

## 2. UX, Accessibility & Stacking Controls

- **Portal Mounting (`createPortal` → `document.body` at `z-[9999]`):** Prevents root-level overlays (cookie notice, floating chat button) from overlapping the intro sequence.
- **Skip Intro Control:** Accessible top-right `Skip Intro →` button + `Escape` keyboard shortcut immediately dismisses the intro and marks it viewed.
- **Once Per Session + Replay Anytime:** Stored in `sessionStorage` (`nexamotion_intro_seen = "1"`). Visitors can replay the 3D opening sequence anytime via the **`Replay 3D Intro`** button inside the `/motion-studio` hero.
- **`prefers-reduced-motion`:** Automatically bypasses the intro overlay so reduced-motion users land directly on the studio page (verified via Chromium media emulation: `introBypassed: true`).
- **Canvas Fallback & Lazy Loading:** Loaded via `next/dynamic({ ssr: false })` so SSR HTML of `/motion-studio` is never delayed; falls back immediately to the studio hero if canvas context is unavailable.

---

## 3. Preserved Motion Studio Portfolio & Routes

All existing v2 Motion Studio deliverables remain 100% intact and verified:
- `/motion-studio` — Full studio landing page with `HeroMotionLab`, 3 featured v2 films, `MotionStudioAccordion`, 4-step process, and WhatsApp/Contact CTAs.
- `/motion-studio/flowtask` — FLOWTASK v2 (20s, 1920×1080 30 FPS WebM + 1080×1920 9:16 switcher, `readyState: 4`).
- `/motion-studio/pulsesync` — PulseSync 2.0 v2 (20s, 1920×1080 30 FPS WebM, `readyState: 4`).
- `/motion-studio/brand-reveal` — NexaGrowth Brand Reveal v2 (15s, 1920×1080 30 FPS WebM, `readyState: 4`).
