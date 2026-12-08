import PortfolioAExperience from "@/components/portfolio/PortfolioAExperience";
import PortfolioBExperience from "@/components/portfolio-b/PortfolioBExperience";
import { getCurrentSite } from "@/lib/sites";

export default async function HomePage() {
  const site = await getCurrentSite();

  return site.id === "b" ? <PortfolioBExperience /> : <PortfolioAExperience />;
}
