"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useState, type PointerEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  Boxes,
  Check,
  Cloud,
  Code2,
  Cpu,
  Database,
  Download,
  ExternalLink,
  GitBranch,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Menu,
  Phone,
  Sparkles,
  Users,
  Workflow,
  X,
} from "lucide-react";

import DeliveryValidationCard from "@/components/portfolio-b/DeliveryValidationCard";
import { LinkedInIcon } from "@/components/ui/icons";
import { portfolioB } from "@/data/portfolio-b";

const NeuralNetworkCanvas = dynamic(
  () => import("@/components/three/NeuralNetworkCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="fixed inset-0 z-0 bg-[#070316]" />
    ),
  },
);

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const expertiseIcons = [Code2, Layers, Boxes, Workflow, Cloud, Database];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-300">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export default function PortfolioBExperience() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { profile } = portfolioB;

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const target = (event.target as HTMLElement).closest<HTMLElement>(".b-gloss");
    if (!target) return;

    const rect = target.getBoundingClientRect();
    target.style.setProperty("--glow-x", `${event.clientX - rect.left}px`);
    target.style.setProperty("--glow-y", `${event.clientY - rect.top}px`);
  };

  return (
    <main
      className="site-b relative min-h-screen overflow-hidden bg-[#070316] text-slate-100"
      onPointerMove={handlePointerMove}
    >
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_16%_10%,rgba(168,85,247,0.18),transparent_36%),radial-gradient(ellipse_at_84%_24%,rgba(99,102,241,0.2),transparent_40%),radial-gradient(ellipse_at_52%_94%,rgba(217,70,239,0.12),transparent_44%)]" />
      <div className="pointer-events-none fixed inset-0 z-0 animate-aurora opacity-80 [background:radial-gradient(ellipse_at_28%_28%,rgba(34,211,238,0.1),transparent_30%),radial-gradient(ellipse_at_72%_62%,rgba(168,85,247,0.16),transparent_34%),radial-gradient(ellipse_at_48%_88%,rgba(59,130,246,0.08),transparent_36%)]" />
      <NeuralNetworkCanvas />

      <div className="relative z-10">
        <header className="fixed inset-x-0 top-0 z-50 px-4 py-4 sm:px-7">
          <div className="b-nav-glass b-gloss b-gloss-violet mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-2xl px-4 py-3 sm:px-5">
            <a
              href="#hero"
              className="b-gloss b-gloss-cyan flex shrink-0 items-center gap-2.5 rounded-full border border-cyan-300/20 bg-cyan-300/5 px-3.5 py-2 text-xs font-semibold tracking-[0.2em] text-cyan-100 transition-colors hover:bg-cyan-300/10"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_#00D4FF]" />
              {profile.initials}
              <span className="hidden text-slate-400 sm:inline">/ TECH LEAD</span>
            </a>

            <nav className="hidden items-center gap-0.5 lg:flex">
              {portfolioB.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="b-gloss b-gloss-violet rounded-full px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="b-gloss b-gloss-cyan inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3.5 py-2 text-xs font-semibold text-cyan-100 transition-colors hover:bg-cyan-300/20 sm:px-4 sm:text-sm"
              >
                <Download className="h-3.5 w-3.5" />
                Resume
              </a>
              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                className="b-gloss b-gloss-violet flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 lg:hidden"
                aria-label={menuOpen ? "Close navigation" : "Open navigation"}
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {menuOpen ? (
            <nav className="mx-auto mt-2 grid max-w-7xl gap-1 rounded-2xl border border-white/10 bg-[#070316]/95 p-3 shadow-2xl backdrop-blur-2xl lg:hidden">
              {portfolioB.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="b-gloss b-gloss-violet rounded-xl px-4 py-3 text-sm text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          ) : null}
        </header>

        <section
          id="hero"
          className="mx-auto flex min-h-screen max-w-7xl items-center px-5 pb-16 pt-28 sm:px-8 sm:pt-32"
        >
          <div className="grid w-full items-center gap-10 lg:grid-cols-2 xl:grid-cols-[1.05fr_0.85fr_0.85fr] xl:gap-8">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={reveal}
              custom={0}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/5 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-200 sm:text-xs">
                <Sparkles className="h-3.5 w-3.5" />
                Full Stack Engineering · Enterprise Commerce
              </div>

              <h1 className="mt-7 text-5xl font-semibold leading-[0.98] tracking-tight text-white sm:text-6xl xl:text-7xl">
                {profile.firstName}
                <span className="block bg-gradient-to-r from-violet-300 via-sky-400 to-cyan-300 bg-clip-text text-transparent">
                  {profile.lastName}
                  <span className="b-cursor" aria-hidden="true" />
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-slate-200 sm:text-xl">
                {profile.roleLine}
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
                {profile.heroSummary}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {profile.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-xs text-slate-300"
                  >
                    {area}
                  </span>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href="#experience"
                  className="b-gloss b-gloss-cyan group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-300 via-sky-400 to-cyan-300 px-5 py-3 text-sm font-semibold text-[#070316] shadow-[0_10px_35px_rgba(139,92,246,0.28)] transition-transform hover:-translate-y-0.5"
                >
                  View experience
                  <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                </a>
                <a
                  href="#projects"
                  className="b-gloss b-gloss-violet inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10"
                >
                  Selected work
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="b-gloss b-gloss-violet inline-flex items-center gap-2 rounded-full px-3 py-3 text-sm font-medium text-slate-400 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                  Get in touch
                </a>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-cyan-300" />
                  {profile.location}
                </span>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-cyan-200"
                >
                  <GitBranch className="h-3.5 w-3.5" />
                  github.com/rajesh-v-github
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-cyan-200"
                >
                  <LinkedInIcon className="h-3.5 w-3.5" />
                  linkedin.com/in/rajeshvuppula
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.12 }}
              className="relative mx-auto w-full max-w-md lg:max-w-none xl:h-[540px]"
            >
              <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-cyan-300/15 via-transparent to-violet-500/15 blur-2xl" />
              <div className="b-glass b-gloss b-gloss-violet group relative h-full overflow-hidden rounded-[2rem] p-2.5 shadow-[0_30px_100px_rgba(0,0,0,0.5)]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.55rem] bg-[#0D0824] xl:aspect-auto xl:h-full">
                  <Image
                    src={profile.photoUrl}
                    alt={`${profile.name} — ${profile.title}`}
                    fill
                    priority
                    unoptimized
                    sizes="(max-width: 1024px) 90vw, 420px"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.025]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070316]/85 via-transparent to-transparent" />
                  <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-[#070316]/65 p-4 backdrop-blur-xl">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-white">{profile.name}</p>
                        <p className="mt-1 text-xs text-slate-400">
                          JavaScript · React/Next.js · Node.js
                        </p>
                      </div>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cyan-300/10 text-cyan-300">
                        <Check className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -right-3 top-8 hidden rounded-2xl border border-white/10 bg-[#070316]/80 px-4 py-3 shadow-xl backdrop-blur-xl sm:block">
                <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400">Experience</p>
                <p className="mt-1 text-lg font-semibold text-cyan-200">14+ years</p>
              </div>
            </motion.div>

            <div className="mx-auto w-full max-w-md lg:col-span-2 xl:col-span-1 xl:h-[540px] xl:max-w-none">
              <DeliveryValidationCard />
            </div>
          </div>
        </section>

        <section className="border-y border-white/10 bg-[#070316]/45 backdrop-blur-xl">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-4 sm:px-8 lg:grid-cols-4">
            {portfolioB.metrics.map((metric) => (
              <div key={metric.label} className="px-4 py-7 sm:px-6 sm:py-9">
                <p className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {metric.value}
                </p>
                <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-cyan-200">
                  {metric.label}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-500">{metric.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={reveal}
          >
            <SectionHeading
              eyebrow={portfolioB.about.eyebrow}
              title={portfolioB.about.title}
            />
          </motion.div>

          <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={reveal}
              className="space-y-5"
            >
              {portfolioB.about.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-sm leading-7 text-slate-400 sm:text-base">
                  {paragraph}
                </p>
              ))}
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2">
              {portfolioB.about.focus.map((item, index) => {
                const Icon = [Layers, Cloud, Users, Cpu][index] ?? Layers;
                return (
                  <motion.article
                    key={item.title}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.25 }}
                    variants={reveal}
                    custom={index * 0.06}
                    whileHover={{ y: -4, scale: 1.01 }}
                    className="b-glass b-gloss b-gloss-violet rounded-2xl p-5 transition-colors hover:border-violet-300/30"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 text-base font-semibold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="expertise"
          className="border-y border-white/10 bg-[#070316]/45 backdrop-blur-xl"
        >
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={reveal}
            >
              <SectionHeading
                eyebrow="Expertise"
                title="A full-stack foundation with enterprise depth."
                description="JavaScript, React.js, Next.js, and Node.js first, on a foundation of enterprise Java and commerce platforms."
              />
            </motion.div>

            <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {portfolioB.expertise.map((category, index) => {
                const Icon = expertiseIcons[index] ?? Code2;
                return (
                  <motion.article
                    key={category.id}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={reveal}
                    custom={(index % 3) * 0.05}
                    whileHover={{ y: -7, scale: 1.015, rotateX: 1.8, rotateY: -1.8 }}
                    style={{ transformPerspective: 1000 }}
                    className="b-glass b-gloss b-gloss-violet group rounded-2xl p-6 transition-all hover:border-violet-300/35"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-300/15 to-indigo-500/10 text-cyan-300">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-6 text-lg font-semibold text-white">{category.label}</h3>
                    <p className="mt-2 min-h-[42px] text-sm leading-relaxed text-slate-400">
                      {category.tagline}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="b-gloss b-gloss-violet b-skill-label rounded-lg border px-2.5 py-1.5 text-[11px] text-slate-300 transition-all group-hover:text-white"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="experience" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
          >
            <SectionHeading
              eyebrow="Experience"
              title="A career built from systems thinking."
              description="From production support and Java engineering to React.js, Next.js, and Node.js delivery, commerce modernization, cloud, and technical leadership."
            />
          </motion.div>

          <div className="relative mt-14">
            <div className="absolute bottom-0 left-[7px] top-2 w-px bg-gradient-to-b from-cyan-300/50 via-indigo-400/25 to-transparent sm:left-[9px]" />
            <div className="space-y-5">
              {portfolioB.experience.map((item, index) => (
                <motion.article
                  key={item.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.12 }}
                  variants={reveal}
                  custom={(index % 2) * 0.05}
                  className="relative pl-8 sm:pl-12"
                >
                  <span className="absolute left-0 top-7 flex h-4 w-4 items-center justify-center rounded-full border border-cyan-300/40 bg-[#070316] sm:h-5 sm:w-5">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_#00D4FF]" />
                  </span>

                  <div className="b-glass b-gloss b-gloss-violet rounded-2xl p-5 sm:p-7">
                    <div className="flex flex-col gap-3 border-b border-white/10 pb-5 md:flex-row md:items-start md:justify-between">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-[0.16em] text-cyan-300">
                          {item.company}
                        </p>
                        <h3 className="mt-2 text-lg font-semibold text-white sm:text-xl">
                          {item.role}
                        </h3>
                        <p className="mt-1 text-sm text-slate-400">{item.client}</p>
                      </div>
                      <span className="shrink-0 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300">
                        {item.period}
                      </span>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-slate-300">{item.summary}</p>
                    <ul className="mt-4 grid gap-2.5">
                      {item.responsibilities.map((responsibility) => (
                        <li
                          key={responsibility}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-400"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-300" />
                          {responsibility}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-md bg-cyan-300/[0.06] px-2.5 py-1 text-[11px] text-cyan-100/80"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="projects"
          className="border-y border-white/10 bg-[#070316]/45 backdrop-blur-xl"
        >
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={reveal}
            >
              <SectionHeading
                eyebrow="Selected work"
                title="Personal and professional projects."
                description="Independently built products alongside enterprise engineering initiatives delivered across commerce platforms, client websites, and migrations."
              />
            </motion.div>

            <div className="mt-12 space-y-14">
              {[
                {
                  key: "personal",
                  label: "Personal projects",
                  note: "Products designed, built, and shipped independently.",
                  items: portfolioB.projects.filter(
                    (project) => project.category === "personal",
                  ),
                },
                {
                  key: "professional",
                  label: "Professional projects",
                  note: "Engineering initiatives delivered for enterprise clients and platforms.",
                  items: portfolioB.projects.filter(
                    (project) => project.category === "professional",
                  ),
                },
              ].map((group) => (
                <div key={group.key}>
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">
                      {group.label}
                    </span>
                    <span className="h-px flex-1 bg-gradient-to-r from-cyan-300/40 to-transparent" />
                  </div>
                  <p className="mt-3 max-w-2xl text-sm text-slate-400">
                    {group.note}
                  </p>

                  <div className="mt-7 grid gap-5 lg:grid-cols-3">
                    {group.items.map((project, index) => (
                      <motion.article
                        key={project.id}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={reveal}
                        custom={index * 0.06}
                        whileHover={{ y: -6, scale: 1.012 }}
                        className="b-glass b-gloss b-gloss-violet group flex flex-col rounded-2xl p-6 transition-all hover:border-violet-300/35"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="rounded-full border border-cyan-300/15 bg-cyan-300/5 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-cyan-200">
                            {project.type}
                          </span>
                          <span className="text-xs text-slate-500">
                            {project.year}
                          </span>
                        </div>
                        <h3 className="mt-6 text-xl font-semibold text-white">
                          {project.name}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-slate-400">
                          {project.description}
                        </p>
                        <ul className="mt-5 flex-1 space-y-2.5">
                          {project.highlights.map((highlight) => (
                            <li
                              key={highlight}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                            >
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                              {highlight}
                            </li>
                          ))}
                        </ul>
                        {project.links.length > 0 ? (
                          <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                            {project.links.map((link) => (
                              <a
                                key={link.url}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="b-gloss b-gloss-cyan inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300 transition-colors hover:border-cyan-300/35 hover:text-cyan-100"
                              >
                                {link.label}
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            ))}
                          </div>
                        ) : null}
                      </motion.article>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="education"
          className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28"
        >
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
          >
            <SectionHeading
              eyebrow="Education & Certifications"
              title="Academic foundation."
              description="Postgraduate and undergraduate studies in computer applications and science, complemented by professional certification."
            />
          </motion.div>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {portfolioB.education.map((item, index) => (
              <motion.article
                key={item.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={reveal}
                custom={index * 0.06}
                whileHover={{ y: -6, scale: 1.012 }}
                className="b-glass b-gloss b-gloss-violet flex flex-col rounded-2xl p-6 transition-all hover:border-violet-300/35"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full border border-cyan-300/15 bg-cyan-300/5 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-cyan-200">
                    Degree
                  </span>
                  <span className="text-xs text-slate-500">{item.year}</span>
                </div>
                <span className="mt-6 flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-300">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-semibold leading-snug text-white sm:text-xl">
                  {item.degree}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {item.institution}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">
                  {item.university}
                </p>
              </motion.article>
            ))}

            {portfolioB.certifications.map((certification, index) => (
              <motion.article
                key={certification.credentialId}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={reveal}
                custom={(index + 2) * 0.06}
                whileHover={{ y: -6, scale: 1.012 }}
                className="b-glass b-gloss b-gloss-violet flex flex-col rounded-2xl p-6 transition-all hover:border-violet-300/35"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full border border-violet-300/15 bg-violet-300/5 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-violet-200">
                    Certification
                  </span>
                  <span className="text-xs text-slate-500">
                    {certification.completed}
                  </span>
                </div>
                <span className="mt-6 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-400/10 text-violet-300">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-semibold leading-snug text-white sm:text-xl">
                  {certification.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {certification.issuer} · {certification.instructor}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">
                  {certification.durationHours} hours · Certificate no.{" "}
                  {certification.credentialId}
                </p>
                <a
                  href={certification.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="b-gloss b-gloss-cyan mt-5 inline-flex items-center gap-1.5 self-start rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300 transition-colors hover:border-violet-300/35 hover:text-violet-100"
                >
                  View credential
                  <ExternalLink className="h-3 w-3" />
                </a>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="leadership" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={reveal}
            >
              <SectionHeading
                eyebrow="Leadership"
                title="Technical leadership that stays close to the work."
                description="I believe the strongest technology leaders combine architectural thinking with hands-on engineering empathy. Hands-on Tech Lead mentoring a small team of 1–3 developers (max two at a time), including a senior peer and two juniors, through reviews and pairing."
              />
            </motion.div>

            <div className="space-y-4">
              {portfolioB.leadership.map((item, index) => (
                <motion.article
                  key={item.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.25 }}
                  variants={reveal}
                  custom={index * 0.06}
                  className="b-glass b-gloss b-gloss-violet flex gap-5 rounded-2xl p-6"
                >
                  <span className="text-sm font-semibold text-cyan-300">0{index + 1}</span>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="px-4 pb-10 sm:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
            className="b-gloss b-gloss-violet relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-violet-300/20 bg-gradient-to-br from-[#1B103D]/92 via-[#0D0824]/92 to-[#24124A]/92 p-7 shadow-[0_30px_100px_rgba(0,0,0,0.4)] backdrop-blur-2xl sm:p-12 lg:p-16"
          >
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-300/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl" />

            <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
                  {portfolioB.contact.eyebrow}
                </p>
                <h2 className="mt-5 max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                  {portfolioB.contact.title}
                </h2>
                <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
                  {portfolioB.contact.description}
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={profile.emailHref}
                  className="b-gloss b-gloss-violet group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-violet-300/35 hover:bg-violet-300/5"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-300">
                      <Mail className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-[10px] uppercase tracking-[0.16em] text-slate-500">
                        Email
                      </span>
                      <span className="mt-1 block text-sm text-slate-200">{profile.email}</span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300" />
                </a>

                <a
                  href={profile.phoneHref}
                  className="b-gloss b-gloss-violet group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-violet-300/35 hover:bg-violet-300/5"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-400/10 text-indigo-300">
                      <Phone className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-[10px] uppercase tracking-[0.16em] text-slate-500">
                        Phone
                      </span>
                      <span className="mt-1 block text-sm text-slate-200">{profile.phone}</span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300" />
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="b-gloss b-gloss-violet group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-violet-300/35 hover:bg-violet-300/5"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-400/10 text-violet-300">
                      <GitBranch className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-[10px] uppercase tracking-[0.16em] text-slate-500">
                        GitHub
                      </span>
                      <span className="mt-1 block text-sm text-slate-200">rajesh-v-github</span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300" />
                </a>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="b-gloss b-gloss-violet group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-violet-300/35 hover:bg-violet-300/5"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-400/10 text-sky-300">
                      <LinkedInIcon className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-[10px] uppercase tracking-[0.16em] text-slate-500">
                        LinkedIn
                      </span>
                      <span className="mt-1 block text-sm text-slate-200">rajeshvuppula</span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300" />
                </a>
              </div>
            </div>

            <div className="mt-10 flex justify-center">
              <a
                href={profile.resumeUrl}
                download
                className="b-gloss b-gloss-violet group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-400 via-indigo-400 to-cyan-300 px-7 py-3.5 text-sm font-semibold text-[#070316] shadow-[0_0_32px_rgba(139,92,246,0.38)] transition-transform hover:-translate-y-0.5"
              >
                <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                Download Full Resume (PDF)
              </a>
            </div>
          </motion.div>
        </section>

        <footer className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} {profile.name}. Built with React, Next.js, and Three.js.</p>
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
            Enterprise engineering · Modern web · Cloud
          </p>
        </footer>
      </div>
    </main>
  );
}
