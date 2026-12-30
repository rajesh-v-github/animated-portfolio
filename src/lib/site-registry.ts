import { profile as profileA, siteConfig as siteConfigA } from "@/data/portfolio";
import { portfolioB } from "@/data/portfolio-b";

export type SiteId = "a" | "b" | "c" | "d";

export interface SiteProfile {
  name: string;
  title: string;
  initials: string;
  emailHref: string;
  phone: string;
  yearsOfExperience: number;
  location: string;
}

export interface SiteOpenGraphTheme {
  background: string;
  accent: string;
  label: string;
  labelColor: string;
  highlights: readonly [string, string];
}

interface BaseSiteDefinition {
  id: SiteId;
  enabled: boolean;
  domains: string[];
  domainEnvVar: string;
  urlEnvVar: string;
}

export interface ConfiguredSiteDefinition extends BaseSiteDefinition {
  enabled: true;
  name: string;
  title: string;
  description: string;
  url: string;
  themeColor: string;
  profile: SiteProfile | null;
  keywords: string[];
  portfolioLabel: string;
  openGraphSiteName: string;
  knowsAbout: string[];
  previewPaths: string[];
  openGraphTheme: SiteOpenGraphTheme;
}

export interface EmptySiteDefinition extends BaseSiteDefinition {
  enabled: false;
}

export type SiteDefinition = ConfiguredSiteDefinition | EmptySiteDefinition;

const siteA: ConfiguredSiteDefinition = {
  id: "a",
  enabled: true,
  domains: [],
  domainEnvVar: "PORTFOLIO_A_DOMAIN",
  urlEnvVar: "NEXT_PUBLIC_SITE_URL",
  name: profileA.name,
  title: siteConfigA.title,
  description: siteConfigA.description,
  url: siteConfigA.url.replace(/\/$/, ""),
  themeColor: "#0B1120",
  profile: {
    name: profileA.name,
    title: profileA.title,
    initials: profileA.initials,
    emailHref: profileA.emailHref,
    phone: profileA.phone,
    yearsOfExperience: profileA.yearsOfExperience,
    location: profileA.location,
  },
  keywords: [
    profileA.name,
    "Quality Assurance",
    "QA Tech Lead",
    "Senior QA Analyst",
    "Manual Testing",
    "Insurance Domain",
    "Production Validation",
    "Business Rule Validation",
    "Hyderabad",
  ],
  portfolioLabel: "Quality Assurance Portfolio",
  openGraphSiteName: "QA Portfolio",
  knowsAbout: [
    "Manual Testing",
    "Functional Testing",
    "Regression Testing",
    "Business Rule Validation",
    "Production Validation",
    "Insurance Domain",
    "Customer Communications",
  ],
  previewPaths: [],
  openGraphTheme: {
    background:
      "linear-gradient(135deg, #0B1120 0%, #0F172A 55%, #0B1120 100%)",
    accent: "linear-gradient(135deg, #38BDF8, #06B6D4)",
    label: "Quality Assurance Portfolio",
    labelColor: "#38BDF8",
    highlights: ["Insurance", "Production Validation"],
  },
};

const siteB: ConfiguredSiteDefinition = {
  id: "b",
  enabled: true,
  domains: [],
  domainEnvVar: "PORTFOLIO_B_DOMAIN",
  urlEnvVar: "NEXT_PUBLIC_SITE_B_URL",
  name: portfolioB.profile.name,
  title: portfolioB.siteConfig.title,
  description: portfolioB.siteConfig.description,
  url: portfolioB.siteConfig.url.replace(/\/$/, ""),
  themeColor: portfolioB.themeColor,
  profile: {
    name: portfolioB.profile.name,
    title: portfolioB.profile.title,
    initials: portfolioB.profile.initials,
    emailHref: portfolioB.profile.emailHref,
    phone: portfolioB.profile.phone,
    yearsOfExperience: portfolioB.profile.yearsOfExperience,
    location: portfolioB.profile.location,
  },
  keywords: [
    portfolioB.profile.name,
    "Tech Lead",
    "Full Stack Engineer",
    "JavaScript",
    "TypeScript",
    "React.js",
    "Next.js",
    "Node.js",
    "GraphQL",
    "Java",
    "J2EE",
    "Oracle ATG",
    "Kibo Commerce (Mozu)",
    "Headless Commerce",
    "AWS",
    "Cloud Architecture",
    "Enterprise Software",
    "Hyderabad",
  ],
  portfolioLabel: "Technology Portfolio",
  openGraphSiteName: "Technology Portfolio",
  knowsAbout: [
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "GraphQL",
    "Java",
    "J2EE",
    "Oracle ATG",
    "Kibo Commerce (Mozu)",
    "Headless Commerce",
    "Enterprise Commerce",
    "AWS",
    "Cloud Architecture",
    "Technical Leadership",
  ],
  previewPaths: ["/site-b"],
  openGraphTheme: {
    background:
      "linear-gradient(135deg, #070316 0%, #24124A 55%, #0D0824 100%)",
    accent: "linear-gradient(135deg, #A855F7, #22D3EE)",
    label: "Technology Portfolio",
    labelColor: "#C4B5FD",
    highlights: ["New Visual Direction", "Content Setup"],
  },
};

const emptySite = (id: "c" | "d"): EmptySiteDefinition => ({
  id,
  enabled: false,
  domains: [],
  domainEnvVar: `PORTFOLIO_${id.toUpperCase()}_DOMAIN`,
  urlEnvVar: `NEXT_PUBLIC_SITE_${id.toUpperCase()}_URL`,
});

/**
 * Central hostname-to-site registry.
 *
 * Add a new domain by enabling a placeholder and supplying its content,
 * metadata, and component mappings. Unknown hostnames intentionally continue
 * to resolve to Site A so existing production aliases remain safe.
 */
export const siteRegistry: Record<SiteId, SiteDefinition> = {
  a: siteA,
  b: siteB,
  c: emptySite("c"),
  d: emptySite("d"),
};

export function getSiteDefinition(id: SiteId): SiteDefinition {
  return siteRegistry[id];
}

export function getConfiguredSiteDefinition(
  id: SiteId,
): ConfiguredSiteDefinition {
  const site = siteRegistry[id];

  if (!site.enabled) {
    throw new Error(`Site ${id.toUpperCase()} is not configured yet.`);
  }

  return site;
}
