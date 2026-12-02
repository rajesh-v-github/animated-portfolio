"use client";

import { motion } from "framer-motion";

import { fadeUp, staggerContainer, viewportOnce } from "@/components/motion/variants";
import { Icon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/data/portfolio";

export function Testimonials() {
  return (
    <section id="testimonials" className="section-spacing">
      <div className="container-page">
        <SectionHeading
          eyebrow="Testimonials"
          title="What collaborators"
          highlight="say"
          description="Placeholder cards — replace them with real feedback from clients, managers or teammates."
          align="center"
        />

        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 grid gap-6 lg:grid-cols-3"
        >
          {testimonials.map((testimonial) => (
            <motion.figure
              key={testimonial.name}
              variants={fadeUp}
              className="relative flex h-full flex-col rounded-2xl border border-dashed border-slate-700/80 bg-slate-900/30 p-6"
            >
              <div className="flex items-center justify-between">
                <Icon name="Quote" className="h-7 w-7 text-primary/60" />
                <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-amber-300">
                  Placeholder
                </span>
              </div>

              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-300 sm:text-base">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-800/80 pt-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary/30 to-accent/20 font-display text-xs font-semibold text-primary">
                  {testimonial.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-xs text-slate-500">{testimonial.role}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
