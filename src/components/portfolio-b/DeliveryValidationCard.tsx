"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  Code2,
  Layers,
  Rocket,
  Search,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

import { portfolioB } from "@/data/portfolio-b";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  Search,
  Layers,
  Code2,
  Rocket,
  Activity,
};

export default function DeliveryValidationCard() {
  const prefersReducedMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);
  const steps = portfolioB.deliveryWorkflow;
  const progress = ((activeStep + 1) / steps.length) * 100;
  const complete = activeStep === steps.length - 1;

  useEffect(() => {
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveStep((current) => (current + 1) % steps.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, steps.length]);

  return (
    <motion.aside
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.22 }}
      className="b-glass b-gloss b-gloss-violet relative flex h-full min-h-[420px] w-full flex-col rounded-[2rem] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.32)] sm:p-6"
      aria-label="Release validation workflow"
    >
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
        transition={{
          duration: 3.6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="b-ready-badge absolute -right-3 -top-3 z-20 inline-flex whitespace-nowrap items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold text-cyan-100 shadow-xl backdrop-blur-xl"
      >
        <ShieldCheck className="h-3.5 w-3.5 text-cyan-300" />
        Production-ready mindset
      </motion.div>

      <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-block rounded-md border border-cyan-300/20 bg-cyan-300/10 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-200">
            Release Validation
          </span>
          <h3 className="mt-2 text-lg font-semibold text-white">Engineering workflow</h3>
        </div>
        <span
          className={cn(
            "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold",
            complete ? "b-status-complete" : "b-status-gloss",
          )}
        >
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              complete ? "bg-emerald-400" : "animate-pulse bg-cyan-300",
            )}
          />
          {complete ? "Release ready" : "In validation"}
        </span>
      </div>

      <div className="relative mt-5 flex-1">
        <div
          aria-hidden="true"
          className="absolute bottom-7 left-[14px] top-7 w-px bg-emerald-200/15"
        />
        <motion.div
          aria-hidden="true"
          className="absolute left-[14px] top-7 w-px origin-top bg-gradient-to-b from-emerald-200 via-emerald-300 to-emerald-500 shadow-[0_0_14px_rgba(134,239,172,0.72)]"
          initial={false}
          animate={{ height: activeStep * 56 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.6,
            ease: "easeInOut",
          }}
        />

        <div className="space-y-0">
          {steps.map((step, index) => {
            const Icon = iconMap[step.icon] ?? Code2;
            const active = index === activeStep;
            const done = index < activeStep;

            return (
              <button
                key={step.title}
                type="button"
                onClick={() => setActiveStep(index)}
                className={cn(
                  "b-gloss b-gloss-violet group relative grid h-14 w-full grid-cols-[16px_36px_minmax(0,1fr)] items-center gap-3 rounded-xl px-1.5 text-left transition-all duration-300",
                  active ? "bg-white/[0.045]" : "opacity-60 hover:opacity-90",
                )}
                aria-label={`Show ${step.title} stage`}
                aria-current={active ? "step" : undefined}
              >
                <span className="relative z-10 flex h-4 w-4 items-center justify-center justify-self-center">
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full transition-all duration-300",
                      active
                        ? "bg-emerald-300 shadow-[0_0_12px_#86efac]"
                        : done
                          ? "bg-emerald-300/70 shadow-[0_0_7px_rgba(134,239,172,0.55)]"
                          : "bg-slate-600 ring-1 ring-slate-400/20",
                    )}
                  />
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="absolute h-3.5 w-3.5 animate-ping rounded-full border border-emerald-300/35"
                    />
                  ) : null}
                </span>

                <span
                  className={cn(
                    "relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                    active
                      ? "border-emerald-300/60 bg-emerald-300/15 text-emerald-100 shadow-[0_0_18px_rgba(52,211,153,0.28)]"
                      : done
                        ? "border-sky-400/30 bg-sky-400/10 text-sky-200"
                        : "border-white/10 bg-[#0D0824] text-slate-400",
                  )}
                >
                  <Icon className="h-4 w-4" />
                </span>

                <span className="min-w-0">
                  <span
                    className={cn(
                      "block text-xs font-semibold transition-colors",
                      active ? "text-white" : done ? "text-slate-200" : "text-slate-300",
                    )}
                  >
                    {step.title}
                  </span>
                  <span className="mt-0.5 block text-[11px] leading-snug text-slate-400">
                    {step.description}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 border-t border-white/10 pt-4">
        <div className="mb-2 flex items-center justify-between text-[11px] text-slate-400">
          <span>Delivery progress</span>
          <span className="font-mono font-semibold text-white">{Math.round(progress)}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          />
        </div>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {["JavaScript", "React.js", "Next.js", "Node.js", "Java"].map((item) => (
            <span
              key={item}
              className="rounded-md border border-white/5 bg-white/[0.035] px-2 py-1 text-[10px] text-slate-400"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </motion.aside>
  );
}
