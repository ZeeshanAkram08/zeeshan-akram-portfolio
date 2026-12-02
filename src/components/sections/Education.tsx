import { GraduationCap } from "lucide-react";
import { education, finalYearProject as fyp } from "@/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/IconBox";
import { StepFlow } from "@/components/visuals/StepFlow";

/** Decorative "camera view" with detection boxes and a scan line. */
function DetectionIllustration() {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-line bg-bg" aria-hidden>
      <div className="bg-grid absolute inset-0 opacity-70" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,color-mix(in_srgb,var(--highlight)_18%,transparent),transparent_65%)]" />
      {/* detection boxes */}
      <div className="absolute left-[12%] top-[38%] h-[44%] w-[22%] rounded-md border-2 border-emerald-400/80">
        <span className="absolute -top-5 left-0 rounded bg-emerald-400/90 px-1.5 font-mono text-[9px] font-semibold text-black">object · tracked</span>
      </div>
      <div className="absolute left-[48%] top-[22%] h-[36%] w-[18%] rounded-md border-2 border-cyan-400/80">
        <span className="absolute -top-5 left-0 rounded bg-cyan-400/90 px-1.5 font-mono text-[9px] font-semibold text-black">object · tracked</span>
      </div>
      <div className="absolute right-[9%] top-[46%] h-[34%] w-[20%] rounded-md border-2 border-rose-400/90">
        <span className="absolute -top-5 left-0 rounded bg-rose-400 px-1.5 font-mono text-[9px] font-semibold text-black">warning</span>
      </div>
      {/* scan line */}
      <div className="absolute inset-x-0 top-0 h-full">
        <div className="scan-line h-1/2 w-full border-b border-secondary/70 bg-gradient-to-b from-transparent to-secondary/10" />
      </div>
      {/* HUD */}
      <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-md bg-black/50 px-2 py-1 font-mono text-[10px] text-white">
        <span className="pulse-dot relative inline-block h-1.5 w-1.5 rounded-full bg-rose-500 text-rose-500" /> LIVE
      </div>
      <div className="absolute bottom-3 right-3 rounded-md bg-black/50 px-2 py-1 font-mono text-[10px] text-white">detect → recognise → alert</div>
    </div>
  );
}

export function Education() {
  return (
    <Section
      id="education"
      eyebrow="Education"
      title={<>Academic <span className="text-gradient">foundation</span></>}
      description="A computer systems engineering background that underpins how I think about infrastructure, networks and intelligent systems."
    >
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div className="space-y-4">
          {education.map((e, i) => (
            <Reveal key={e.degree} delay={0.06 * i}>
              <div className="card flex gap-4 rounded-2xl p-6">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <GraduationCap size={20} aria-hidden />
                </span>
                <div>
                  <p className="font-mono text-xs text-secondary">{e.period}</p>
                  <h3 className="mt-1 font-semibold leading-snug">{e.degree}</h3>
                  <p className="mt-1 text-sm text-muted">
                    {e.institution}
                    {e.location && <span className="text-subtle"> · {e.location}</span>}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <article className="card relative overflow-hidden rounded-3xl p-6 sm:p-8" data-accent="purple">
            <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-highlight/15 blur-3xl" />
            <span className="accent-soft accent-text rounded-full px-2.5 py-1 text-[11px] font-medium">{fyp.label}</span>
            <h3 className="mt-4 text-2xl font-semibold tracking-tight">{fyp.title}</h3>
            <p className="mt-3 leading-relaxed text-muted">{fyp.overview}</p>

            <div className="mt-6">
              <DetectionIllustration />
            </div>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {fyp.concepts.map((c) => (
                <li key={c.title} className="flex gap-3 rounded-xl border border-line bg-bg-2/50 p-3.5">
                  <Icon name={c.icon} size={18} className="mt-0.5 shrink-0 text-highlight" />
                  <div>
                    <p className="text-sm font-medium">{c.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted">{c.description}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-subtle">System flow</p>
              <StepFlow steps={fyp.flow} />
            </div>

            {fyp.tools.length > 0 && (
              <div className="mt-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-subtle">Tools & frameworks</p>
                <div className="flex flex-wrap gap-1.5">
                  {fyp.tools.map((t) => (
                    <span key={t} className="rounded-md border border-line bg-card px-2 py-1 font-mono text-[11px] text-muted">{t}</span>
                  ))}
                </div>
              </div>
            )}
            {fyp.results.length > 0 && (
              <ul className="mt-6 space-y-2">
                {fyp.results.map((r) => (
                  <li key={r} className="flex gap-2.5 text-sm text-muted">
                    <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-highlight" /> {r}
                  </li>
                ))}
              </ul>
            )}
          </article>
        </Reveal>
      </div>
    </Section>
  );
}
