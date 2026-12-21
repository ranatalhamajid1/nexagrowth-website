# NexaGrowth — Design Repository Inventory

- **Date:** 2026-11-28
- **Target Application:** `D:\nexa\Marketing agency web\nexagrowth-next`
- **Preserved Stack:** Next.js `16.4.6`, React `19.2.4`, Tailwind CSS `4.3.0`, TypeScript `5`, Framer Motion `12.40.0`, Lucide React `1.17.0`, `clsx` `2.1.1`, `tailwind-merge` `3.6.0`
- **New Runtime Dependencies Added in Milestone 1:** **None (`0`)** — all selected patterns are source-owned, adapted locally under `src/components/studio/`, and powered exclusively by existing verified dependencies.

---

## 1. Repository Acquisition & Evaluation Summary

Six public UI/motion repositories were inspected (five from the primary brief plus Kibo UI from the selective integration specification). **None** were cloned in full or installed as monolithic runtime packages.

| # | Repository | License | Install / Distribution Model | React 19 & Tailwind v4 Compatibility | Existing Stack Dependencies Reused | Strategic Role for NexaGrowth |
|---|---|---|---|---|---|---|
| 1 | **`DavidHDev/react-bits`** (`https://github.com/DavidHDev/react-bits`) | **MIT + Commons Clause** *(Free for personal & commercial applications; prohibits selling, sublicensing, or redistributing standalone components/templates)* | Copy-paste / registry (`ts-tailwind` variants) | Compatible when ported as source-owned TS/Tailwind components (`framer-motion` / CSS) | `framer-motion@12.40.0`, Tailwind CSS `4.3.0` | Selective display typography reveals (`SplitDisplayText`) and restrained editorial headline motion. Heavy WebGL/canvas shaders rejected to preserve 8GB-RAM & mobile performance. |
| 2 | **`ibelick/motion-primitives`** (`https://github.com/ibelick/motion-primitives`) | **MIT License** | Copy-paste / shadcn registry *(beta repo; standalone demo package uses older Next/React — must port source only, never copy its `package.json`)* | Compatible when source-ported to `framer-motion@12.40.0` + React `19.2.4` + `useReducedMotion()` | `framer-motion@12.40.0`, `clsx`, `tailwind-merge` | Editorial state transitions (`EditorialTransitionPanel`), restrained disclosure/accordion choreography, and non-layout-shifting content switches. |
| 3 | **`nolly-studio/cult-ui`** (`https://github.com/nolly-studio/cult-ui`) | **MIT License** | shadcn-compatible registry / source copy | Compatible with React 19 & Tailwind v4 when ported cleanly without legacy `forwardRef` boilerplate | `framer-motion@12.40.0`, `lucide-react@1.17.0`, Tailwind CSS `4.3.0` | Asymmetric editorial project archive framing (`ArchiveFrame`, adapted from *Shift Card* / surface frames) for genuine verified project screenshots. |
| 4 | **`magicuidesign/magicui`** (`https://github.com/magicuidesign/magicui`) | **MIT License** | shadcn-compatible registry / source copy | Compatible with React 19 & Tailwind v4; SVG/Motion patterns work natively | `framer-motion@12.40.0`, Tailwind CSS `4.3.0` | Technical storytelling visualization (`ArchitectureBeam`, adapted from *Animated Beam*) powering the AI Automation workflow & human-approval architecture diagram. |
| 5 | **`shadcn-ui/ui`** (`https://github.com/shadcn-ui/ui`) | **MIT License** | Source-owned CLI / manual primitive copy | Fully compatible with React 19 & Tailwind CSS v4 (`data-slot`, modern ref-as-prop, semantic ARIA) | `clsx`, `tailwind-merge`, native semantic HTML + WAI-ARIA keyboard patterns | Accessible interaction foundations (`StudioTabs` with roving `ArrowLeft`/`ArrowRight`/`Home`/`End` focus, clean navigation/disclosure focus states). |
| 6 | **`shadcnblocks/kibo` (Kibo UI, originally created by Hayden Bleasel)** (`https://github.com/shadcnblocks/kibo`) | **MIT License** | shadcn-compatible registry / source copy | Built directly for modern shadcn/ui, React 19, and Tailwind v4 CSS variables | `clsx`, `tailwind-merge`, Tailwind CSS `4.3.0` | Precision editorial status pills (`StudioStatusPill`, adapted from Kibo UI *Pill* / status indicator) for honest live vs. paused-Render project classification. |

---

## 2. Adopted Source-Owned Components & Attribution Ledger

All adapted components live in `src/components/studio/` as clean, locally owned TypeScript modules with license attribution headers and zero external runtime lock-in:

| Local Module | Adapted Component | Upstream Repository & Pattern | License | Usage Boundary |
|---|---|---|---|---|
| `src/components/studio/SplitDisplayText.tsx` | `SplitDisplayText` | `DavidHDev/react-bits` (*Split Text*) | MIT + Commons Clause | Used strictly within the NexaGrowth application; not redistributed standalone or packaged as a template. |
| `src/components/studio/EditorialTransitionPanel.tsx` | `EditorialTransitionPanel` | `ibelick/motion-primitives` (*Transition Panel*) | MIT | Source-ported onto existing `framer-motion@12.40.0`; full `useReducedMotion()` bypass. |
| `src/components/studio/ArchiveFrame.tsx` | `ArchiveFrame` | `nolly-studio/cult-ui` (*Shift Card* editorial adaptation) | MIT | Displays genuine verified NexaGrowth project screenshots (`Spotter AI`, `SpectraOps`, `Secure Banking Lab`, `University Management System`) with restrained archival reveal. |
| `src/components/studio/ArchitectureBeam.tsx` | `ArchitectureBeam` | `magicuidesign/magicui` (*Animated Beam*) | MIT | SVG Bezier data-flow beams connecting the 5 real stages of the AI Automation & Human-Approval architecture diagram; static hairline paths under `prefers-reduced-motion`. |
| `src/components/studio/StudioPrimitives.tsx` | `StudioTabs`, `StudioStatusPill` | `shadcn-ui/ui` (*Tabs* WAI-ARIA pattern) & `shadcnblocks/kibo` (*Pill / Status*) | MIT | Keyboard-navigable scenario tabs (`ArrowLeft`/`ArrowRight`/`Home`/`End`) and honest live/paused status indicators. |

---

## 3. Dependencies Audit Impact

- **Dependencies Added:** **0**
- **Dependencies Downgraded:** **0**
- **Duplicate Animation Libraries Installed:** **0** (reused existing `framer-motion@12.40.0`; did not install `motion`, `animejs`, `three`, or Radix packages unnecessarily).
- **Security Posture:** Preserves `next@16.4.6`, `react@19.2.4`, `sanitize-html@2.18.2`, `npm audit: 0`, and `npm audit --omit=dev: 0`.
