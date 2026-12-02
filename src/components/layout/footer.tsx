import { ArrowUp, Mail, Phone } from "lucide-react";
import Link from "next/link";

import { LinkedInIcon } from "@/components/ui/icons";
import { navLinks, profile } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print relative border-t border-slate-800/80 bg-slate-950/40">
      <div className="container-page py-12 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="focus-ring inline-flex items-center gap-3 rounded-lg">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent font-display text-sm font-bold text-primary-foreground">
                {profile.initials}
              </span>
              <span className="font-display text-base font-semibold text-foreground">
                {profile.name}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {profile.title} with {profile.yearsOfExperience}+ years of experience across
              insurance, financial services and customer communication platforms.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={profile.emailHref}
                className="focus-ring flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/60 text-slate-400 transition-colors hover:border-primary/40 hover:text-primary"
                aria-label={`Email ${profile.name}`}
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={profile.phoneHref}
                className="focus-ring flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/60 text-slate-400 transition-colors hover:border-primary/40 hover:text-primary"
                aria-label={`Call ${profile.name}`}
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>
              {profile.linkedin ? (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/60 text-slate-400 transition-colors hover:border-primary/40 hover:text-primary"
                  aria-label={`${profile.name} on LinkedIn`}
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              ) : null}
            </div>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={`/${link.href}`}
                    className="focus-ring rounded text-sm text-slate-400 transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/resume"
                  className="focus-ring rounded text-sm text-slate-400 transition-colors hover:text-primary"
                >
                  Resume
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
              Get in touch
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <a
                  href={profile.emailHref}
                  className="focus-ring rounded transition-colors hover:text-primary"
                >
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={profile.phoneHref}
                  className="focus-ring rounded transition-colors hover:text-primary"
                >
                  {profile.phone}
                </a>
              </li>
              <li>{profile.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800/80 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-500">
            © {year} {profile.name}. All rights reserved.
          </p>
          <a
            href="#top"
            className="focus-ring group inline-flex items-center gap-2 rounded-lg text-xs font-medium text-slate-400 transition-colors hover:text-primary"
          >
            Back to top
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
