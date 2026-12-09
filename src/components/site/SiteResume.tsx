import type { ComponentType } from "react";

import PortfolioAResume from "@/components/portfolio/PortfolioAResume";
import PortfolioBResume from "@/components/portfolio-b/PortfolioBResume";
import type { SiteId } from "@/lib/site-registry";

const resumeComponents: Partial<Record<SiteId, ComponentType>> = {
  a: PortfolioAResume,
  b: PortfolioBResume,
};

export default function SiteResume({ siteId }: { siteId: SiteId }) {
  const Resume = resumeComponents[siteId];
  return Resume ? <Resume /> : null;
}
