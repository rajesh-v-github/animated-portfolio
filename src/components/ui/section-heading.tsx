"use client";

import { motion } from "framer-motion";

import { fadeUp, staggerContainer, viewportOnce } from "@/components/motion/variants";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  /** Substring of `title` rendered with the brand gradient. */
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  const hasHighlight = Boolean(highlight);
  const isInline = hasHighlight && title.includes(highlight as string);
  const [before, after] = isInline ? title.split(highlight as string) : [title, ""];
  const separator = isInline || before.endsWith(" ") ? "" : " ";

  return (
    <motion.div
      variants={staggerContainer(0.1)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}
    >
      <motion.div
        variants={fadeUp}
        className={cn("flex items-center gap-3", align === "center" && "justify-center")}
      >
        <span
          className="h-px w-8 bg-gradient-to-r from-primary to-transparent"
          aria-hidden="true"
        />
        <span className="eyebrow">{eyebrow}</span>
      </motion.div>

      <motion.h2
        variants={fadeUp}
        className="mt-4 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
      >
        {hasHighlight ? (
          <>
            {before}
            {separator}
            <span className="gradient-text">{highlight}</span>
            {after}
          </>
        ) : (
          title
        )}
      </motion.h2>

      {description ? (
        <motion.p
          variants={fadeUp}
          className="mt-4 text-base leading-relaxed text-muted sm:text-lg"
        >
          {description}
        </motion.p>
      ) : null}
    </motion.div>
  );
}
