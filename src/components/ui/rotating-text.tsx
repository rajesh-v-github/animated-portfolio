"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

import { easeOutExpo } from "@/components/motion/variants";
import { cn } from "@/lib/utils";

interface RotatingTextProps {
  phrases: string[];
  className?: string;
  /** Time each phrase stays on screen, in milliseconds. */
  interval?: number;
}

/** Vertically rolling text that cycles through a list of phrases. */
export function RotatingText({ phrases, className, interval = 2600 }: RotatingTextProps) {
  const [index, setIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || phrases.length < 2) return;

    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % phrases.length);
    }, interval);

    return () => window.clearInterval(id);
  }, [phrases.length, interval, prefersReducedMotion]);

  return (
    <span className={cn("relative inline-flex overflow-hidden align-bottom", className)}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={phrases[index]}
          initial={{ y: "110%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-110%", opacity: 0 }}
          transition={{ duration: 0.5, ease: easeOutExpo }}
          className="inline-block whitespace-nowrap"
        >
          {phrases[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
