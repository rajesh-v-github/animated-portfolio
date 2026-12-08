import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";

import { ScrollProgress } from "@/components/layout/scroll-progress";
import { MotionProvider } from "@/components/motion/motion-provider";
import { getCurrentSite } from "@/lib/sites";

import "./globals.css";

const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const sora = localFont({
  src: "./fonts/sora-latin-wght-normal.woff2",
  variable: "--font-sora",
  weight: "100 800",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-jetbrains-mono",
  weight: "100 800",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const site = await getCurrentSite();
  const profile = site.profile;

  return {
    metadataBase: new URL(site.url),
    title: {
      default: site.title,
      template: `%s | ${profile?.name ?? site.name}`,
    },
    description: site.description,
    keywords: profile
      ? [
          profile.name,
          "Quality Assurance",
          "QA Tech Lead",
          "Senior QA Analyst",
          "Manual Testing",
          "Insurance Domain",
          "Production Validation",
          "Business Rule Validation",
          "Hyderabad",
        ]
      : ["Portfolio B", "Cinematic Portfolio", "Professional Profile"],
    authors: profile ? [{ name: profile.name, url: site.url }] : undefined,
    creator: profile?.name ?? site.name,
    openGraph: {
      type: "website",
      locale: "en_US",
      url: site.url,
      siteName: `${profile?.name ?? site.name} — ${
        profile ? "QA Portfolio" : "Cinematic Portfolio"
      }`,
      title: site.title,
      description: site.description,
    },
    twitter: {
      card: "summary_large_image",
      title: site.title,
      description: site.description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export async function generateViewport(): Promise<Viewport> {
  const site = await getCurrentSite();

  return {
    themeColor: site.themeColor,
    colorScheme: "dark",
    width: "device-width",
    initialScale: 1,
  };
}

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const site = await getCurrentSite();
  const profile = site.profile;

  const structuredData = profile
    ? {
        "@context": "https://schema.org",
        "@type": "Person",
        name: profile.name,
        jobTitle: profile.title,
        email: profile.emailHref,
        telephone: profile.phone,
        url: site.url,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Hyderabad",
          addressCountry: "IN",
        },
        knowsAbout: [
          "Manual Testing",
          "Functional Testing",
          "Regression Testing",
          "Business Rule Validation",
          "Production Validation",
          "Insurance Domain",
          "Customer Communications",
        ],
      }
    : {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: site.name,
        url: site.url,
        description: site.description,
      };

  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${sora.variable} ${jetbrainsMono.variable} min-h-screen bg-background font-sans text-foreground`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
        >
          Skip to content
        </a>

        <MotionProvider>
          <ScrollProgress />
          <main id="main-content">{children}</main>
        </MotionProvider>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />

        {/* Without JavaScript the typewriter headline would stay clipped. */}
        <noscript
          dangerouslySetInnerHTML={{
            __html:
              "<style>.typewriter-text{clip-path:none!important;animation:none!important}.typewriter-caret{display:none!important}</style>",
          }}
        />
      </body>
    </html>
  );
}
