"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { fadeUp, staggerContainer, viewportOnce } from "@/components/motion/variants";
import { Icon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { about } from "@/data/portfolio";

export function About() {
  const processRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: processRef,
    offset: ["start 85%", "end 55%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="about" className="section-spacing">
      <div className="container-page">
        <SectionHeading
          eyebrow={about.eyebrow}
          title={about.title}
          highlight={about.highlight}
          className="max-w-4xl"
        />

        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <motion.div
            variants={staggerContainer(0.12)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="space-y-4 lg:col-span-7"
          >
            {about.paragraphs.map((paragraph) => (
              <motion.p
                key={paragraph.slice(0, 40)}
                variants={fadeUp}
                className="text-base leading-relaxed text-muted sm:text-lg"
              >
                {paragraph}
              </motion.p>
            ))}
          </motion.div>

          <motion.div
            variants={staggerContainer(0.1, 0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex flex-col gap-4 lg:col-span-5"
          >
            {about.domains.map((domain) => (
              <motion.div
                key={domain.name}
                variants={fadeUp}
                className="flex items-start gap-4 rounded-2xl border border-slate-800/80 bg-slate-900/50 p-5 transition-colors duration-300 hover:border-primary/30"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 text-primary">
                  <Icon name={domain.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-foreground">
                    {domain.name}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">
                    {domain.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Process timeline */}
        <div className="mt-16 sm:mt-20">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <h3 className="font-display text-xl font-semibold text-foreground sm:text-2xl">
              {about.process.title}
            </h3>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              {about.process.description}
            </p>
          </motion.div>

          <div ref={processRef} className="relative mt-10">
            {/* Connecting line: horizontal on desktop, vertical on mobile */}
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 top-6 hidden h-px bg-slate-800 lg:block"
            />
            <motion.div
              aria-hidden="true"
              style={{ scaleX: lineScale }}
              className="absolute left-0 right-0 top-6 hidden h-px origin-left bg-gradient-to-r from-primary via-accent to-success lg:block"
            />
            <div
              aria-hidden="true"
              className="absolute bottom-6 left-6 top-6 w-px bg-slate-800 lg:hidden"
            />
            <motion.div
              aria-hidden="true"
              style={{ scaleY: lineScale }}
              className="absolute bottom-6 left-6 top-6 w-px origin-top bg-gradient-to-b from-primary via-accent to-success lg:hidden"
            />

            <motion.ol
              variants={staggerContainer(0.12)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="grid gap-8 lg:grid-cols-5 lg:gap-6"
            >
              {about.process.steps.map((step) => (
                <motion.li key={step.step} variants={fadeUp} className="relative pl-16 lg:pl-0">
                  <span className="absolute left-0 top-0 z-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-700/80 bg-slate-900 text-primary shadow-glow lg:static lg:mb-5">
                    <Icon name={step.icon} className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                    {step.step}
                  </span>
                  <h4 className="mt-2 font-display text-base font-semibold text-foreground">
                    {step.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.description}</p>
                </motion.li>
              ))}
            </motion.ol>
          </div>
        </div>
      </div>
    </section>
  );
}
