"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { fadeUp, viewportOnce } from "@/components/motion/variants";
import { Icon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { education } from "@/data/portfolio";

export function Education() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="education" className="section-spacing">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Education"
              title="Academic"
              highlight="foundation"
              description="Computer science and engineering degrees that underpin my analytical approach to quality."
            />
          </div>

          <div ref={timelineRef} className="relative lg:col-span-7">
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-6 top-2 w-px bg-slate-800"
            />
            <motion.div
              aria-hidden="true"
              style={{ scaleY: lineScale }}
              className="absolute bottom-2 left-6 top-2 w-px origin-top bg-gradient-to-b from-primary to-accent"
            />

            <div className="space-y-8">
              {education.map((item, index) => (
                <motion.article
                  key={item.degree}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  className="relative pl-16"
                >
                  <span className="absolute left-0 top-0 z-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-700/80 bg-slate-900 text-primary shadow-glow">
                    <Icon
                      name={index === 0 ? "GraduationCap" : "School"}
                      className="h-5 w-5"
                    />
                  </span>

                  <div className="rounded-2xl border border-slate-800/80 bg-slate-900/50 p-6 transition-colors duration-300 hover:border-primary/30">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-foreground sm:text-xl">
                        {item.degree}
                      </h3>
                      {item.period ? (
                        <span className="font-mono text-xs uppercase tracking-[0.14em] text-slate-400">
                          {item.period}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 text-sm font-medium text-primary">{item.field}</p>
                    {item.institution ? (
                      <p className="mt-1 text-sm text-slate-300">{item.institution}</p>
                    ) : null}
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">{item.description}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
