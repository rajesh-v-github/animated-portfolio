import type { ComponentType } from "react";

import PortfolioAExperience from "@/components/portfolio/PortfolioAExperience";
import PortfolioBExperience from "@/components/portfolio-b/PortfolioBExperience";
import type { SiteId } from "@/lib/site-registry";

const experienceComponents: Partial<Record<SiteId, ComponentType>> = {
  a: PortfolioAExperience,
  b: PortfolioBExperience,
};

export default function SiteExperience({ siteId }: { siteId: SiteId }) {
  const Experience = experienceComponents[siteId];
  return Experience ? <Experience /> : null;
}
