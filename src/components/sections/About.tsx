import { profile, certifications } from "@/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, IconBox } from "@/components/ui/IconBox";
import type { IconName } from "@/lib/icons";
import type { Accent } from "@/content/types";

const pillars: { label: string; icon: IconName; accent: Accent }[] = [
  { label: "Cloud Infrastructure", icon: "Cloud", accent: "blue" },
  { label: "Networking", icon: "Network", accent: "emerald" },
  { label: "Automation", icon: "Workflow", accent: "cyan" },
  { label: "Security", icon: "ShieldCheck", accent: "rose" },
  { label: "Monitoring", icon: "Activity", accent: "amber" },
  { label: "Reliability", icon: "Gauge", accent: "purple" },
];

function PlatformWheel() {
  const R = 132;
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[360px]">
      <svg viewBox="0 0 360 360" className="absolute inset-0 h-full w-full" aria-hidden>
        <circle cx="180" cy="180" r={R} fill="none" stroke="var(--border-strong)" strokeDasharray="3 6" />
        <circle cx="180" cy="180" r="70" fill="none" stroke="var(--border)" />
        {pillars.map((p, i) => {
          const a = (i / pillars.length) * Math.PI * 2 - Math.PI / 2;
          const x = 180 + R * Math.cos(a), y = 180 + R * Math.sin(a);
          return (
            <g key={p.label}>
              <line x1="180" y1="180" x2={x} y2={y} stroke="var(--border-strong)" />
              <line x1="180" y1="180" x2={x} y2={y} stroke="var(--secondary)" strokeWidth="1.5" className="edge-flow" opacity="0.7" />
            </g>
          );
        })}
      </svg>
      <div className="absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-line-strong bg-card text-center shadow-[var(--glow)]">
        <Icon name="Layers" size={22} className="text-secondary" />
        <span className="mt-1.5 text-[11px] font-semibold leading-tight">Secure<br />Platform</span>
      </div>
      {pillars.map((p, i) => {
        const a = (i / pillars.length) * Math.PI * 2 - Math.PI / 2;
        const left = 50 + (R / 360) * 100 * Math.cos(a);
        const top = 50 + (R / 360) * 100 * Math.sin(a);
        return (
          <div key={p.label} className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5" style={{ left: `${left}%`, top: `${top}%` }}>
            <IconBox icon={p.icon} accent={p.accent} size="md" className="bg-card" />
            <span className="whitespace-nowrap rounded-md bg-bg/70 px-1.5 text-[11px] font-medium text-fg backdrop-blur">{p.label}</span>
          </div>
        );
      })}
    </div>
  );
}

export function About() {
  const certCount = certifications.filter((c) => c.kind === "Certification").length;
  const facts = [
    { k: "role", v: profile.title },
    { k: "based_in", v: profile.location },
    { k: "experience", v: "5+ years · IT infrastructure" },
    { k: "platforms", v: "Azure · AWS · Microsoft 365" },
    { k: "certified", v: `${certCount} professional certifications` },
  ];

  return (
    <Section id="about" eyebrow="About me" title={profile.about.heading}>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <Reveal className="space-y-5 text-[17px] leading-relaxed text-muted">
            {profile.about.paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? "text-fg" : undefined}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={0.1} className="mt-10">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-subtle">Practical experience across</p>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {profile.about.focusAreas.map((f) => (
                <li key={f.label} className="flex items-center gap-3 rounded-xl border border-line bg-card/50 px-3.5 py-3 text-sm transition hover:border-line-strong">
                  <Icon name={f.icon} size={17} className="shrink-0 text-secondary" />
                  {f.label}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="space-y-6">
          <Reveal delay={0.1} className="card rounded-3xl p-6 sm:p-8">
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-subtle">How it fits together</p>
            <p className="mb-6 text-sm text-muted">
              Infrastructure, networking, automation, security and monitoring aren&apos;t separate skills — they&apos;re one system.
            </p>
            <PlatformWheel />
          </Reveal>

          <Reveal delay={0.15} className="card overflow-hidden rounded-3xl">
            <div className="flex items-center gap-2 border-b border-line px-5 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" aria-hidden />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" aria-hidden />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" aria-hidden />
              <span className="ml-2 font-mono text-[11px] text-subtle">profile.yaml</span>
            </div>
            <dl className="space-y-2 p-5 font-mono text-[13px]">
              {facts.map((f) => (
                <div key={f.k} className="grid grid-cols-[110px_1fr] gap-3">
                  <dt className="text-secondary">{f.k}:</dt>
                  <dd className="text-fg">{f.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
