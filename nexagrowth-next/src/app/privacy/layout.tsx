import { pageMeta } from "../../lib/pageMeta";

export const metadata = pageMeta({
  path: "/privacy",
  title: "Privacy Policy",
  description: "How NexaGrowth handles the details you send us, website analytics, cookies and ads, and how to ask for your data to be deleted.",
});

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
