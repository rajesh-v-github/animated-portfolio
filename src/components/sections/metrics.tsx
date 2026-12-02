"use client";

import { motion } from "framer-motion";

import { fadeUp, staggerContainer, viewportOnce } from "@/components/motion/variants";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { Icon } from "@/components/ui/icons";
import { metrics } from "@/data/portfolio";

export function Metrics() {
  return (
    <section id="metrics" aria-label="Experience metrics" className="relative py-10 sm:py-14">
      <div className="container-page">
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.id}
              variants={fadeUp}
              className="group relative overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/50 p-6 transition-colors duration-300 hover:border-primary/40"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />

              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                  <Icon name={metric.icon} className="h-5 w-5" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-600">
                  0{index + 1}
                </span>
              </div>

              <div className="mt-5 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-[2.6rem]">
                {metric.value !== undefined ? (
                  <AnimatedCounter value={metric.value} suffix={metric.suffix} />
                ) : (
                  <span className="text-3xl sm:text-4xl">{metric.text}</span>
                )}
              </div>

              <p className="mt-1 font-medium text-foreground">{metric.label}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{metric.description}</p>

              {metric.chips ? (
                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Programs">
                  {metric.chips.map((chip) => (
                    <li
                      key={chip}
                      className="rounded-full border border-slate-800 bg-slate-900/80 px-2.5 py-0.5 text-[11px] text-slate-400"
                    >
                      {chip}
                    </li>
                  ))}
                </ul>
              ) : null}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
