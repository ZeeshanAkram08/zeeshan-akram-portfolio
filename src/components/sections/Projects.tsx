"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";
import { projects } from "@/content";
import type { Project } from "@/content/types";
import { Section } from "@/components/ui/Section";
import { IconBox, Icon } from "@/components/ui/IconBox";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { StepFlow } from "@/components/visuals/StepFlow";
import { cn, trackPointer } from "@/lib/utils";

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && dialogRef.current) {
        // keep focus inside the dialog
        const f = dialogRef.current.querySelectorAll<HTMLElement>('a[href], button, [tabindex]:not([tabindex="-1"])');
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prev?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        data-accent={project.accent}
        initial={{ y: 40, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 30, opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92svh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-line bg-bg-2 shadow-2xl sm:rounded-3xl"
      >
        <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[var(--accent)] opacity-15 blur-3xl" />
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-bg-2/90 px-6 py-4 backdrop-blur sm:px-8">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-subtle">{project.type}</span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition hover:text-fg"
          >
            <X size={17} />
          </button>
        </div>

        <div className="relative space-y-8 p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <IconBox icon={project.icon} accent={project.accent} size="lg" />
            <div>
              <h3 id="project-title" className="text-2xl font-semibold tracking-tight">{project.title}</h3>
              <p className="mt-1 text-sm text-muted">{project.context}</p>
            </div>
          </div>

          <p className="text-[16px] leading-relaxed text-fg/90">{project.overview}</p>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-line bg-card/60 p-5">
              <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-rose-400">
                <Icon name="Target" size={14} /> Problem / requirement
              </p>
              <p className="text-sm leading-relaxed text-muted">{project.problem}</p>
            </div>
            <div className="rounded-2xl border border-line bg-card/60 p-5">
              <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                <Icon name="Sparkles" size={14} /> Solution
              </p>
              <p className="text-sm leading-relaxed text-muted">{project.solution}</p>
            </div>
          </div>

          {project.flow && (
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-subtle">Workflow</p>
              <StepFlow steps={project.flow} />
            </div>
          )}

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-subtle">Key technical contributions</p>
            <ul className="space-y-2.5">
              {project.contributions.map((c) => (
                <li key={c} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span aria-hidden className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-subtle">Technologies</p>
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span key={t} className="rounded-md border border-line bg-card px-2 py-1 font-mono text-[11px] text-muted">{t}</span>
              ))}
            </div>
          </div>

          {(project.github || project.link) && (
            <div className="flex flex-wrap gap-3 border-t border-line pt-6">
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-fg px-4 py-2 text-sm font-medium text-bg">
                  <BrandIcon kind="github" size={15} /> View repository
                </a>
              )}
              {project.link && (
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm">
                  <ExternalLink size={15} /> Learn more
                </a>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const types = useMemo(() => ["All", ...Array.from(new Set(projects.map((p) => p.type)))], []);
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const list = filter === "All" ? projects : projects.filter((p) => p.type === filter);
  const close = useCallback(() => setSelected(null), []);

  return (
    <Section
      id="projects"
      eyebrow="Featured work"
      title={<>Projects & <span className="text-gradient">engineering work</span></>}
      description="Real work from my roles, clearly labelled: professional delivery, platform engineering, and proofs of concept / R&D. Open any project for the problem, solution and workflow."
    >
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {types.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setFilter(t)}
            aria-pressed={filter === t}
            className={cn(
              "rounded-full border px-4 py-2 text-sm transition",
              filter === t ? "border-transparent bg-fg text-bg" : "border-line text-muted hover:border-line-strong hover:text-fg",
            )}
          >
            {t}
            <span className="ml-2 font-mono text-[11px] opacity-60">
              {t === "All" ? projects.length : projects.filter((p) => p.type === t).length}
            </span>
          </button>
        ))}
      </div>

      <motion.ul layout className="grid gap-5 md:grid-cols-2 lg:grid-flow-dense lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p, idx) => {
            const wide = filter === "All" && idx < 2;
            return (
            <motion.li
              layout
              key={p.slug}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35 }}
              className={cn(wide && "lg:col-span-2")}
            >
              <button
                type="button"
                onClick={() => setSelected(p)}
                onPointerMove={trackPointer}
                data-accent={p.accent}
                aria-haspopup="dialog"
                className="spotlight card group flex h-full w-full flex-col rounded-3xl p-6 text-left transition duration-300 hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--accent)_45%,transparent)] sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <IconBox icon={p.icon} accent={p.accent} size="lg" />
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition group-hover:rotate-45 group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
                    <ArrowUpRight size={16} aria-hidden />
                  </span>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <span className="accent-soft accent-text rounded-full px-2.5 py-0.5 text-[11px] font-medium">{p.type}</span>
                  {p.featured && <span className="rounded-full border border-line px-2.5 py-0.5 text-[11px] text-subtle">Featured</span>}
                </div>
                <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight">{p.title}</h3>
                <p className="mt-1 text-xs text-subtle">{p.context}</p>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{p.overview}</p>
                {wide && p.flow && (
                  <div className="mt-5 hidden lg:block">
                    <StepFlow steps={p.flow} size="sm" />
                  </div>
                )}
                <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                  {p.tech.slice(0, 4).map((t) => (
                    <span key={t} className="rounded-md border border-line bg-bg-2/60 px-2 py-0.5 font-mono text-[10.5px] text-muted">{t}</span>
                  ))}
                  {p.tech.length > 4 && <span className="px-1 py-0.5 font-mono text-[10.5px] text-subtle">+{p.tech.length - 4}</span>}
                </div>
              </button>
            </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>{selected && <ProjectModal project={selected} onClose={close} />}</AnimatePresence>
    </Section>
  );
}
