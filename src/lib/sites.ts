import { headers } from "next/headers";

import {
  getConfiguredSiteDefinition,
  siteRegistry,
  type ConfiguredSiteDefinition,
  type SiteDefinition,
  type SiteId,
} from "@/lib/site-registry";

export type { SiteId } from "@/lib/site-registry";
export type SiteView = ConfiguredSiteDefinition;

function normalizeHost(value: string | null | undefined) {
  if (!value) return "";

  return value
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .split("/")[0]
    .replace(/:\d+$/, "")
    .replace(/\.$/, "");
}

function configuredDomains(site: SiteDefinition) {
  const raw =
    process.env[site.domainEnvVar] ?? process.env[site.urlEnvVar] ?? "";

  return [...site.domains, ...raw.split(",")]
    .map((value) => {
      const normalized = normalizeHost(value);
      if (!normalized) return "";

      try {
        return new URL(
          normalized.includes("://") ? normalized : `https://${normalized}`,
        ).hostname;
      } catch {
        return normalized;
      }
    })
    .filter(Boolean);
}

/**
 * Unknown hosts intentionally resolve to Site A so every existing Vercel alias
 * keeps serving the current portfolio. Additional sites are opt-in through
 * their exact hostname in the central site registry.
 */
export function resolveSiteId(host: string | null | undefined): SiteId {
  const normalized = normalizeHost(host);
  if (!normalized) return "a";

  for (const site of Object.values(siteRegistry)) {
    if (!site.enabled) continue;
    if (configuredDomains(site).includes(normalized)) return site.id;
  }

  return "a";
}

export async function getCurrentSite(): Promise<SiteView> {
  const requestHeaders = await headers();
  const forwardedHost = requestHeaders.get("x-forwarded-host")?.split(",")[0];
  const host = forwardedHost ?? requestHeaders.get("host") ?? "";
  const id = resolveSiteId(host);

  return getConfiguredSiteDefinition(id);
}
