/** One plain sentence or two per project, used wherever projects are listed. */
export const WORK_SUMMARIES: Record<string, string> = {
  unimate: "One place for a student's timetable, deadlines, grades and spending, with an AI study assistant that reads their real records.",
  "secure-banking-lab": "A demo bank you are welcome to attack. Try to break in from the front page and watch the server refuse.",
  "ai-devsecops-security-hub": "Put a public code repo through an airport X-ray. It finds leaked keys, risky packages and unsafe code, and shows how to fix them.",
  garageflow: "Runs a repair workshop: bookings, job cards, spare parts and bills. Customers pick a fault and a drawn engine shows it.",
  docly: "Write on the same page as someone else, each in your own colour. Then replay it to see who wrote what.",
  spectraops: "A security site drawn as a lock. Enter a domain and it runs 15 real checks, then shows which pins are missing.",
};
export const workItems = (slugs: string[]) => slugs.map((slug) => ({ slug, text: WORK_SUMMARIES[slug] }));
