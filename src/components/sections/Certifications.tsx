"use client";

import { ExternalLink } from "lucide-react";
import { certifications } from "@/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/IconBox";
import { trackPointer } from "@/lib/utils";

export function Certifications() {
  const certs = certifications.filter((c) => c.kind === "Certification");
  const training = certifications.filter((c) => c.kind === "Training");

  return (
    <Section
      id="certifications"
      eyebrow="Credentials"
      title={<>Certifications & <span className="text-gradient">professional training</span></>}
      description="Validated knowledge across Microsoft 365, AWS and Fortinet, backed by networking, server and cybersecurity training."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {certs.map((c, i) => (
          <Reveal key={c.name} delay={0.06 * i} className="h-full">
            <article
              data-accent={c.accent}
              onPointerMove={trackPointer}
              className="spotlight card group relative flex h-full flex-col overflow-hidden rounded-3xl p-6 transition duration-300 hover:-translate-y-1"
            >
              {/* badge */}
              <div className="relative mb-6 h-20 w-20">
                <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:rotate-[30deg]" aria-hidden>
                  <polygon
                    points="50,3 91,26.5 91,73.5 50,97 9,73.5 9,26.5"
                    fill="color-mix(in srgb, var(--accent) 12%, transparent)"
                    stroke="color-mix(in srgb, var(--accent) 55%, transparent)"
                    strokeWidth="1.5"
                  />
                  <polygon points="50,14 81,32 81,68 50,86 19,68 19,32" fill="none" stroke="color-mix(in srgb, var(--accent) 25%, transparent)" strokeDasharray="3 4" />
                </svg>
                <span className="accent-text absolute inset-0 flex items-center justify-center">
                  <Icon name={c.icon} size={28} />
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-muted">{c.issuer}</span>
                {c.code && <span className="accent-soft accent-text rounded-md px-1.5 py-0.5 font-mono text-[11px] font-semibold">{c.code}</span>}
              </div>
              <h3 className="mt-2 font-semibold leading-snug">{c.name}</h3>
              <div className="mt-auto pt-5">
                {c.verifyUrl ? (
                  <a
                    href={c.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] hover:underline"
                  >
                    Verify on {c.verifyLabel ?? "issuer site"} <ExternalLink size={12} aria-hidden />
                  </a>
                ) : (
                  <span className="text-xs text-subtle">Certification</span>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {training.length > 0 && (
        <Reveal delay={0.1} className="mt-8">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-subtle">Professional training</p>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {training.map((t) => (
              <li key={t.name} data-accent={t.accent} className="flex items-center gap-3.5 rounded-2xl border border-line bg-card/60 p-4">
                <span className="accent-soft accent-text inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                  <Icon name={t.icon} size={18} />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium leading-snug">{t.name}</p>
                  <p className="text-xs text-subtle">{t.issuer}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      )}
    </Section>
  );
}
