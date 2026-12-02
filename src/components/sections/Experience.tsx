"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, MapPin } from "lucide-react";
import { experience } from "@/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function Experience() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section
      id="experience"
      eyebrow="Career journey"
      title={<>Professional <span className="text-gradient">experience</span></>}
      description="From enterprise support to cloud platforms, identity, security and automation. Expand a role to see the work behind it."
    >
      <ol className="relative ml-2 border-l border-line sm:ml-4">
        {experience.map((job, i) => {
          const isOpen = open === i;
          return (
            <li key={`${job.company}-${job.role}`} className="relative pb-10 pl-8 last:pb-0 sm:pl-12">
              {/* timeline node */}
              <span aria-hidden className="absolute -left-[9px] top-7 flex h-[17px] w-[17px] items-center justify-center rounded-full border border-line-strong bg-bg">
                <span className={cn("h-[7px] w-[7px] rounded-full", job.current ? "bg-emerald-400" : "bg-primary")} />
              </span>

              <Reveal delay={0.05 * i}>
                <article className={cn("card rounded-2xl transition-colors", isOpen && "border-line-strong")}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`job-${i}`}
                    className="flex w-full flex-col gap-4 p-6 text-left sm:flex-row sm:items-start sm:justify-between sm:p-7"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs text-secondary">{job.period}</span>
                        {job.current && (
                          <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-emerald-500">
                            Current
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2 text-xl font-semibold tracking-tight">{job.role}</h3>
                      <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
                        <span className="font-medium text-fg/90">{job.company}</span>
                        {job.location && (
                          <span className="inline-flex items-center gap-1">
                            <MapPin size={13} aria-hidden /> {job.location}
                          </span>
                        )}
                      </p>
                      <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted">{job.summary}</p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-line px-3 py-1.5 text-xs text-muted">
                      {isOpen ? "Hide details" : "View details"}
                      <ChevronDown size={14} className={cn("transition-transform duration-300", isOpen && "rotate-180")} aria-hidden />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`job-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-6 border-t border-line p-6 sm:p-7 md:grid-cols-2">
                          {job.workstreams.map((w) => (
                            <div key={w.title}>
                              <h4 className="text-sm font-semibold text-fg">{w.title}</h4>
                              <ul className="mt-3 space-y-2.5">
                                {w.points.map((p) => (
                                  <li key={p} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                                    <span aria-hidden className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-secondary" />
                                    {p}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="flex flex-wrap gap-1.5 border-t border-line px-6 py-4 sm:px-7">
                    {job.tech.map((t) => (
                      <span key={t} className="rounded-md border border-line bg-bg-2/60 px-2 py-1 font-mono text-[11px] text-muted">
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
