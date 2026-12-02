"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Bug,
  Check,
  ClipboardList,
  RefreshCw,
  Rocket,
  Search,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";

import { easeOutExpo } from "@/components/motion/variants";
import { cn } from "@/lib/utils";

interface Stage {
  title: string;
  note: string;
  icon: LucideIcon;
}

const stages: Stage[] = [
  {
    title: "Requirement Analysis",
    note: "Business rules mapped to test conditions",
    icon: Search,
  },
  {
    title: "Test Design & Data",
    note: "Scenarios, cases and test data prepared",
    icon: ClipboardList,
  },
  {
    title: "Execution & Defects",
    note: "Functional, integration and end-to-end runs",
    icon: Bug,
  },
  {
    title: "Regression & Content QA",
    note: "Generated documents and layouts verified",
    icon: RefreshCw,
  },
  {
    title: "Production Sign-off",
    note: "Staging and production verification complete",
    icon: Rocket,
  },
];

/**
 * Decorative illustration of a release validation workflow.
 * It is intentionally generic — it shows the process, not client data.
 */
export function ReleasePipelineCard() {
  const prefersReducedMotion = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setStep(stages.length);
      return;
    }

    const id = window.setInterval(() => {
      setStep((current) => (current >= stages.length ? 0 : current + 1));
    }, 1500);

    return () => window.clearInterval(id);
  }, [prefersReducedMotion]);

  const progress = Math.min(step / stages.length, 1);
  const complete = step >= stages.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.85, delay: 0.45, ease: easeOutExpo }}
      className="relative mx-auto w-full max-w-md"
    >
      {/* Floating badge */}
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-2 -top-5 z-20 hidden items-center gap-2 rounded-full border border-primary/30 bg-slate-900/95 px-3 py-1.5 text-xs font-medium text-slate-200 shadow-glow sm:inline-flex"
      >
        <ShieldCheck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
        Business rules verified
      </motion.div>

      <div className="relative overflow-hidden rounded-3xl border border-slate-800/90 bg-slate-900/70 p-5 shadow-card sm:p-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
        />

        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
              Release validation
            </p>
            <p className="mt-1 font-display text-base font-semibold text-foreground sm:text-lg">
              QA workflow
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-success/30 bg-success/10 px-3 py-1 text-xs font-medium text-success">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" aria-hidden="true" />
            {complete ? "Release ready" : "In validation"}
          </span>
        </div>

        <div className="relative mt-6 space-y-4">
          <div
            aria-hidden="true"
            className="absolute bottom-5 left-[17px] top-5 w-px bg-slate-800"
          />
          <motion.div
            aria-hidden="true"
            className="absolute bottom-5 left-[17px] top-5 w-px origin-top bg-gradient-to-b from-primary via-accent to-success"
            animate={{ scaleY: progress }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />

          {stages.map((stage, index) => {
            const done = index < step;
            const active = index === step;
            const StageIcon = stage.icon;

            return (
              <div key={stage.title} className="relative flex items-start gap-3.5">
                <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-700 bg-slate-900">
                  <AnimatePresence mode="wait" initial={false}>
                    {done ? (
                      <motion.span
                        key="done"
                        initial={{ scale: 0.4, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.4, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground"
                      >
                        <Check className="h-4 w-4" aria-hidden="true" />
                      </motion.span>
                    ) : (
                      <motion.span
                        key="pending"
                        initial={{ scale: 0.4, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.4, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className={cn(
                          "flex h-9 w-9 items-center justify-center rounded-full",
                          active ? "text-primary" : "text-slate-500",
                        )}
                      >
                        <StageIcon className="h-4 w-4" aria-hidden="true" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 animate-ping rounded-full border border-primary/50"
                    />
                  ) : null}
                </div>

                <div className="pt-0.5">
                  <p
                    className={cn(
                      "text-sm font-medium transition-colors",
                      done || active ? "text-foreground" : "text-slate-400",
                    )}
                  >
                    {stage.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{stage.note}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Progress</span>
            <span className="font-mono text-slate-300">{Math.round(progress * 100)}%</span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-primary via-accent to-success"
              animate={{ width: `${progress * 100}%` }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            />
          </div>
        </div>
      </div>

      {/* Signal pills */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        {["Regression passed", "Production signed off"].map((label, index) => (
          <motion.span
            key={label}
            animate={{ y: [0, -4, 0] }}
            transition={{
              duration: 4.5,
              delay: index * 1.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900/80 px-3 py-1 text-[11px] font-medium text-slate-300"
          >
            <Check className="h-3 w-3 text-success" aria-hidden="true" />
            {label}
          </motion.span>
        ))}
      </div>

      <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-slate-600">
        Illustrative QA workflow
      </p>
    </motion.div>
  );
}
