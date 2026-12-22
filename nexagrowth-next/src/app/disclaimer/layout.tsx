import { pageMeta } from "../../lib/pageMeta";

export const metadata = pageMeta({
  path: "/disclaimer",
  title: "Disclaimer",
  description: "What the information, tools and results on nexagrowth.xyz can and cannot promise, and how outside links and ads are handled here.",
});

export default function DisclaimerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
