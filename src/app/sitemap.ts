import type { MetadataRoute } from "next";

import { getCurrentSite } from "@/lib/sites";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = await getCurrentSite();
  const lastModified = new Date();

  const entries: MetadataRoute.Sitemap = [
    {
      url: site.url,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];

  if (site.id === "a") {
    entries.push({
      url: `${site.url}/resume`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  return entries;
}
