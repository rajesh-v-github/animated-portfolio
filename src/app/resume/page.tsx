import type { Metadata } from "next";

import SiteResume from "@/components/site/SiteResume";
import { getCurrentSite } from "@/lib/sites";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getCurrentSite();

  return {
    title: "Resume",
    description: `Resume of ${site.name} — ${site.title}.`,
  };
}

export default async function ResumePage() {
  const site = await getCurrentSite();

  return <SiteResume siteId={site.id} />;
}
