"use client";

import { motion } from "framer-motion";

import { fadeUp, staggerContainer, viewportOnce } from "@/components/motion/variants";
import { ContactForm } from "@/components/sections/contact-form";
import { CopyButton } from "@/components/ui/copy-button";
import { Icon, LinkedInIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { contact, profile } from "@/data/portfolio";

export function Contact() {
  return (
    <section id="contact" className="section-spacing">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={contact.eyebrow}
              title={contact.title}
              highlight={contact.highlight}
              description={contact.description}
            />

            <motion.div
              variants={staggerContainer(0.08, 0.1)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="mt-8 space-y-3"
            >
              <motion.div
                variants={fadeUp}
                className="group relative flex items-center gap-4 rounded-2xl border border-slate-800/80 bg-slate-900/50 p-4 transition-colors hover:border-primary/40"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon name="Mail" className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-slate-400">Email</p>
                  <a
                    href={profile.emailHref}
                    className="focus-ring block truncate rounded text-sm font-medium text-foreground after:absolute after:inset-0"
                  >
                    {profile.email}
                  </a>
                </div>
                <CopyButton value={profile.email} label="Copy email address" />
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="group relative flex items-center gap-4 rounded-2xl border border-slate-800/80 bg-slate-900/50 p-4 transition-colors hover:border-primary/40"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon name="Phone" className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-slate-400">Phone</p>
                  <a
                    href={profile.phoneHref}
                    className="focus-ring block truncate rounded text-sm font-medium text-foreground after:absolute after:inset-0"
                  >
                    {profile.phone}
                  </a>
                </div>
                <CopyButton value={profile.phone} label="Copy phone number" />
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="flex items-center gap-4 rounded-2xl border border-slate-800/80 bg-slate-900/50 p-4"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon name="MapPin" className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-slate-400">Location</p>
                  <p className="truncate text-sm font-medium text-foreground">{profile.location}</p>
                </div>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="flex items-center gap-4 rounded-2xl border border-dashed border-slate-700/80 bg-slate-900/30 p-4"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <LinkedInIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-slate-400">LinkedIn</p>
                  {profile.linkedin ? (
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring block truncate rounded text-sm font-medium text-foreground transition-colors hover:text-primary"
                    >
                      View profile
                    </a>
                  ) : (
                    <p className="truncate text-sm font-medium text-slate-300">
                      Profile link to be added
                    </p>
                  )}
                </div>
                {profile.linkedin ? null : (
                  <span className="shrink-0 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-amber-300">
                    Placeholder
                  </span>
                )}
              </motion.div>
            </motion.div>
          </div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-7"
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
