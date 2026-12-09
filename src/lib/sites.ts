import { headers } from "next/headers";

import { profile, siteConfig } from "@/data/portfolio";
import { portfolioB } from "@/data/portfolio-b";

export type SiteId = "a" | "b";

export interface SiteProfile {
  name: string;
  title: string;
  initials: string;
  emailHref: string;
  phone: string;
  yearsOfExperience: number;
  location: string;
}

export interface SiteView {
  id: SiteId;
  name: string;
  title: string;
  description: string;
  url: string;
  themeColor: string;
  profile: SiteProfile | null;
}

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

function configuredSiteBDomains() {
  const raw =
    process.env.PORTFOLIO_B_DOMAIN ?? process.env.NEXT_PUBLIC_SITE_B_URL ?? "";

  return raw
    .split(",")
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
 * Unknown hosts intentionally resolve to site A so every existing Vercel alias
 * keeps serving the current portfolio. Site B is opt-in through an exact
 * hostname configured with PORTFOLIO_B_DOMAIN.
 */
export function resolveSiteId(host: string | null | undefined): SiteId {
  const normalized = normalizeHost(host);
  if (!normalized) return "a";

  return configuredSiteBDomains().includes(normalized) ? "b" : "a";
}

function resolveSiteBUrl(host: string) {
  const configured = process.env.NEXT_PUBLIC_SITE_B_URL?.trim();
  if (configured) return configured.replace(/\/$/, "");

  const normalized = normalizeHost(host);
  if (!normalized) return "http://localhost:3000";

  const protocol = process.env.NODE_ENV === "production" ? "https" : "http";
  return `${protocol}://${normalized}`;
}

export async function getCurrentSite(): Promise<SiteView> {
  const requestHeaders = await headers();
  const forwardedHost = requestHeaders.get("x-forwarded-host")?.split(",")[0];
  const host = forwardedHost ?? requestHeaders.get("host") ?? "";
  const id = resolveSiteId(host);

  if (id === "a") {
    return {
      id: "a",
      name: profile.name,
      title: siteConfig.title,
      description: siteConfig.description,
      url: siteConfig.url.replace(/\/$/, ""),
      themeColor: "#0B1120",
      profile,
    };
  }

  return {
    id: "b",
    name: portfolioB.profile.name,
    title: portfolioB.siteConfig.title,
    description: portfolioB.siteConfig.description,
    url: resolveSiteBUrl(host),
    themeColor: portfolioB.themeColor,
    profile: portfolioB.profile,
  };
}
