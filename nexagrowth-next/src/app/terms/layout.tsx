import { pageMeta } from "../../lib/pageMeta";

export const metadata = pageMeta({
  path: "/terms",
  title: "Terms of Service",
  description: "The terms for using nexagrowth.xyz and working with NexaGrowth: services, payment, ownership of work, revisions and ending a project.",
});

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
