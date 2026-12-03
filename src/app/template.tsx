import type { ReactNode } from "react";

/**
 * Remounts on every route change, which gives each page a smooth
 * fade-and-rise entrance. The animation is pure CSS so it starts on the
 * first paint instead of waiting for hydration.
 */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="animate-page-enter">{children}</div>;
}
