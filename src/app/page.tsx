import SiteExperience from "@/components/site/SiteExperience";
import { getCurrentSite } from "@/lib/sites";

export default async function HomePage() {
  const site = await getCurrentSite();

  return <SiteExperience siteId={site.id} />;
}
