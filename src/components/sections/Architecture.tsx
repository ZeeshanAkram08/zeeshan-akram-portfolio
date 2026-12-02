"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MousePointerClick, MoveHorizontal } from "lucide-react";
import { architectureDiagrams } from "@/content";
import type { DiagramNode } from "@/content/types";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { FlowDiagram } from "@/components/visuals/FlowDiagram";
import { IconBox } from "@/components/ui/IconBox";
import { cn } from "@/lib/utils";

export function Architecture() {
  const [id, setId] = useState(architectureDiagrams[0]?.id);
  const [node, setNode] = useState<DiagramNode | null>(null);
  const d = architectureDiagrams.find((x) => x.id === id) ?? architectureDiagrams[0];

  return (
    <Section
      id="architecture"
      eyebrow="Architecture"
      title={<>How I engineer <span className="text-gradient">modern cloud platforms</span></>}
      description="Reference patterns I design and work with. Hover or tap any component to see what it does — explained for engineers and non-engineers alike."
      className="bg-gradient-to-b from-transparent via-bg-2/40 to-transparent"
    >
      <Reveal>
        <div className="no-scrollbar -mx-5 mb-6 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Architecture diagrams">
          {architectureDiagrams.map((x, i) => (
            <button
              key={x.id}
              role="tab"
              aria-selected={x.id === d.id}
              aria-controls="arch-panel"
              onClick={() => {
                setId(x.id);
                setNode(null);
              }}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 text-sm transition",
                x.id === d.id ? "border-transparent bg-fg text-bg" : "border-line text-muted hover:border-line-strong hover:text-fg",
              )}
            >
              <span className="mr-2 font-mono text-[11px] opacity-60">0{i + 1}</span>
              {x.shortTitle}
            </button>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        <div id="arch-panel" role="tabpanel" className="card overflow-hidden rounded-3xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-6 py-4 sm:px-8">
            <h3 className="text-lg font-semibold tracking-tight">{d.title}</h3>
            <span className="inline-flex items-center gap-1.5 text-xs text-subtle">
              <MousePointerClick size={14} aria-hidden /> Interactive
            </span>
          </div>

          <div className="relative bg-grid">
            <div className="scroll-thin overflow-x-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={d.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="min-w-[760px] p-4 sm:p-6"
                >
                  <FlowDiagram
                    nodes={d.nodes}
                    edges={d.edges}
                    groups={d.groups}
                    stretchX={1.1}
                    onActiveChange={(n) => n && setNode(n)}
                    title={d.title}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            <p className="pointer-events-none absolute bottom-3 right-4 inline-flex items-center gap-1 rounded-full bg-bg/80 px-2.5 py-1 text-[11px] text-subtle md:hidden">
              <MoveHorizontal size={12} aria-hidden /> Scroll
            </p>
          </div>

          <div className="grid gap-px border-t border-line bg-line md:grid-cols-[1.3fr_1fr]">
            <div className="bg-card p-6 sm:p-8">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-subtle">In plain language</p>
              <p className="leading-relaxed text-fg/90">{d.summary}</p>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {d.takeaways.map((t) => {
                  const [head, ...rest] = t.split(" — ");
                  return (
                    <li key={t} className="rounded-xl border border-line bg-bg-2/50 p-3.5 text-sm leading-relaxed text-muted">
                      <span className="font-medium text-fg">{head}</span>
                      {rest.length > 0 && <> — {rest.join(" — ")}</>}
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="bg-card p-6 sm:p-8" aria-live="polite">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-subtle">Component</p>
              <AnimatePresence mode="wait">
                {node ? (
                  <motion.div key={node.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                    <div className="flex items-center gap-3">
                      <IconBox icon={node.icon} accent={node.accent} size="lg" />
                      <div>
                        <p className="font-semibold">{node.label}</p>
                        {node.sub && <p className="text-xs text-subtle">{node.sub}</p>}
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-muted">{node.info}</p>
                  </motion.div>
                ) : (
                  <motion.p key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-sm leading-relaxed text-muted">
                    Hover, tap or tab to any box in the diagram to see what that component does and why it&apos;s there.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
