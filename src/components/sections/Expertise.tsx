"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { skillCategories } from "@/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, IconBox } from "@/components/ui/IconBox";
import { SkillVisualView } from "@/components/visuals/SkillVisuals";
import { cn, trackPointer } from "@/lib/utils";

export function Expertise() {
  const [activeId, setActiveId] = useState(skillCategories[0]?.id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = skillCategories.find((c) => c.id === activeId) ?? skillCategories[0];
  const total = skillCategories.reduce((n, c) => n + c.items.length, 0);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const keys = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "Home", "End"];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    const len = skillCategories.length;
    let next = i;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (i + 1) % len;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (i - 1 + len) % len;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = len - 1;
    setActiveId(skillCategories[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <Section
      id="expertise"
      eyebrow="Technical expertise"
      title={<>An engineering toolkit, <span className="text-gradient">connected end to end</span></>}
      description={`${skillCategories.length} domains and ${total}+ technologies I work with — from cloud platforms and pipelines to identity, firewalls and endpoints. Select a domain to explore.`}
      className="bg-gradient-to-b from-transparent via-bg-2/40 to-transparent"
    >
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">
        {/* Category tabs */}
        <Reveal>
          <div
            role="tablist"
            aria-label="Expertise domains"
            aria-orientation="vertical"
            className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0"
          >
            {skillCategories.map((c, i) => {
              const selected = c.id === active.id;
              return (
                <button
                  key={c.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  role="tab"
                  id={`tab-${c.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${c.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(c.id)}
                  onKeyDown={(e) => onKey(e, i)}
                  data-accent={c.accent}
                  className={cn(
                    "group relative flex shrink-0 items-center gap-3 rounded-2xl border px-3.5 py-3 text-left text-sm transition-all",
                    selected ? "accent-border bg-card text-fg shadow-[var(--shadow)]" : "border-transparent text-muted hover:bg-card/60 hover:text-fg",
                  )}
                >
                  <span className={cn("accent-text inline-flex transition-transform", selected && "scale-110")}>
                    <Icon name={c.icon} size={18} />
                  </span>
                  <span className="whitespace-nowrap font-medium">{c.shortTitle}</span>
                  <span className="ml-auto hidden font-mono text-[11px] text-subtle lg:inline">{String(c.items.length).padStart(2, "0")}</span>
                  {selected && (
                    <motion.span layoutId="expertise-indicator" className="absolute inset-y-3 left-0 hidden w-[3px] rounded-full bg-[var(--accent)] lg:block" />
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            id={`panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${active.id}`}
            data-accent={active.accent}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="card relative overflow-hidden rounded-3xl"
          >
            <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[var(--accent)] opacity-[0.09] blur-3xl" />
            <div className="grid gap-6 border-b border-line p-6 sm:p-8 xl:grid-cols-[1fr_1.15fr] xl:items-center">
              <div>
                <IconBox icon={active.icon} accent={active.accent} size="xl" />
                <h3 className="mt-5 text-2xl font-semibold tracking-tight">{active.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{active.summary}</p>
              </div>
              <div className="relative min-h-[220px] rounded-2xl border border-line bg-bg/50 p-3">
                <SkillVisualView visual={active.visual} />
              </div>
            </div>

            <ul className="grid gap-px bg-line sm:grid-cols-2 xl:grid-cols-3">
              {active.items.map((s, i) => (
                <motion.li
                  key={s.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i + 0.1 }}
                  onPointerMove={trackPointer}
                  className="spotlight group bg-card p-5 transition-colors sm:p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="accent-soft accent-text inline-flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105">
                      <Icon name={s.icon} size={19} />
                    </span>
                    {s.tag && (
                      <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-subtle">{s.tag}</span>
                    )}
                  </div>
                  <h4 className="mt-4 font-semibold">{s.name}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.description}</p>
                </motion.li>
              ))}
              {/* fill the last row so the grid lines stay tidy */}
              {Array.from({ length: (3 - (active.items.length % 3)) % 3 }).map((_, i) => (
                <li key={`f${i}`} aria-hidden className="hidden bg-card xl:block" />
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </Section>
  );
}
