"use client";

import { motion } from "framer-motion";

import { easeOutExpo, fadeUp, staggerContainer, viewportOnce } from "@/components/motion/variants";
import { Icon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { dashboard } from "@/data/portfolio";

interface RadialGaugeProps {
  id: string;
  score: number;
  label: string;
}

function RadialGauge({ id, score, label }: RadialGaugeProps) {
  return (
    <div className="relative h-24 w-24 shrink-0">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
        <defs>
          <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
        </defs>
        <circle
          cx="60"
          cy="60"
          r="50"
          fill="none"
          stroke="rgba(148, 163, 184, 0.16)"
          strokeWidth="10"
        />
        <motion.circle
          cx="60"
          cy="60"
          r="50"
          fill="none"
          stroke={`url(#${id})`}
          strokeWidth="10"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: score }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.6, ease: easeOutExpo }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-sm font-semibold text-foreground">{label}</span>
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
          Level
        </span>
      </div>
    </div>
  );
}

export function Dashboard() {
  return (
    <section id="dashboard" className="section-spacing">
      <div className="container-page">
        <SectionHeading
          eyebrow={dashboard.eyebrow}
          title={dashboard.title}
          highlight={dashboard.highlight}
          description={dashboard.description}
        />

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {dashboard.kpis.map((kpi) => (
            <motion.div
              key={kpi.title}
              variants={fadeUp}
              className="group rounded-2xl border border-slate-800/80 bg-slate-900/50 p-5 transition-colors duration-300 hover:border-primary/40 sm:p-6"
            >
              <div className="flex items-center gap-5">
                <RadialGauge
                  id={`gauge-${kpi.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                  score={kpi.score}
                  label={kpi.level}
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-primary">
                      <Icon name={kpi.icon} className="h-4 w-4" />
                    </span>
                    <span className="rounded-full border border-slate-800 bg-slate-900/80 px-2.5 py-0.5 font-mono text-[11px] text-slate-400">
                      {kpi.years}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-base font-semibold text-foreground sm:text-lg">
                    {kpi.title}
                  </h3>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">{kpi.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-8 rounded-2xl border border-slate-800/80 bg-slate-900/40 p-5 sm:p-6"
        >
          <div className="flex items-center gap-2">
            <Icon name="Gauge" className="h-4 w-4 text-primary" />
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
              Release quality gates
            </h3>
          </div>
          <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {dashboard.gates.map((gate, index) => (
              <li key={gate} className="flex items-center gap-3 text-sm text-slate-300">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-success/15 font-mono text-[11px] text-success">
                  {index + 1}
                </span>
                {gate}
              </li>
            ))}
          </ol>
        </motion.div>

        <p className="mt-4 text-xs leading-relaxed text-slate-500">{dashboard.footnote}</p>
      </div>
    </section>
  );
}
