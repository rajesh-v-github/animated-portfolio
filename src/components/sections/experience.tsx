"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { fadeUp, viewportOnce } from "@/components/motion/variants";
import { Icon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { experience } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 65%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="section-spacing">
      <div className="container-page">
        <SectionHeading
          eyebrow="Experience"
          title="A decade of"
          highlight="quality leadership"
          description="From hands-on test execution to owning release sign-off for enterprise insurance programs."
        />

        <div ref={timelineRef} className="relative mx-auto mt-14 max-w-5xl">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-4 top-2 w-px bg-slate-800 md:left-[200px]"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScale }}
            className="absolute bottom-0 left-4 top-2 w-px origin-top bg-gradient-to-b from-primary via-accent to-success md:left-[200px]"
          />

          <div className="space-y-10 md:space-y-12">
            {experience.map((item) => (
              <motion.article
                key={item.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="relative pl-12 md:grid md:grid-cols-[200px_1fr] md:gap-10 md:pl-0"
              >
                <div className="mb-3 md:mb-0 md:pt-6 md:pr-4 md:text-right">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">
                    {item.period}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{item.duration}</p>
                </div>

                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute left-4 top-1.5 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-2 border-slate-700 bg-background md:left-[200px] md:top-7",
                    item.current && "border-primary",
                  )}
                >
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full bg-slate-600",
                      item.current && "bg-primary",
                    )}
                  />
                </span>

                <div className="rounded-2xl border border-slate-800/80 bg-slate-900/50 p-6 transition-colors duration-300 hover:border-primary/30 sm:p-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-lg font-semibold text-foreground sm:text-xl">
                      {item.role}
                    </h3>
                    {item.current ? (
                      <span className="rounded-full border border-success/30 bg-success/10 px-2.5 py-0.5 text-[11px] font-medium text-success">
                        Current
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-1 flex items-center gap-2 text-sm font-medium text-slate-300">
                    <Icon name="Building2" className="h-4 w-4 text-slate-500" />
                    {item.company}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                    {item.summary}
                  </p>

                  {item.responsibilities.length > 0 ? (
                    <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                      {item.responsibilities.map((responsibility) => (
                        <li
                          key={responsibility}
                          className="flex items-start gap-2.5 text-sm text-slate-300"
                        >
                          <Icon
                            name="CheckCircle2"
                            className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                          />
                          <span>{responsibility}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-slate-800 bg-slate-900/80 px-3 py-1 text-xs text-slate-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
