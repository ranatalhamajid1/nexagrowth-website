import { pageMeta } from "../../lib/pageMeta";
import { SERVICES_META } from "./meta";

export const metadata = pageMeta({ path: "/services", ...SERVICES_META });

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
