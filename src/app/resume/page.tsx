import { ArrowLeft, Download } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import PortfolioBResume from "@/components/portfolio-b/PortfolioBResume";
import { PrintButton } from "@/components/ui/print-button";
import { education, experience, profile, projects, skillCategories } from "@/data/portfolio";
import { getCurrentSite } from "@/lib/sites";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getCurrentSite();

  if (site.id === "b") {
    return {
      title: "Resume",
      description: `Resume of ${site.name} — ${site.title}.`,
    };
  }

  return {
    title: "Resume",
    description: `Resume of ${profile.name} — ${profile.title} with ${profile.yearsOfExperience}+ years of experience.`,
  };
}

const headingClassName =
  "font-mono text-xs uppercase tracking-[0.2em] text-slate-500 print:text-slate-600";

export default async function ResumePage() {
  const site = await getCurrentSite();

  if (site.id === "b") {
    return <PortfolioBResume />;
  }

  return (
    <div id="top" className="pb-24 pt-28 sm:pt-36">
      <div className="container-page">
        <div className="no-print mx-auto mb-8 flex max-w-4xl flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="focus-ring inline-flex items-center gap-2 rounded-lg text-sm text-slate-400 transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to portfolio
          </Link>
          <div className="flex items-center gap-3">
            <PrintButton />
            <a
              href={profile.resumeUrl}
              download
              className="focus-ring inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:brightness-110"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download PDF
            </a>
          </div>
        </div>

        <article className="resume-sheet mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-6 text-slate-800 shadow-card sm:p-10 lg:p-12">
          <header className="border-b border-slate-200 pb-6">
            <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {profile.name}
            </h1>
            <p className="mt-1 text-base font-medium text-sky-700">{profile.roleLine}</p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-600">
              <span>{profile.location}</span>
              <a href={profile.emailHref} className="hover:text-sky-700">
                {profile.email}
              </a>
              <a href={profile.phoneHref} className="hover:text-sky-700">
                {profile.phone}
              </a>
            </div>
          </header>

          <section className="mt-6">
            <h2 className={headingClassName}>Professional Summary</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{profile.summary}</p>
          </section>

          <section className="mt-6">
            <h2 className={headingClassName}>Core Skills</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {skillCategories.map((category) => (
                <div key={category.id}>
                  <h3 className="text-sm font-semibold text-slate-900">{category.label}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700">
                    {category.skills.map((skill) => skill.name).join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <h2 className={headingClassName}>Professional Experience</h2>
            <div className="mt-3 space-y-5">
              {experience.map((item) => (
                <div key={item.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-slate-900">
                      {item.role} <span className="font-normal text-slate-700">— {item.company}</span>
                    </h3>
                    <span className="text-xs text-slate-500">{item.period}</span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700">{item.summary}</p>
                  {item.responsibilities.length > 0 ? (
                    <ul className="mt-2 grid gap-x-6 gap-y-1 sm:grid-cols-2">
                      {item.responsibilities.map((responsibility) => (
                        <li
                          key={responsibility}
                          className="flex items-start gap-2 text-sm text-slate-700"
                        >
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-400"
                            aria-hidden="true"
                          />
                          {responsibility}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <h2 className={headingClassName}>Key Projects</h2>
            <div className="mt-3 space-y-3">
              {projects.map((project) => (
                <div key={project.id}>
                  <h3 className="text-sm font-semibold text-slate-900">
                    {project.name}{" "}
                    <span className="font-normal text-slate-500">· {project.type}</span>
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700">
                    {project.responsibilities.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <h2 className={headingClassName}>Education</h2>
            <ul className="mt-2 space-y-1 text-sm text-slate-700">
              {education.map((item) => (
                <li key={item.degree}>
                  <span className="font-semibold text-slate-900">{item.degree}</span> — {item.field}
                  {item.institution ? `, ${item.institution}` : ""}
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </div>
  );
}
