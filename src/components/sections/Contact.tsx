"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, Check, CheckCircle2, Copy, Download, LoaderCircle, MapPin, Send } from "lucide-react";
import { profile } from "@/content";
import { Reveal } from "@/components/ui/Reveal";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { cn } from "@/lib/utils";

type Fields = { name: string; email: string; subject: string; message: string; company: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status = "idle" | "sending" | "sent" | "not_configured" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (!EMAIL_RE.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (f.subject.trim().length < 3) e.subject = "Please add a short subject.";
  if (f.message.trim().length < 20) e.message = "Please write at least 20 characters.";
  if (f.message.length > 5000) e.message = "Message is too long (max 5000 characters).";
  return e;
}

export function Contact() {
  const [fields, setFields] = useState<Fields>({ name: "", email: "", subject: "", message: "", company: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(fields.subject || "Portfolio enquiry")}&body=${encodeURIComponent(
    `${fields.message}\n\n— ${fields.name}${fields.email ? ` (${fields.email})` : ""}`,
  )}`;

  const update = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...fields, [k]: e.target.value };
    setFields(next);
    if (touched[k]) setErrors(validate(next));
  };
  const blur = (k: keyof Fields) => () => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validate(fields));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(fields);
    setErrors(errs);
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(errs).length) {
      document.getElementById(`cf-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      if (res.ok) {
        setStatus("sent");
        setFields({ name: "", email: "", subject: "", message: "", company: "" });
        setTouched({});
      } else if (res.status === 503) {
        setStatus("not_configured");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard not available */
    }
  };

  const socials = profile.socials.filter((s) => s.url);
  const inputCls = (k: keyof Fields) =>
    cn(
      "w-full rounded-xl border bg-bg/60 px-4 py-3 text-sm text-fg placeholder:text-subtle transition focus:outline-none focus:ring-2",
      errors[k] && touched[k] ? "border-rose-500/70 focus:ring-rose-500/30" : "border-line focus:border-primary/60 focus:ring-primary/25",
    );

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,black,transparent)]" />
        <div className="absolute left-1/2 top-1/3 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-primary/15 blur-[130px]" />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
        <Reveal>
          <p className="mb-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-secondary">
            <span className="h-px w-6 bg-secondary/60" aria-hidden /> Contact
          </p>
          <h2 id="contact-title" className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            Let&apos;s build something <span className="text-gradient">secure, scalable & reliable.</span>
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Interested in cloud engineering, DevOps automation, infrastructure architecture, or cybersecurity? Let&apos;s connect and explore
            opportunities to build better technology solutions.
          </p>

          <div className="mt-10 space-y-3">
            <div className="card flex items-center gap-4 rounded-2xl p-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <BrandIcon kind="email" size={19} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-subtle">Email</p>
                <a href={`mailto:${profile.email}`} className="block truncate font-medium hover:text-primary">{profile.email}</a>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                aria-label={copied ? "Email copied" : "Copy email address"}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-muted transition hover:text-fg"
              >
                {copied ? <Check size={15} className="text-emerald-500" /> : <Copy size={15} />}
              </button>
            </div>
            {profile.phone && (
              <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="card flex items-center gap-4 rounded-2xl p-4 hover:border-line-strong">
                <span className="text-sm text-muted">Phone</span>
                <span className="font-medium">{profile.phone}</span>
              </a>
            )}
            <div className="grid gap-3 sm:grid-cols-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card group flex items-center gap-3 rounded-2xl p-4 transition hover:border-line-strong"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                    <BrandIcon kind={s.kind} size={17} />
                  </span>
                  <span className="text-sm font-medium">{s.label}</span>
                  <span aria-hidden className="ml-auto text-subtle transition group-hover:translate-x-0.5 group-hover:text-fg">→</span>
                </a>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <a
                href={profile.cvFile}
                download
                className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition hover:opacity-90"
              >
                <Download size={15} /> Download CV
              </a>
              <span className="inline-flex items-center gap-1.5 text-sm text-muted">
                <MapPin size={15} className="text-secondary" aria-hidden /> {profile.location}
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} noValidate className="glass relative rounded-3xl p-6 shadow-[var(--shadow)] sm:p-8" aria-describedby="cf-status">
            <h3 className="text-lg font-semibold">Send a message</h3>
            <p className="mt-1 text-sm text-muted">All fields are required.</p>

            {/* honeypot (hidden from people, catches bots) */}
            <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>
                Company <input tabIndex={-1} autoComplete="off" value={fields.company} onChange={update("company")} />
              </label>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {(["name", "email"] as const).map((k) => (
                <div key={k}>
                  <label htmlFor={`cf-${k}`} className="mb-1.5 block text-xs font-medium text-muted">
                    {k === "name" ? "Name" : "Email"}
                  </label>
                  <input
                    id={`cf-${k}`}
                    name={k}
                    type={k === "email" ? "email" : "text"}
                    autoComplete={k === "email" ? "email" : "name"}
                    value={fields[k]}
                    onChange={update(k)}
                    onBlur={blur(k)}
                    aria-invalid={!!(errors[k] && touched[k])}
                    aria-describedby={errors[k] && touched[k] ? `cf-${k}-err` : undefined}
                    placeholder={k === "name" ? "Your name" : "you@company.com"}
                    className={inputCls(k)}
                  />
                  {errors[k] && touched[k] && <p id={`cf-${k}-err`} className="mt-1.5 text-xs text-rose-500">{errors[k]}</p>}
                </div>
              ))}
            </div>
            <div className="mt-4">
              <label htmlFor="cf-subject" className="mb-1.5 block text-xs font-medium text-muted">Subject</label>
              <input
                id="cf-subject"
                name="subject"
                value={fields.subject}
                onChange={update("subject")}
                onBlur={blur("subject")}
                aria-invalid={!!(errors.subject && touched.subject)}
                aria-describedby={errors.subject && touched.subject ? "cf-subject-err" : undefined}
                placeholder="What would you like to discuss?"
                className={inputCls("subject")}
              />
              {errors.subject && touched.subject && <p id="cf-subject-err" className="mt-1.5 text-xs text-rose-500">{errors.subject}</p>}
            </div>
            <div className="mt-4">
              <label htmlFor="cf-message" className="mb-1.5 block text-xs font-medium text-muted">Message</label>
              <textarea
                id="cf-message"
                name="message"
                rows={6}
                value={fields.message}
                onChange={update("message")}
                onBlur={blur("message")}
                aria-invalid={!!(errors.message && touched.message)}
                aria-describedby={errors.message && touched.message ? "cf-message-err" : undefined}
                placeholder="Tell me about your project, role or idea…"
                className={cn(inputCls("message"), "resize-y")}
              />
              <div className="mt-1.5 flex justify-between text-xs">
                <span className="text-rose-500" id="cf-message-err">{errors.message && touched.message ? errors.message : ""}</span>
                <span className="text-subtle">{fields.message.length}/5000</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-6 py-3.5 text-sm font-medium text-white shadow-[var(--glow)] transition hover:brightness-110 disabled:cursor-wait disabled:opacity-70"
            >
              {status === "sending" ? <LoaderCircle size={16} className="animate-spin" /> : <Send size={16} />}
              {status === "sending" ? "Sending…" : "Send message"}
            </button>

            <div id="cf-status" aria-live="polite" className="mt-4">
              <AnimatePresence mode="wait">
                {status === "sent" && (
                  <motion.p key="ok" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-start gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-400 light:text-emerald-700">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0" /> Thanks — your message was delivered. I&apos;ll get back to you soon.
                  </motion.p>
                )}
                {(status === "not_configured" || status === "error") && (
                  <motion.div key="fallback" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-sm">
                    <p className="flex items-start gap-2 text-fg">
                      <AlertCircle size={17} className="mt-0.5 shrink-0 text-amber-500" />
                      {status === "not_configured"
                        ? "The online form isn't connected yet, so your message was not sent."
                        : "Something went wrong and your message was not sent."}
                    </p>
                    <a href={mailto} className="ml-6 mt-2 inline-flex items-center gap-1.5 font-medium text-primary hover:underline">
                      Send it with your email app instead →
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
