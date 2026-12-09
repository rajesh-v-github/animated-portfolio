import { ArrowLeft, Download } from "lucide-react";
import Link from "next/link";

import { PrintButton } from "@/components/ui/print-button";
import { portfolioB } from "@/data/portfolio-b";

const headingClassName =
  "font-mono text-xs uppercase tracking-[0.2em] text-slate-500 print:text-slate-600";

export default function PortfolioBResume() {
  const { profile } = portfolioB;

  return (
    <div id="top" className="pb-24 pt-28 sm:pt-36">
      <div className="container-page">
        <div className="no-print mx-auto mb-8 flex max-w-4xl flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="focus-ring inline-flex items-center gap-2 rounded-lg text-sm text-slate-400 transition-colors hover:text-cyan-300"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to portfolio
          </Link>
          <div className="flex items-center gap-3">
            <PrintButton />
            <a
              href={profile.resumeUrl}
              download
              className="focus-ring inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-sky-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:brightness-110"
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
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-sky-700"
              >
                GitHub
              </a>
            </div>
          </header>

          <section className="mt-6">
            <h2 className={headingClassName}>Professional Summary</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{profile.summary}</p>
          </section>

          <section className="mt-6">
            <h2 className={headingClassName}>Technical Expertise</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {portfolioB.expertise.map((category) => (
                <div key={category.id}>
                  <h3 className="text-sm font-semibold text-slate-900">{category.label}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700">
                    {category.skills.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <h2 className={headingClassName}>Professional Experience</h2>
            <div className="mt-3 space-y-5">
              {portfolioB.experience.map((item) => (
                <div key={item.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-slate-900">
                      {item.role} <span className="font-normal text-slate-700">— {item.company}</span>
                    </h3>
                    <span className="text-xs text-slate-500">{item.period}</span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-sky-700">{item.client}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700">{item.summary}</p>
                  {item.responsibilities.length > 0 ? (
                    <ul className="mt-2 grid gap-x-6 gap-y-1 sm:grid-cols-2">
                      {item.responsibilities.map((responsibility) => (
                        <li
                          key={responsibility}
                          className="flex items-start gap-2 text-sm leading-relaxed text-slate-700"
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
                  <p className="mt-2 text-xs leading-relaxed text-slate-500">
                    <span className="font-semibold text-slate-600">Stack:</span>{" "}
                    {item.technologies.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <h2 className={headingClassName}>Selected Projects</h2>
            <div className="mt-3 space-y-3">
              {portfolioB.projects.map((project) => (
                <div key={project.id}>
                  <h3 className="text-sm font-semibold text-slate-900">
                    {project.name}{" "}
                    <span className="font-normal text-slate-500">· {project.type}</span>
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700">
                    {project.description}
                  </p>
                  <ul className="mt-1 grid gap-x-6 gap-y-1 sm:grid-cols-2">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-sm leading-relaxed text-slate-700"
                      >
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-400"
                          aria-hidden="true"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
