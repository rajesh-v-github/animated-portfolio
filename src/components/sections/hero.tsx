"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Download, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { useRef } from "react";

import { easeOutExpo } from "@/components/motion/variants";
import { ReleasePipelineCard } from "@/components/sections/release-pipeline-card";
import { ParticleField } from "@/components/ui/particle-field";
import { RotatingText } from "@/components/ui/rotating-text";
import { Typewriter } from "@/components/ui/typewriter";
import { profile } from "@/data/portfolio";

const nameCharDuration = 42;
const nameStartDelay = 350;

const entrance = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: easeOutExpo },
});

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Subtle parallax as the visitor scrolls past the hero.
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 96]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 180]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative isolate overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-36 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-20 lg:pt-32"
    >
      {/* Background layers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid mask-radial-fade" />
        <motion.div
          style={{ y: glowY }}
          className="absolute -top-48 left-1/2 h-[520px] w-[920px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(56,189,248,0.22),transparent)]"
        />
        <div className="absolute right-[-12%] top-1/3 h-[440px] w-[440px] rounded-full bg-[radial-gradient(closest-side,rgba(6,182,212,0.16),transparent)]" />
        <div className="absolute bottom-0 left-[-10%] h-[380px] w-[380px] rounded-full bg-[radial-gradient(closest-side,rgba(16,185,129,0.1),transparent)]" />
        <ParticleField className="absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="container-page">
        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10"
        >
          <div className="lg:col-span-7">
            <motion.div {...entrance(0.05)} className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-xs font-medium text-primary">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {profile.yearsOfExperience}+ Years in Quality Assurance
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900/60 px-3.5 py-1.5 text-xs text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                {profile.location}
              </span>
            </motion.div>

            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] xl:text-[3.5rem]">
              <span className="sr-only">{profile.name}</span>
              <span aria-hidden="true">
                <Typewriter
                  text={profile.firstName}
                  className="block sm:inline-block"
                  caret={false}
                  charDuration={nameCharDuration}
                  delay={nameStartDelay}
                />{" "}
                <Typewriter
                  text={profile.lastName}
                  className="block sm:inline-block"
                  caretClassName="hidden sm:block"
                  charDuration={nameCharDuration}
                  delay={
                    nameStartDelay + profile.firstName.length * nameCharDuration + 90
                  }
                />
              </span>
            </h1>

            <motion.p
              {...entrance(0.7)}
              className="mt-4 font-display text-lg font-medium text-slate-200 sm:text-xl lg:text-2xl"
            >
              Tech Lead – <span className="gradient-text">Quality Assurance</span>
            </motion.p>

            <motion.div
              {...entrance(0.85)}
              className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm sm:text-base"
            >
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-slate-400">
                Specialising in
              </span>
              <RotatingText
                phrases={profile.specialties}
                className="h-7 font-medium text-primary"
              />
            </motion.div>

            <motion.p
              {...entrance(1)}
              className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            >
              {profile.heroSummary}
            </motion.p>

            <motion.div {...entrance(1.15)} className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href={profile.resumeUrl}
                download
                className="focus-ring group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-primary to-accent px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-all duration-300 hover:brightness-110 sm:text-base"
              >
                <Download
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
                Download Resume
              </a>
              <a
                href="#contact"
                className="focus-ring group inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/60 px-6 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:border-primary/50 hover:bg-slate-900 sm:text-base"
              >
                Contact Me
                <ArrowUpRight
                  className="h-4 w-4 text-primary transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </motion.div>

            <motion.div
              {...entrance(1.3)}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-400"
            >
              <a
                href={profile.emailHref}
                className="focus-ring inline-flex items-center gap-2 rounded transition-colors hover:text-primary"
              >
                <Mail className="h-4 w-4 text-slate-400" aria-hidden="true" />
                {profile.email}
              </a>
              <a
                href={profile.phoneHref}
                className="focus-ring inline-flex items-center gap-2 rounded transition-colors hover:text-primary"
              >
                <Phone className="h-4 w-4 text-slate-400" aria-hidden="true" />
                {profile.phone}
              </a>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <ReleasePipelineCard />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
