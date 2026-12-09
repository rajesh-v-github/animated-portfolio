import type { MetadataRoute } from "next";

import { getCurrentSite } from "@/lib/sites";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const site = await getCurrentSite();

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: site.previewPaths.length > 0 ? site.previewPaths : undefined,
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
