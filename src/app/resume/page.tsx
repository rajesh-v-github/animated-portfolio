import { ArrowLeft, Download, FileText } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { PrintButton } from "@/components/ui/print-button";
import { education, experience, profile, projects, skillCategories } from "@/data/portfolio";
import { getCurrentSite } from "@/lib/sites";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getCurrentSite();

  if (site.id === "b") {
    return {
      title: "Resume",
      description: "The second portfolio resume will be added here.",
      robots: { index: false, follow: false },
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
    return (
      <div className="relative min-h-screen overflow-hidden bg-[#050816] px-5 py-24 text-slate-100 sm:px-8">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(34,211,238,0.14),transparent_38%),radial-gradient(circle_at_80%_80%,rgba(124,58,237,0.16),transparent_42%)]" />
        <div className="relative mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center rounded-[2rem] border border-white/10 bg-slate-950/70 p-8 text-center shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:p-12">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-300">
            <FileText className="h-6 w-6" />
          </span>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200">
            Portfolio B · Resume
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Resume content coming soon
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
            The second resume document has not been added yet. Once it is
            provided, this route will render the independent Portfolio B resume.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-5 py-2.5 text-sm font-medium text-cyan-100 transition-colors hover:bg-cyan-300/20"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to portfolio
          </Link>
        </div>
      </div>
    );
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
