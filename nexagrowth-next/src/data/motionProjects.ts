export interface Shot { start: number; end: number; label: string; detail: string; still: string }
export interface MotionProject {
  slug: "flowtask" | "pulsesync" | "brand-reveal";
  title: string;
  /** What the film is, so a concept is never mistaken for client work. */
  kind: string;
  seconds: number;
  videoUrl: string;
  verticalVideoUrl?: string;
  posterUrl: string;
  verticalPosterUrl?: string;
  ogImage: string;
  sizes: string;
  summary: string;
  idea: string;
  craft: string;
  shots: Shot[];
}

const shots = (slug: string, rows: Array<[number, number, string, string]>): Shot[] =>
  rows.map(([start, end, label, detail], i) => ({ start, end, label, detail, still: `/motion-studio/shots/${slug}-${i + 1}.avif` }));

export const MOTION_PROJECTS: MotionProject[] = [
  {
    slug: "flowtask",
    title: "FLOWTASK",
    kind: "Concept film for a made-up app",
    seconds: 20,
    videoUrl: "/motion-studio/videos/flowtask-1080.mp4",
    verticalVideoUrl: "/motion-studio/videos/flowtask-vertical.mp4",
    posterUrl: "/motion-studio/posters/flowtask.avif",
    verticalPosterUrl: "/motion-studio/posters/flowtask-vertical.avif",
    ogImage: "/motion-studio/thumbnails/flowtask_thumb.png",
    sizes: "1920 × 1080 and 1080 × 1920",
    summary: "A 20-second film about a task app. It starts in a mess of tickets and ends on one clear next step.",
    idea: "People with too many tasks do not need another list. They need to know what comes next. So the film begins crowded and dark, cuts to empty white, and builds back up one piece at a time.",
    craft: "Each cut has a reason. The blade clears the noise, the three cards show the order of work, and the green line links them. We designed the wide and the vertical film side by side, so nothing is cropped on a phone.",
    shots: shots("flowtask", [
      [0, 3.4, "Too much to track", "Tickets float at different depths, so the screen feels as crowded as a bad Monday."],
      [3.4, 6.2, "Make space", "Everything freezes. A diagonal blade wipes the dark away and leaves two words."],
      [6.2, 9.6, "See what matters", "Three cards rise: audit, build, ship. The eye has only one path to follow."],
      [9.6, 12.6, "Move with focus", "A green line runs through the cards and locks each one as it passes."],
      [12.6, 16.4, "One clear next step", "The product appears at an angle. One button gets the only click in the film."],
      [16.4, 20, "The name", "The logo slides left and the line settles: make the next move."],
    ]),
  },
  {
    slug: "pulsesync",
    title: "PulseSync",
    kind: "Concept film for a made-up app",
    seconds: 20,
    videoUrl: "/motion-studio/videos/pulsesync-1080.mp4",
    posterUrl: "/motion-studio/posters/pulsesync.avif",
    ogImage: "/motion-studio/thumbnails/pulsesync_thumb.png",
    sizes: "1920 × 1080",
    summary: "A 20-second launch film for a tool that shows sales data live. One red signal line carries the whole story.",
    idea: "Live data is hard to feel. We gave it a pulse. A single red line starts as a heartbeat, turns into a chart, then becomes the wire between three tools.",
    craft: "We chose warm paper in place of the usual dark dashboard, so the red has room to speak. Numbers roll like a counter, and every new scene grows out of the line in the scene before it.",
    shots: shots("pulsesync", [
      [0, 3.6, "Every signal, zero lag", "A red wave moves across paper and pushes the headline apart."],
      [3.6, 7.8, "The dashboard", "Three panels open. The revenue number rolls up while the wave keeps running."],
      [7.8, 12.2, "One pulse, every tool", "The same line now carries an event from billing to sales to chat."],
      [12.2, 16.2, "Growth", "Six bars climb, one per beat. The last one is red."],
      [16.2, 20, "The name", "A circle closes to black and the logo keeps the pulse."],
    ]),
  },
  {
    slug: "brand-reveal",
    title: "NexaGrowth reveal",
    kind: "Our own identity film",
    seconds: 15,
    videoUrl: "/motion-studio/videos/brand-reveal-1080.mp4",
    posterUrl: "/motion-studio/posters/brand-reveal.avif",
    ogImage: "/motion-studio/thumbnails/nexagrowth_brand_thumb.png",
    sizes: "1920 × 1080",
    summary: "A 15-second opener for our own studio. Every move comes from the diagonal in the letter N.",
    idea: "A logo film should feel like it could belong to nobody else. We took the slope of our N and used it for every cut, wipe and line.",
    craft: "Three fast scenes change from charcoal to bone to red, about one second each. Then the pace drops, so you can watch the letter being drawn with its guides.",
    shots: shots("brand-reveal", [
      [0, 3.2, "Designed to move", "A red slash splits the frame and uncovers the line on both sides."],
      [3.2, 7.1, "Three quick scenes", "Product, interface, identity. The colours swap on every cut."],
      [7.1, 11, "Drawing the N", "Guides and corner points appear first, then the shape fills in."],
      [11, 15, "The name", "The guides fade, the mark slides left and the name opens."],
    ]),
  },
];

export const getMotionProject = (slug: string) => MOTION_PROJECTS.find((p) => p.slug === slug) ?? null;
