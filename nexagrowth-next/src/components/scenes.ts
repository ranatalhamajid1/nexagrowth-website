export type SceneKey = "website" | "workflow" | "search" | "film" | "store" | "dashboard" | "agent";

/** The same building blocks, set up seven ways. Files live in /public/scenes. */
export const SCENES: Record<SceneKey, { name: string; alt: string }> = {
  website: { name: "Website", alt: "3D blocks of bone, stone and charcoal arranged as a website, with one lit orange button that says Book a call" },
  workflow: { name: "AI workflow", alt: "The same 3D blocks arranged as a workflow: a new enquiry, a lit approval button, then CRM, email and sheet" },
  search: { name: "SEO", alt: "The same 3D blocks arranged as a search page, with your site lit up as the first result" },
  film: { name: "Launch film", alt: "The same 3D blocks arranged as a film screen above an editing timeline" },
  store: { name: "Online store", alt: "3D blocks arranged as an online store with a product grid, a basket and a lit checkout button" },
  dashboard: { name: "Business app", alt: "3D blocks arranged as a business dashboard with a menu, summary cards and a bar chart" },
  agent: { name: "AI agent", alt: "3D blocks arranged as a chat: a question, an answer with its source, and a lit button to approve and send" },
};
