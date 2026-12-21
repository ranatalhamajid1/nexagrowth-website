export interface MotionProject {
  slug: "flowtask" | "pulsesync" | "brand-reveal";
  index: string;
  title: string;
  subtitle: string;
  classification: "Self-Initiated Concept Film" | "Studio Identity Film";
  category: string;
  duration: string;
  frames: number;
  fps: number;
  resolution: string;
  format: string;
  videoUrl: string;
  verticalVideoUrl?: string;
  posterUrl: string;
  summary: string;
  concept: string;
  motionApproach: string;
  techniques: string[];
  shots: { timecode: string; label: string; detail: string }[];
}

export const MOTION_PROJECTS: MotionProject[] = [
  {
    slug: "flowtask",
    index: "01 / 03",
    title: "FLOWTASK",
    subtitle: "Product Motion Film",
    classification: "Self-Initiated Concept Film",
    category: "SaaS Productivity",
    duration: "00:20",
    frames: 600,
    fps: 30,
    resolution: "1920 × 1080 & 1080 × 1920",
    format: "WebM (VP8) · 30 FPS",
    videoUrl: "/motion-studio/videos/flowtask_1920x1080_30fps.webm",
    verticalVideoUrl: "/motion-studio/videos/flowtask_1080x1920_vertical_30fps.webm",
    posterUrl: "/motion-studio/thumbnails/flowtask_thumb.png",
    summary:
      "A 20-second dark-to-light-to-dark SaaS clarity film built around an 'Entropy to Vector' visual metaphor, delivered in both 16:9 widescreen and 9:16 vertical cuts.",
    concept:
      "FLOWTASK is a self-initiated fictional SaaS productivity concept demonstrating how cluttered task states can resolve into clear execution. The film opens in a 2.5D parallax noise matrix, freezes on beat, slices into stark Paper White via a Cobalt+Volt blade, unfolds three Swiss drafting monoliths, and irises back into a tilted 2.5D command canvas.",
    motionApproach:
      "Clip-path masked kinetic typography, Expo Out deceleration curves, dramatic dark/light polarity shifts, procedural film grain, concentric cursor shockwaves, and dual-ratio responsive layout engineering.",
    techniques: [
      "2.5D Perspective Camera",
      "Diagonal Polarity Wipe",
      "Masked Kinetic Type",
      "Radial Iris Transition",
      "Dual 16:9 & 9:16 Cuts",
    ],
    shots: [
      { timecode: "00:00 – 00:03.4", label: "Entropy Matrix", detail: "2.5D parallax task tickets and dependency vectors framed around masked 'TOO MUCH TO TRACK?' typography." },
      { timecode: "00:03.4 – 00:06.2", label: "Diagonal Polarity Cut", detail: "Hard freeze followed by a diagonal Cobalt+Volt blade inverting the frame into Paper White for 'MAKE SPACE.'" },
      { timecode: "00:06.2 – 00:09.6", label: "Drafting Monoliths", detail: "Three tall architectural plates (Audit, Build, Ship) unfold from the horizon line under 'See what matters.'" },
      { timecode: "00:09.6 – 00:12.6", label: "Volt Conduit & Iris", detail: "Volt Lime vector conduit locks each plate into high-contrast black before triggering a circular iris wipe." },
      { timecode: "00:12.6 – 00:16.4", label: "2.5D Command Canvas", detail: "Borderless tilted workspace with glowing sprint trajectory ribbon, 94% focus gauge, and magnetic click shockwave." },
      { timecode: "00:16.4 – 00:20.0", label: "Brand Lockup", detail: "Geometric 3-bar FLOWTASK emblem slides left as masked typography settles into 'Make the next move.'" },
    ],
  },
  {
    slug: "pulsesync",
    index: "02 / 03",
    title: "PulseSync",
    subtitle: "SaaS Product Launch",
    classification: "Self-Initiated Concept Film",
    category: "Revenue Telemetry SaaS",
    duration: "00:20",
    frames: 600,
    fps: 30,
    resolution: "1920 × 1080 (16:9)",
    format: "WebM (VP8) · 30 FPS",
    videoUrl: "/motion-studio/videos/pulsesync_1920x1080_30fps.webm",
    posterUrl: "/motion-studio/thumbnails/pulsesync_thumb.png",
    summary:
      "A warm editorial light-mode SaaS launch film driven by a live oscilloscope waveform, asymmetrical 3-pane Swiss split-screen telemetry, and a synchronized data bus.",
    concept:
      "PulseSync is a self-initiated launch ad concept for a fictional real-time revenue and webhook telemetry platform. Designed deliberately against dark-mode SaaS clichés, it uses warm archival paper, obsidian Swiss grids, and Signal Vermilion waveforms to visualize live financial signals.",
    motionApproach:
      "Live procedural oscilloscope waveform choreography, asymmetrical 3-pane Swiss split-screen framing, rolling odometer counters, alternating schematic bus stations (Stripe → HubSpot → Slack), and a vermilion-rimmed circular iris wipe into Obsidian.",
    techniques: [
      "Live Oscilloscope Signal",
      "3-Pane Swiss Split-Screen",
      "Rolling Odometer Counters",
      "Schematic Event Bus",
      "Circular Iris Wipe",
    ],
    shots: [
      { timecode: "00:00 – 00:03.6", label: "Acoustic Signal Intro", detail: "Live vermilion waveform vibrates across archival paper, splitting open giant grotesque and italic serif typography." },
      { timecode: "00:03.6 – 00:07.8", label: "3-Pane Telemetry Split", detail: "Crisp 1px Swiss dividers frame a rolling $148K MRR odometer, live 14ms latency wave, and dark account health matrix." },
      { timecode: "00:07.8 – 00:12.2", label: "Synchronized Event Bus", detail: "Vermilion data packets travel horizontally across Stripe, HubSpot, and Slack nodes with alternating monolith cards." },
      { timecode: "00:12.2 – 00:16.2", label: "Growth Monoliths", detail: "Six staggered architectural revenue columns climb toward a vermilion December peak with 99.98% uptime callout." },
      { timecode: "00:16.2 – 00:20.0", label: "Obsidian End Card", detail: "Circular aperture wipe transitions to Obsidian for the PulseSync waveform glyph and closing launch lockup." },
    ],
  },
  {
    slug: "brand-reveal",
    index: "03 / 03",
    title: "NexaGrowth",
    subtitle: "Brand Identity Film",
    classification: "Studio Identity Film",
    category: "Brand Identity",
    duration: "00:15",
    frames: 450,
    fps: 30,
    resolution: "1920 × 1080 (16:9)",
    format: "WebM (VP8) · 30 FPS",
    videoUrl: "/motion-studio/videos/nexagrowth_brand_1920x1080_30fps.webm",
    posterUrl: "/motion-studio/thumbnails/nexagrowth_brand_thumb.png",
    summary:
      "NexaGrowth's 15-second architectural brand reveal—built directly from the 45° diagonal slash of our N-monogram across Bone, Charcoal, and Signal Vermilion polarity cuts.",
    concept:
      "Created as NexaGrowth's official studio identity opener, this film unifies our agency's visual language in motion. Every wipe, divider, and geometric construction derives directly from the diagonal growth slash of the sculptural N-monogram.",
    motionApproach:
      "45° diagonal slash reveal on Archival Bone, fast 1.3-second rhythmic polarity montage (Charcoal → Bone → Signal Vermilion), CAD-annotated vector construction with proportion guides, and crisp masked wordmark lockup.",
    techniques: [
      "45° Diagonal Slash Motif",
      "3-Beat Polarity Montage",
      "CAD Vector Construction",
      "Masked Architectural Type",
      "Unified Studio Palette",
    ],
    shots: [
      { timecode: "00:00 – 00:03.2", label: "The Diagonal Slash", detail: "A razor vermilion slash cuts across Archival Bone, unmasking 'DESIGNED / to move.' on opposing planes." },
      { timecode: "00:03.2 – 00:07.1", label: "Polarity Montage", detail: "Three brisk 1.3s cuts across Charcoal, Bone, and Vermilion spotlighting SaaS Product, UI Motion, and Brand Identity." },
      { timecode: "00:07.1 – 00:11.0", label: "CAD N-Construction", detail: "Proportion ticks, anchor squares, and 45° angle markers assemble the sculptural Bone + Vermilion N-monogram." },
      { timecode: "00:11.0 – 00:15.0", label: "Studio Lockup", detail: "Guides dissolve cleanly as the mark slides left and 'NEXAGROWTH®' unmasks above the global studio descriptor." },
    ],
  },
];

export function getMotionProject(slug: string): MotionProject | undefined {
  return MOTION_PROJECTS.find((p) => p.slug === slug);
}
