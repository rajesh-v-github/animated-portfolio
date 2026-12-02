"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Loader2, Send } from "lucide-react";
import { useState, type ChangeEvent, type FormEvent } from "react";

import { easeOutExpo } from "@/components/motion/variants";
import { contact, profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = { name: "", email: "", subject: "", message: "" };

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (values.message.trim().length < 10) {
    errors.message = "Please enter a message of at least 10 characters.";
  }

  return errors;
}

const fieldClassName =
  "w-full rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3 text-sm text-foreground placeholder:text-slate-400 transition-colors focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/30";

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name as keyof FormValues]) {
      setErrors((current) => ({ ...current, [name]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setStatus("sending");

    const subject = values.subject.trim() || `${contact.subjectPlaceholder} — ${values.name.trim()}`;
    const body = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      "",
      values.message.trim(),
    ].join("\n");

    // No backend is required: hand the message to the visitor's email client.
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    window.setTimeout(() => setStatus("sent"), 500);
  };

  const handleReset = () => {
    setValues(initialValues);
    setErrors({});
    setStatus("idle");
  };

  return (
    <div className="rounded-3xl border border-slate-800/80 bg-slate-900/50 p-6 shadow-card sm:p-8">
      <AnimatePresence mode="wait">
        {status === "sent" ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: easeOutExpo }}
            className="py-10 text-center"
            role="status"
            aria-live="polite"
          >
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-success/30 bg-success/10 text-success">
              <Send className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="mt-5 font-display text-xl font-semibold text-foreground">
              Your message is ready
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-400">
              Your email client should now be open with the message pre-filled. If it did not
              open, email me directly at{" "}
              <a href={profile.emailHref} className="text-primary underline-offset-4 hover:underline">
                {profile.email}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="focus-ring mt-6 inline-flex items-center rounded-xl border border-slate-700/80 bg-slate-900 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/50"
            >
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-slate-300">
                  Name <span className="text-primary">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  className={cn(fieldClassName, errors.name && "border-red-500/60")}
                />
                {errors.name ? (
                  <p id="contact-name-error" className="mt-1.5 text-xs text-red-400">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-slate-300">
                  Email <span className="text-primary">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  className={cn(fieldClassName, errors.email && "border-red-500/60")}
                />
                {errors.email ? (
                  <p id="contact-email-error" className="mt-1.5 text-xs text-red-400">
                    {errors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="mb-2 block text-sm font-medium text-slate-300">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={values.subject}
                onChange={handleChange}
                placeholder={contact.subjectPlaceholder}
                className={fieldClassName}
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-slate-300">
                Message <span className="text-primary">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={values.message}
                onChange={handleChange}
                placeholder="Tell me about the role, team or project…"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
                className={cn(fieldClassName, "resize-y", errors.message && "border-red-500/60")}
              />
              {errors.message ? (
                <p id="contact-message-error" className="mt-1.5 text-xs text-red-400">
                  {errors.message}
                </p>
              ) : null}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={status === "sending"}
                className="focus-ring inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-primary to-accent px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:brightness-110 disabled:opacity-70"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Opening email…
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Send Message
                  </>
                )}
              </button>
              <p className="text-xs leading-relaxed text-slate-400">{contact.formNote}</p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
