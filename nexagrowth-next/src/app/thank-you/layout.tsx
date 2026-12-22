import type { Metadata } from "next";
import { pageMeta } from "../../lib/pageMeta";

export const metadata: Metadata = {
  ...pageMeta({
    path: "/thank-you",
    title: "Thank You",
    description: "We have your message and will reply with questions or a clear next step.",
  }),
  robots: { index: false, follow: false },
};

export default function ThankYouLayout({ children }: { children: React.ReactNode }) {
  return children;
}
