"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown,
  Download,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  ShieldCheck,
  Award,
  Briefcase,
  Layers,
  GraduationCap,
  ChevronRight,
  Terminal,
  Cpu,
  Target,
  Zap,
  Users,
  Lightbulb,
  BookOpen,
  X,
  ExternalLink,
  ClipboardList,
  Bug,
  RefreshCw,
  Rocket,
} from "lucide-react";
import {
  profile,
  about,
  skillCategories,
  experience,
  projects,
  education,
  type Project,
} from "@/data/portfolio";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: i * 0.08,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

const chapters = [
  { id: "hero", label: "Hero" },
  { id: "kpi", label: "KPIs" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "journey", label: "Journey" },
  { id: "projects", label: "Projects" },
  { id: "why-hire", label: "Why Me" },
  { id: "contact", label: "Contact" },
];

const executiveKpis = [
  { label: "Years of Experience", value: "10+", sub: "Enterprise QA & Leadership", color: "from-cyan-400 to-blue-500" },
  { label: "Projects Delivered", value: "15+", sub: "Mission-Critical Releases", color: "from-purple-400 to-pink-500" },
  { label: "Automation & Regression", value: "95%", sub: "Release Confidence", color: "from-emerald-400 to-cyan-500" },
  { label: "Defects Investigated", value: "1,000+", sub: "Root-Cause Driven", color: "from-amber-400 to-orange-500" },
  { label: "Tools Mastered", value: "18+", sub: "QA, ALM & DevOps Stack", color: "from-blue-400 to-indigo-500" },
  { label: "Clients Supported", value: "5+", sub: "PMI, Aetna, AAA, Hanover, YGS", color: "from-pink-400 to-rose-500" },
  { label: "Industries Worked", value: "3", sub: "Insurance, Finance, Comms", color: "from-cyan-300 to-teal-400" },
  { label: "QA Frameworks Used", value: "6+", sub: "E2E, System & UAT", color: "from-violet-400 to-purple-500" },
];

const whyHireItems = [
  {
    title: "Problem Solving",
    desc: "Deep root-cause analysis across complex multi-tier insurance & customer communication workflows.",
    icon: Target,
    accent: "text-cyan-400",
  },
  {
    title: "Automation & Regression",
    desc: "Structured regression suites and business-rule validation that catch defects before production.",
    icon: Cpu,
    accent: "text-purple-400",
  },
  {
    title: "QA Leadership",
    desc: "10+ years leading QA teams, mentoring analysts, and owning release sign-offs with clients.",
    icon: Users,
    accent: "text-pink-400",
  },
  {
    title: "Quality Ownership",
    desc: "End-to-end accountability from requirement analysis and test data prep to production validation.",
    icon: ShieldCheck,
    accent: "text-emerald-400",
  },
  {
    title: "Innovation",
    desc: "Adopting modern QA tooling, visual/content verification, and streamlined defect lifecycles.",
    icon: Lightbulb,
    accent: "text-amber-400",
  },
  {
    title: "Continuous Learning",
    desc: "Constantly evolving with modern DevOps, API testing, and AI-assisted quality engineering.",
    icon: BookOpen,
    accent: "text-blue-400",
  },
];

const qaWorkflowSteps = [
  {
    title: "Requirement Analysis",
    desc: "Business rules mapped to test conditions",
    icon: ShieldCheck,
  },
  {
    title: "Test Design & Data",
    desc: "Scenarios, cases and test data prepared",
    icon: ClipboardList,
  },
  {
    title: "Execution & Defects",
    desc: "Functional, integration and end-to-end runs",
    icon: Bug,
  },
  {
    title: "Regression & Content QA",
    desc: "Generated documents and layouts verified",
    icon: RefreshCw,
  },
  {
    title: "Production Sign-off",
    desc: "Staging and production verification complete",
    icon: Rocket,
  },
];

