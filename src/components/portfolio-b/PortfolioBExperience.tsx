"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";

const PortfolioCanvas = dynamic(
  () => import("@/components/three/PortfolioCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="fixed inset-0 z-0 flex items-center justify-center bg-[#050816]">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-cyan-300/30 border-t-cyan-300" />
      </div>
    ),
  },
);

const readyItems = [
  "Independent content layer",
  "Distinct navy / cyan theme",
  "Dedicated 3D scene variant",
  "Same Vercel project",
];

export default function PortfolioBExperience({
  preview = false,
}: {
  preview?: boolean;
}) {
  return (
    <main className="site-b relative min-h-screen overflow-hidden bg-[#050816] text-slate-100">
      <PortfolioCanvas variant="b" />

      <div className="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(circle_at_50%_20%,rgba(34,211,238,0.12),transparent_38%),radial-gradient(circle_at_80%_80%,rgba(124,58,237,0.14),transparent_42%)]" />

      <div className="relative z-10 flex min-h-screen flex-col px-5 py-6 sm:px-8 sm:py-8">
        <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
          <div className="flex items-center gap-3 rounded-full border border-cyan-300/20 bg-slate-950/50 px-4 py-2 backdrop-blur-xl">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-300 shadow-[0_0_14px_#22D3EE]" />
            <span className="text-xs font-semibold tracking-[0.24em] text-cyan-100">
              PORTFOLIO / B
            </span>
          </div>

          <div className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-slate-300 backdrop-blur-xl sm:text-xs">
            {preview ? "Preview route" : "Content setup"}
          </div>
        </header>

        <section className="mx-auto flex w-full max-w-5xl flex-1 items-center py-16">
          <div className="grid w-full items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">
                <Sparkles className="h-3.5 w-3.5" />
                Second domain experience
              </div>

              <h1 className="text-5xl font-bold leading-[0.98] tracking-tight text-white sm:text-7xl">
                Portfolio
                <span className="block bg-gradient-to-r from-cyan-300 via-sky-400 to-violet-400 bg-clip-text text-transparent">
                  B
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                The multi-domain foundation is ready. The second resume, profile
                content, and final cinematic direction will be added to this
                independent experience.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100">
                  <Check className="h-4 w-4" />
                  Domain-aware routing
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-300/10 px-4 py-2 text-sm text-violet-100">
                  <ArrowUpRight className="h-4 w-4" />
                  Existing site preserved
                </span>
              </div>
            </motion.div>

            <motion.aside
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="rounded-[2rem] border border-white/10 bg-slate-950/60 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:p-8"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
                Foundation status
              </p>
              <div className="mt-6 space-y-4">
                {readyItems.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 border-b border-white/5 pb-4 text-sm text-slate-200 last:border-b-0 last:pb-0"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cyan-300/10 text-cyan-300">
                      <Check className="h-4 w-4" />
                    </span>
                    {item}
                  </div>
                ))}
              </div>

              <div className="mt-7 rounded-2xl border border-violet-300/15 bg-violet-300/5 p-4 text-sm leading-relaxed text-slate-300">
                Waiting for the second resume document and 3D cinematic specs.
              </div>
            </motion.aside>
          </div>
        </section>

        <footer className="mx-auto flex w-full max-w-6xl flex-col gap-2 border-t border-white/10 pt-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <span>Portfolio B · independent content and presentation</span>
          <span>Current production portfolio remains unchanged</span>
        </footer>
      </div>
    </main>
  );
}
