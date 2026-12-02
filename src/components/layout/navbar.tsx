"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { navLinks, profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const sectionIds = navLinks.map((link) => link.href.slice(1));

export function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);

    let current = "";
    for (const id of sectionIds) {
      const element = document.getElementById(id);
      if (!element) continue;
      if (element.getBoundingClientRect().top <= 160) current = id;
    }
    setActiveId(current);
  });

  // Close the mobile menu when the viewport grows to desktop width.
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return (
    <header
      className={cn(
        "no-print fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || menuOpen
          ? "border-b border-slate-800/80 bg-background/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4 sm:h-20">
        <Link
          href="/"
          className="focus-ring group flex items-center gap-3 rounded-lg"
          aria-label={`${profile.name} — home`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent font-display text-sm font-bold text-primary-foreground shadow-glow transition-transform duration-300 group-hover:scale-105">
            {profile.initials}
          </span>
          <span className="hidden flex-col sm:flex">
            <span className="font-display text-sm font-semibold tracking-tight text-foreground">
              {profile.name}
            </span>
            <span className="text-xs text-slate-400">Quality Assurance</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex lg:items-center lg:gap-1">
          {navLinks.map((link) => {
            const id = link.href.slice(1);
            const isActive = activeId === id;
            return (
              <Link
                key={link.href}
                href={`/${link.href}`}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "focus-ring relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                  isActive ? "text-foreground" : "text-slate-400 hover:text-foreground",
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-lg bg-slate-800/70"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
                <span className="relative">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={profile.resumeUrl}
            download
            className="focus-ring hidden items-center gap-2 rounded-xl border border-slate-700/70 bg-slate-900/60 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:bg-slate-900 sm:inline-flex"
          >
            <Download className="h-4 w-4 text-primary" aria-hidden="true" />
            Resume
          </a>
          <Link
            href="/#contact"
            className="focus-ring hidden items-center rounded-xl bg-gradient-to-r from-primary to-accent px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:brightness-110 md:inline-flex"
          >
            Contact Me
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/60 text-slate-300 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-slate-800/80 bg-background/95 backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Mobile" className="container-page flex flex-col gap-1 py-4">
              {navLinks.map((link) => {
                const id = link.href.slice(1);
                const isActive = activeId === id;
                return (
                  <Link
                    key={link.href}
                    href={`/${link.href}`}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "focus-ring rounded-xl px-4 py-3 text-base font-medium transition-colors",
                      isActive
                        ? "bg-slate-800/70 text-foreground"
                        : "text-slate-300 hover:bg-slate-900 hover:text-foreground",
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <a
                href={profile.resumeUrl}
                download
                onClick={() => setMenuOpen(false)}
                className="focus-ring mt-2 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/70 bg-slate-900/60 px-4 py-3 text-base font-medium text-foreground"
              >
                <Download className="h-4 w-4 text-primary" aria-hidden="true" />
                Download Resume
              </a>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
