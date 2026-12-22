import { pageMeta } from "../../lib/pageMeta";
import { TOOLS_META } from "./meta";

export const metadata = pageMeta({ path: "/tools", ...TOOLS_META });

export default function ToolsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
