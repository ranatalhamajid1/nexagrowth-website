import { pageMeta } from "../../lib/pageMeta";
import { BLOG_META } from "./meta";

export const metadata = pageMeta({ path: "/blog", ...BLOG_META });

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