export default function CinematicOverlay() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [typedText, setTypedText] = useState("");
  const [activeStep, setActiveStep] = useState(1);

  useEffect(() => {
    const stepTimer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % qaWorkflowSteps.length);
    }, 2800);
    return () => clearInterval(stepTimer);
  }, []);

  const fullBioLine =
    "INITIALIZING_PROFILE // NAVEEN_KONDAYAGUNTA :: TECH_LEAD_QA :: 10+_YEARS_EXPERIENCE :: STATUS: READY_FOR_IMPACT";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTypedText(fullBioLine.slice(0, i + 1));
      i++;
      if (i >= fullBioLine.length) clearInterval(interval);
    }, 28);
    return () => clearInterval(interval);
  }, []);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 16,
      rotateY: x * 16,
    });
  };

  const handleCardMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <div className="relative z-10 text-white selection:bg-sky-500/20 selection:text-sky-900">
      {/* Floating Top HUD */}
      <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-4 pointer-events-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a
            href="#hero"
            className="pointer-events-auto glass-panel px-4 py-2 rounded-full flex items-center gap-2.5 text-sm font-semibold tracking-wide whitespace-nowrap shrink-0"
          >
            <span className="w-2 h-2 rounded-full bg-rose-300 animate-pulse shadow-[0_0_12px_#FDA4AF]" />
            <span className="text-white">{profile.initials}</span>
            <span className="hidden md:inline text-rose-200/80 font-normal">
              | Tech Lead – QA
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1.5 glass-panel px-2.5 py-1.5 rounded-full pointer-events-auto">
            {chapters.map((ch) => (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium text-rose-100/90 hover:text-white hover:bg-[#E11D48]/30 border border-transparent hover:border-rose-300/30 transition-all whitespace-nowrap"
              >
                {ch.label}
              </a>
            ))}
          </nav>

          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto glass-panel px-4 py-2 rounded-full text-xs sm:text-sm font-medium text-rose-300 hover:text-white flex items-center gap-2 transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Resume</span>
          </a>
        </div>
      </header>

      {/* 1. HERO SECTION — LEFT INFO + RIGHT 3D HOLOGRAPHIC IDENTITY CARD */}
      <section
        id="hero"
        className="min-h-screen flex items-center pt-24 pb-16 px-4 sm:px-8 max-w-7xl mx-auto"
      >
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
          {/* LEFT SIDE */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-xs font-semibold text-rose-300 tracking-widest uppercase"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Future-Ready Quality Engineering
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.05]"
            >
              {profile.name.split(" ")[0]}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-[#E11D48] to-amber-300">
                {profile.name.split(" ")[1]}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-lg sm:text-2xl font-semibold text-rose-300 text-glow-cyan"
            >
              {profile.title}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="text-sm sm:text-base text-rose-100/90 max-w-2xl leading-relaxed"
            >
              {profile.heroSummary}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <a
                href="#kpi"
                className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#E11D48] to-[#800020] text-white font-bold text-sm shadow-[0_0_28px_rgba(0,229,255,0.45)] hover:shadow-[0_0_40px_rgba(124,58,237,0.7)] transition-all flex items-center gap-2"
              >
                <span>Explore Executive Profile</span>
                <ArrowDown className="w-4 h-4 animate-bounce" />
              </a>
              <a
                href="#contact"
                className="px-7 py-3.5 rounded-full glass-panel text-sm font-semibold text-white hover:text-rose-300 transition-all"
              >
                Mission Control
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.75 }}
              className="flex flex-wrap gap-3 pt-2"
            >
              <span className="px-3.5 py-1.5 rounded-full glass-panel text-xs text-rose-100/90">
                <strong className="text-rose-300">{profile.yearsOfExperience}+ Years</strong> Experience
              </span>
              <span className="px-3.5 py-1.5 rounded-full glass-panel text-xs text-rose-100/90 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#EC4899]" />
                {profile.location}
              </span>
            </motion.div>
          </div>

          {/* RIGHT SIDE — PHOTO FRAME + RELEASE VALIDATION PANEL */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6 items-center">
            {/* 3D HOLOGRAPHIC IDENTITY CARD WITH EXACT PHOTO */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.3 }}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              style={{
                transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                transition: "transform 0.18s ease-out",
              }}
              className="relative w-full max-w-[320px] mx-auto rounded-3xl p-1.5 bg-gradient-to-br from-rose-300 via-[#E11D48] to-amber-300 neon-pulse-border"
            >
              <div className="relative rounded-[22px] bg-[#2B020C] overflow-hidden p-3.5">
                {/* Holographic Scan Line */}
                <div className="absolute inset-x-0 h-20 bg-gradient-to-b from-transparent via-[#00E5FF]/25 to-transparent pointer-events-none z-20 holo-scan-line" />

                {/* Exact Uploaded Pro Photograph */}
                <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden border border-rose-300/20">
                  <img
                    src="/naveen-pro.png"
                    alt="Naveen Kondayagunta"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050816]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-mono text-rose-300">ID // QA-LEAD-01</div>
                      <div className="text-sm font-bold text-white">{profile.name}</div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-[10px] font-semibold text-emerald-300 uppercase">
                      Verified
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* RELEASE VALIDATION — QA WORKFLOW PANEL */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.45 }}
              className="relative gradient-border-card rounded-3xl p-5 w-full max-w-[360px] mx-auto"
            >
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-3.5 right-4 px-3 py-1 rounded-full glass-panel text-[11px] font-medium text-rose-200 flex items-center gap-1.5 border border-rose-300/40 shadow-[0_0_16px_rgba(225,29,72,0.35)]"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-rose-300 animate-pulse" />
                <span>Business rules verified</span>
              </motion.div>

              <div className="flex items-start justify-between gap-2 mb-5 pt-1">
                <div>
                  <span className="inline-block px-2 py-0.5 rounded bg-[#E11D48]/20 border border-rose-300/25 text-[10px] font-mono tracking-widest uppercase text-rose-200">
                    Release Validation
                  </span>
                  <h3 className="text-lg font-bold text-white mt-1">QA workflow</h3>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-[11px] font-medium text-emerald-300 flex items-center gap-1.5 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  In validation
                </span>
              </div>

              <div className="space-y-3.5 relative">
                {qaWorkflowSteps.map((step, idx) => {
                  const Icon = step.icon;
                  const isActive = idx === activeStep;
                  const isDone = idx < activeStep;
                  return (
                    <div
                      key={step.title}
                      onClick={() => setActiveStep(idx)}
                      className={`flex items-start gap-3 cursor-pointer transition-all duration-300 ${
                        isActive ? "opacity-100 scale-[1.01]" : isDone ? "opacity-80" : "opacity-55 hover:opacity-85"
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-all duration-300 ${
                          isActive
                            ? "bg-[#E11D48]/30 border-rose-300 text-white shadow-[0_0_16px_rgba(225,29,72,0.55)]"
                            : isDone
                            ? "bg-rose-500/15 border-rose-300/40 text-rose-200"
                            : "bg-white/5 border-rose-300/20 text-rose-200/70"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className={`text-xs font-semibold ${isActive ? "text-white" : "text-rose-100"}`}>
                          {step.title}
                        </div>
                        <div className="text-[11px] text-rose-200/70 leading-snug">
                          {step.desc}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 pt-3 border-t border-rose-300/15">
                <div className="flex items-center justify-between text-[11px] text-rose-200/80 mb-1.5">
                  <span>Progress</span>
                  <span className="font-mono font-semibold text-white">
                    {(activeStep + 1) * 20}%
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#E11D48] via-rose-400 to-amber-300 transition-all duration-500"
                    style={{ width: `${(activeStep + 1) * 20}%` }}
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. EXECUTIVE KPI DASHBOARD (2 ROWS x 4 COLUMNS) */}
      <section id="kpi" className="py-24 px-4 sm:px-8 max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mb-12"
        >
          <span className="text-xs font-mono tracking-widest uppercase text-rose-300">
            Executive Telemetry
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-white mt-2">
            Performance & Impact Dashboard
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {executiveKpis.map((kpi, idx) => (
            <motion.div
              key={kpi.label}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={fadeUp}
              className="gradient-border-card rounded-2xl p-6 light-sweep hover:-translate-y-1.5 transition-transform duration-300"
            >
              <div className="text-xs font-mono uppercase tracking-wider text-rose-200/70">
                {kpi.label}
              </div>
              <div
                className={`text-4xl font-extrabold mt-2 text-transparent bg-clip-text bg-gradient-to-r ${kpi.color}`}
              >
                {kpi.value}
              </div>
              <div className="text-xs text-rose-100/90 mt-2">{kpi.sub}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. ABOUT ME — DIGITAL BIO TERMINAL */}
      <section id="about" className="py-24 px-4 sm:px-8 max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mb-10"
        >
          <span className="text-xs font-mono tracking-widest uppercase text-rose-300">
            Digital Bio Terminal
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-white mt-2">
            {about.title}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-300 to-amber-300">
              {about.highlight}
            </span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 glass-panel rounded-2xl p-6 border border-[#00E5FF]/25">
            <div className="flex items-center gap-2 pb-4 mb-4 border-b border-rose-300/20">
              <Terminal className="w-4 h-4 text-rose-300" />
              <span className="text-xs font-mono text-rose-300 truncate">{typedText}</span>
            </div>
            <div className="space-y-4 text-sm sm:text-base text-rose-100/90 leading-relaxed">
              {about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 grid gap-4">
            {about.domains.map((domain, idx) => (
              <motion.div
                key={domain.name}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                className="glass-panel p-5 rounded-2xl light-sweep flex items-start gap-4"
              >
                <div className="p-3 rounded-xl bg-[#00E5FF]/15 border border-[#00E5FF]/30 text-rose-300">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{domain.name}</h3>
                  <p className="text-sm text-rose-200/70 mt-1">{domain.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SKILLS GALAXY */}
      <section id="skills" className="py-24 px-4 sm:px-8 max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mb-12"
        >
          <span className="text-xs font-mono tracking-widest uppercase text-rose-300">
            Skills Galaxy
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-white mt-2">
            Interactive Engineering Orbit
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={fadeUp}
              className="glass-panel p-6 rounded-2xl flex flex-col gap-4"
            >
              <div>
                <h3 className="text-lg font-semibold text-white">{cat.label}</h3>
                <p className="text-xs text-rose-200/70 mt-1">{cat.tagline}</p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {cat.skills.map((skill) => {
                  const isHovered = hoveredSkill === skill.name;
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onMouseEnter={() => setHoveredSkill(skill.name)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      title={skill.description}
                      className={`px-3.5 py-2 rounded-full text-xs font-medium transition-all duration-300 border ${
                        isHovered
                          ? "scale-110 bg-gradient-to-r from-[#00E5FF]/30 to-[#7C3AED]/30 border-[#00E5FF] text-white shadow-[0_0_20px_rgba(0,229,255,0.5)]"
                          : "bg-white/5 border-rose-300/20 text-rose-100/90 hover:border-[#00E5FF]/50"
                      }`}
                    >
                      {skill.name}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. CAREER COMMAND CENTER */}
      <section id="journey" className="py-24 px-4 sm:px-8 max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mb-12"
        >
          <span className="text-xs font-mono tracking-widest uppercase text-rose-300">
            Career Command Center
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-white mt-2">
            Leadership & Delivery Timeline
          </h2>
        </motion.div>

        <div className="space-y-6 relative before:absolute before:left-4 sm:before:left-8 before:top-0 before:bottom-0 before:w-px before:bg-gradient-to-b before:from-[#00E5FF] before:via-[#7C3AED] before:to-transparent">
          {experience.map((exp, idx) => (
            <motion.div
              key={`${exp.company}-${idx}`}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={fadeUp}
              className="pl-12 sm:pl-20 relative"
            >
              <span className="absolute left-2.5 sm:left-6.5 top-6 w-3 h-3 rounded-full bg-[#00E5FF] shadow-[0_0_14px_#00E5FF]" />
              <div className="glass-panel p-6 rounded-2xl light-sweep">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                    <p className="text-sm text-rose-300 font-medium flex items-center gap-2 mt-0.5">
                      <Briefcase className="w-4 h-4" />
                      {exp.company} · {exp.duration}
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#7C3AED]/20 border border-[#7C3AED]/40 text-purple-200">
                    {exp.period}
                  </span>
                </div>
                <p className="text-sm text-rose-100/90 mb-3">{exp.summary}</p>
                <ul className="space-y-1.5">
                  {exp.responsibilities.slice(0, 4).map((h, i) => (
                    <li key={i} className="text-xs sm:text-sm text-rose-200/70 flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. 3D PROJECT GALLERY (CLICKABLE MODAL) */}
      <section id="projects" className="py-24 px-4 sm:px-8 max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mb-12"
        >
          <span className="text-xs font-mono tracking-widest uppercase text-rose-300">
            3D Project Gallery
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-white mt-2">
            Enterprise Programs Delivered
          </h2>
          <p className="text-sm text-rose-200/70 mt-2">
            Click any project card to inspect full architecture & QA impact.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {projects.map((proj, idx) => (
            <motion.button
              key={proj.id}
              type="button"
              onClick={() => setSelectedProject(proj)}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={fadeUp}
              className="text-left glass-panel p-6 rounded-2xl light-sweep hover:-translate-y-1.5 transition-all flex flex-col justify-between gap-4 cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-rose-300 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" />
                    {proj.sector}
                  </span>
                  <span className="text-xs text-rose-200/70 flex items-center gap-1">
                    {proj.type} <ExternalLink className="w-3 h-3" />
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white">{proj.name}</h3>
                <p className="text-sm text-rose-100/90 mt-2">{proj.description}</p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-rose-300/20">
                {proj.technologies.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-full bg-[#7C3AED]/15 border border-[#7C3AED]/30 text-purple-200 text-[11px]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* 7. WHY HIRE ME + CERTIFICATE VAULT */}
      <section id="why-hire" className="py-24 px-4 sm:px-8 max-w-7xl mx-auto space-y-20">
        <div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="mb-12"
          >
            <span className="text-xs font-mono tracking-widest uppercase text-[#EC4899]">
              Recruiter Impact
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-white mt-2">
              WHY HIRE ME
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyHireItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  custom={idx}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={fadeUp}
                  className="glass-panel p-6 rounded-2xl light-sweep"
                >
                  <Icon className={`w-7 h-7 ${item.accent} mb-4`} />
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="text-sm text-rose-200/70 mt-2 leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Certificate & Education Vault */}
        <div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="mb-10"
          >
            <span className="text-xs font-mono tracking-widest uppercase text-[#FBBF24]">
              Certificate & Education Vault
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
              Academic & Professional Credentials
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {education.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                className="gradient-border-card p-6 rounded-2xl light-sweep flex items-start gap-4"
              >
                <div className="p-3 rounded-xl bg-[#FBBF24]/15 border border-[#FBBF24]/30 text-[#FBBF24]">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{edu.degree}</h3>
                  <p className="text-sm text-rose-300 mt-0.5">{edu.field}</p>
                  {(edu.institution || edu.period) && (
                    <p className="text-xs text-rose-200/70 mt-1">
                      {[edu.institution, edu.period].filter(Boolean).join(" · ")}
                    </p>
                  )}
                  <p className="text-xs text-rose-200/70 mt-2">{edu.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. MISSION CONTROL PANEL (CONTACT) */}
      <section id="contact" className="py-24 px-4 sm:px-8 max-w-5xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="gradient-border-card p-8 sm:p-12 rounded-3xl light-sweep text-center"
        >
          <span className="text-xs font-mono tracking-widest uppercase text-rose-300">
            Mission Control Panel
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-white mt-3">
            Ready for Release Sign-Off
          </h2>
          <p className="text-sm sm:text-base text-rose-100/90 max-w-xl mx-auto mt-4">
            Connect directly for QA Tech Lead opportunities, enterprise quality strategy, and
            release leadership.
          </p>

          <div className="grid sm:grid-cols-3 gap-4 mt-8 text-left">
            <a
              href={profile.emailHref}
              className="glass-panel p-4 rounded-2xl flex items-center gap-3"
            >
              <Mail className="w-5 h-5 text-rose-300 shrink-0" />
              <div className="overflow-hidden">
                <div className="text-[11px] text-rose-200/70 uppercase">Email</div>
                <div className="text-xs sm:text-sm text-white truncate">{profile.email}</div>
              </div>
            </a>

            <a
              href={profile.phoneHref}
              className="glass-panel p-4 rounded-2xl flex items-center gap-3"
            >
              <Phone className="w-5 h-5 text-[#10B981] shrink-0" />
              <div>
                <div className="text-[11px] text-rose-200/70 uppercase">Phone</div>
                <div className="text-xs sm:text-sm text-white">{profile.phone}</div>
              </div>
            </a>

            <div className="glass-panel p-4 rounded-2xl flex items-center gap-3">
              <MapPin className="w-5 h-5 text-[#EC4899] shrink-0" />
              <div>
                <div className="text-[11px] text-rose-200/70 uppercase">Location</div>
                <div className="text-xs sm:text-sm text-white">{profile.location}</div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full bg-gradient-to-r from-[#E11D48] to-[#800020] text-white font-bold text-sm shadow-[0_0_28px_rgba(0,229,255,0.45)] hover:shadow-[0_0_40px_rgba(124,58,237,0.75)] transition-all inline-flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Download Full Resume (PDF)</span>
            </a>
          </div>
        </motion.div>
      </section>

      {/* PROJECT DETAIL MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="gradient-border-card max-w-2xl w-full rounded-3xl p-6 sm:p-8 relative"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 p-2 rounded-full glass-panel text-rose-100/90 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>

              <span className="text-xs font-mono uppercase tracking-wider text-rose-300">
                {selectedProject.sector} · {selectedProject.type}
              </span>
              <h3 className="text-2xl font-bold text-white mt-2">{selectedProject.name}</h3>
              <p className="text-sm text-rose-100/90 mt-3 leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="mt-5">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-rose-200/70 mb-2">
                  Key Responsibilities
                </h4>
                <ul className="space-y-1.5">
                  {selectedProject.responsibilities.map((r, i) => (
                    <li key={i} className="text-xs sm:text-sm text-rose-100/90 flex items-start gap-2">
                      <Zap className="w-3.5 h-3.5 text-rose-300 shrink-0 mt-1" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 p-4 rounded-xl bg-emerald-500/10 border border-emerald-400/25">
                <div className="text-xs font-semibold text-emerald-300 uppercase">Outcome</div>
                <div className="text-sm text-slate-200 mt-1">{selectedProject.outcome}</div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
