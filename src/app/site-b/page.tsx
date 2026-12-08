import type { Metadata } from "next";

import PortfolioBExperience from "@/components/portfolio-b/PortfolioBExperience";

export const metadata: Metadata = {
  title: "Portfolio B Preview",
  description: "Preview of the second domain-aware portfolio experience.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SiteBPreviewPage() {
  return <PortfolioBExperience preview />;
}
