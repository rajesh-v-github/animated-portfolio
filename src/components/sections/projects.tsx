"use client";

import { motion } from "framer-motion";

import { fadeUp, staggerContainer, viewportOnce } from "@/components/motion/variants";
import { Icon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { programTools, projects, type Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";

function ProjectCard({ project }: { project: Project }) {
  const featured = Boolean(project.featured);

  return (
    <motion.article variants={fadeUp} className={cn(featured && "lg:col-span-2")}>
      <SpotlightCard className="h-full p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7">
        <div className="flex h-full flex-col">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 text-primary">
                <Icon name={project.icon} className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground sm:text-xl">
                  {project.name}
                </h3>
                <p className="text-xs text-slate-400 sm:text-sm">{project.type}</p>
              </div>
            </div>
            <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              {project.sector}
            </span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
            {project.description}
          </p>

          <div className={cn("mt-6 grid gap-6", featured && "lg:grid-cols-2 lg:gap-10")}>
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
                Responsibilities
              </h4>
              <ul className="mt-3 space-y-2">
                {project.responsibilities.map((responsibility) => (
                  <li
                    key={responsibility}
                    className="flex items-start gap-2.5 text-sm text-slate-300"
                  >
                    <Icon name="Check" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{responsibility}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
                Technologies
              </h4>
              <ul className="mt-3 flex flex-wrap gap-2" aria-label="Technologies">
                {project.technologies.map((technology) => (
                  <li
                    key={technology}
                    className="rounded-full border border-slate-800 bg-slate-900/80 px-3 py-1 text-xs text-slate-300"
                  >
                    {technology}
                  </li>
                ))}
              </ul>

              <h4 className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
                Outcome
              </h4>
              <p className="mt-3 flex items-start gap-2.5 rounded-xl border border-success/20 bg-success/5 p-3.5 text-sm leading-relaxed text-slate-300">
                <Icon name="TrendingUp" className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                <span>{project.outcome}</span>
              </p>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </motion.article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section-spacing">
      <div className="container-page">
        <SectionHeading
          eyebrow="Projects Showcase"
          title="Enterprise programs"
          highlight="delivered"
          description="Insurance, Medicare and configurable product programs — validated from business rules through production output."
        />

        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 grid gap-6 lg:grid-cols-2"
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-slate-800/80 bg-slate-900/40 px-5 py-4"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
            Tools &amp; environment
          </span>
          {programTools.map((tool) => (
            <span
              key={tool}
              className="rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-xs text-slate-300"
            >
              {tool}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
