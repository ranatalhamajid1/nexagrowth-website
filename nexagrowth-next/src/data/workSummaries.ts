/** One plain sentence or two per project, used wherever projects are listed. */
export const WORK_SUMMARIES: Record<string, string> = {
  "spotter-ai-route-planner": "A route planner for truck drivers. It works out legal driving hours, draws the map and fills in the daily log.",
  "secure-banking-lab": "A practice banking app with two-step login, safe transfers and automated tests. Built to study security, not a real bank.",
  spectraops: "A bold concept site for a security brand, with an admin area behind it.",
  "university-management-system": "A web portal for a computer science department, with programs, labs, feedback and entry points for login and admin.",
  "ai-devsecops-security-hub": "A prototype dashboard that brings code scan results together and explains how to fix them.",
};
export const workItems = (slugs: string[]) => slugs.map((slug) => ({ slug, text: WORK_SUMMARIES[slug] }));
