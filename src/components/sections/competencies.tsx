"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useState, type KeyboardEvent } from "react";

import { easeOutExpo, fadeUp, staggerContainer } from "@/components/motion/variants";
import { Icon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { skillCategories, type SkillCategoryId } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function Competencies() {
  const [activeId, setActiveId] = useState<SkillCategoryId>("testing");
  const activeCategory =
    skillCategories.find((category) => category.id === activeId) ?? skillCategories[0];

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = skillCategories.findIndex((category) => category.id === activeId);
    let nextIndex = currentIndex;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (currentIndex + 1) % skillCategories.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (currentIndex - 1 + skillCategories.length) % skillCategories.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = skillCategories.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const next = skillCategories[nextIndex];
    setActiveId(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  };

  return (
    <section id="skills" className="section-spacing">
      <div className="container-page">
        <SectionHeading
          eyebrow="Core Competencies"
          title="Skills built across the"
          highlight="full test lifecycle"
          description="Explore the testing disciplines, databases, tools, platforms and professional skills I bring to a quality team."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <LayoutGroup id="skill-tabs">
            <div
              role="tablist"
              aria-label="Skill categories"
              aria-orientation="vertical"
              onKeyDown={handleKeyDown}
              className="no-scrollbar flex gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:self-start lg:overflow-visible lg:pb-0 lg:sticky lg:top-28"
            >
              {skillCategories.map((category) => {
                const selected = category.id === activeId;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    id={`tab-${category.id}`}
                    aria-selected={selected}
                    aria-controls={`panel-${category.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveId(category.id)}
                    className={cn(
                      "focus-ring group relative flex shrink-0 items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition-colors lg:w-full",
                      selected
                        ? "border-primary/40 text-foreground"
                        : "border-slate-800/80 text-slate-400 hover:border-slate-700 hover:text-slate-200",
                    )}
                  >
                    {selected ? (
                      <motion.span
                        layoutId="skill-tab-active"
                        className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/15 via-accent/10 to-transparent"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    ) : null}
                    <span
                      className={cn(
                        "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors",
                        selected
                          ? "border-primary/40 bg-primary/15 text-primary"
                          : "border-slate-800 bg-slate-900/70 text-slate-400 group-hover:text-slate-200",
                      )}
                    >
                      <Icon name={category.icon} className="h-5 w-5" />
                    </span>
                    <span className="relative flex-1 font-display text-sm font-semibold sm:text-base">
                      {category.label}
                    </span>
                    <span className="relative hidden rounded-full border border-slate-800 bg-slate-900/80 px-2 py-0.5 font-mono text-[11px] text-slate-400 lg:inline-flex">
                      {category.skills.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                role="tabpanel"
                id={`panel-${activeCategory.id}`}
                aria-labelledby={`tab-${activeCategory.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: easeOutExpo }}
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm text-slate-400">{activeCategory.tagline}</p>
                  <span className="font-mono text-xs text-slate-500">
                    {activeCategory.skills.length} skills
                  </span>
                </div>

                <motion.div
                  variants={staggerContainer(0.035)}
                  initial="hidden"
                  animate="visible"
                  className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3"
                >
                  {activeCategory.skills.map((skill) => (
                    <motion.div key={skill.name} variants={fadeUp}>
                      <SpotlightCard className="h-full p-4 transition-transform duration-300 hover:-translate-y-0.5">
                        <div className="flex items-start gap-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 text-primary transition-colors duration-300 group-hover:border-primary/40 group-hover:bg-primary/10">
                            <Icon name={skill.icon} className="h-4 w-4" />
                          </span>
                          <div>
                            <h3 className="text-sm font-semibold text-foreground">{skill.name}</h3>
                            <p className="mt-1 text-xs leading-relaxed text-slate-400">
                              {skill.description}
                            </p>
                          </div>
                        </div>
                      </SpotlightCard>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
