"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, Download, MapPin, MessageSquare } from "lucide-react";
import { profile } from "@/content";
import { NetworkBackground } from "./NetworkBackground";
import { TypingTitle } from "./TypingTitle";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { icons, type IconName } from "@/lib/icons";

const BASE_DELAY = 0.8; // wait for the intro loader

const fadeUp = (i: number) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay: BASE_DELAY + i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
});

const orbitIcons: { icon: IconName; accent: string; angle: number }[] = [
  { icon: "Cloud", accent: "blue", angle: 0 },
  { icon: "ShieldCheck", accent: "rose", angle: 60 },
  { icon: "GitBranch", accent: "cyan", angle: 120 },
  { icon: "Network", accent: "emerald", angle: 180 },
  { icon: "Container", accent: "purple", angle: 240 },
  { icon: "Fingerprint", accent: "amber", angle: 300 },
];

export function Hero() {
  const socials = profile.socials.filter((s) => s.url);
  const [first, ...rest] = profile.name.split(" ");

  return (
    <section id="home" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-20 pt-32 sm:pt-36">
      {/* Background layers */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_35%,black,transparent)]" />
        <div className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute -right-32 top-24 h-[420px] w-[420px] rounded-full bg-highlight/15 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-[300px] w-[500px] rounded-full bg-secondary/10 blur-[120px]" />
        <div className="absolute inset-0 opacity-90 [mask-image:linear-gradient(to_bottom,black_55%,transparent)]">
          <NetworkBackground />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)] items-center gap-16 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.9fr)] lg:gap-10">
        {/* Text column */}
        <div className="min-w-0">
          {profile.status && (
            <motion.p {...fadeUp(0)} className="glass mb-7 inline-flex max-w-full items-center gap-2.5 rounded-full px-3.5 py-1.5 text-xs text-muted">
              <span className="pulse-dot relative inline-block h-2 w-2 shrink-0 rounded-full bg-emerald-400 text-emerald-400" aria-hidden />
              <span className="truncate">{profile.status}</span>
            </motion.p>
          )}

          <motion.h1 {...fadeUp(1)} className="text-[2.9rem] font-semibold leading-[0.95] tracking-[-0.04em] sm:text-7xl lg:text-[5.6rem]">
            <span className="block uppercase">{first}</span>
            <span className="text-gradient block uppercase">{rest.join(" ")}</span>
          </motion.h1>

          <motion.p {...fadeUp(2)} className="mt-6 min-h-[2.2em] text-xl font-medium tracking-tight text-fg sm:text-2xl">
            <TypingTitle phrases={profile.rotatingTitles} />
          </motion.p>

          <motion.p {...fadeUp(3)} className="mt-3 flex flex-wrap gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-secondary sm:text-xs">
            {profile.tagline.split("|").map((t, i, arr) => (
              <span key={t} className="whitespace-nowrap">
                {t.trim()}
                {i < arr.length - 1 && <span className="mx-2 text-subtle">/</span>}
              </span>
            ))}
          </motion.p>

          <motion.p {...fadeUp(4)} className="mt-7 max-w-2xl text-lg leading-relaxed text-fg/90 text-pretty">
            {profile.intro}
          </motion.p>
          <motion.p {...fadeUp(5)} className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted text-pretty">
            {profile.supporting}
          </motion.p>

          <motion.div {...fadeUp(6)} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-medium text-white shadow-[var(--glow)] transition hover:brightness-110"
            >
              Explore My Work
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={profile.cvFile}
              download
              className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-card/50 px-6 py-3 text-sm font-medium text-fg backdrop-blur transition hover:border-primary/60"
            >
              <Download size={16} /> Download My CV
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-muted transition hover:text-fg">
              <MessageSquare size={16} /> Contact Me
            </a>
          </motion.div>

          <motion.div {...fadeUp(7)} className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={15} className="text-secondary" /> {profile.location}
            </span>
            <span className="hidden h-4 w-px bg-line-strong sm:block" aria-hidden />
            <div className="flex items-center gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.label} (opens in a new tab)`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-card/40 transition hover:-translate-y-0.5 hover:border-line-strong hover:text-fg"
                >
                  <BrandIcon kind={s.kind} size={15} />
                </a>
              ))}
              <a
                href={`mailto:${profile.email}`}
                aria-label="Send an email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-card/40 transition hover:-translate-y-0.5 hover:border-line-strong hover:text-fg"
              >
                <BrandIcon kind="email" size={15} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Visual column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: BASE_DELAY + 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto aspect-square w-full max-w-[420px]"
        >
          {/* orbit rings */}
          <div aria-hidden className="absolute inset-0 rounded-full border border-line" />
          <div aria-hidden className="absolute inset-[11%] rounded-full border border-dashed border-line-strong/70" />
          <div aria-hidden className="spin-slow absolute inset-0">
            {orbitIcons.map(({ icon, accent, angle }) => {
              const Icon = icons[icon];
              const rad = (angle * Math.PI) / 180;
              return (
                <span
                  key={icon}
                  data-accent={accent}
                  className="accent-text absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl border border-line bg-card shadow-[var(--shadow)]"
                  style={{ left: `${50 + 50 * Math.cos(rad)}%`, top: `${50 + 50 * Math.sin(rad)}%` }}
                >
                  <span className="spin-counter inline-flex">
                    <Icon size={19} strokeWidth={1.75} />
                  </span>
                </span>
              );
            })}
          </div>

          {/* portrait */}
          <div className="absolute inset-[20%] overflow-hidden rounded-full border border-line-strong bg-gradient-to-br from-bg-2 to-card shadow-[var(--glow)]">
            {profile.photo ? (
              <Image src={profile.photo} alt={`Portrait of ${profile.name}`} fill sizes="260px" priority className="object-cover" />
            ) : (
              <div className="bg-grid relative flex h-full w-full items-center justify-center" role="img" aria-label={`${profile.name} monogram`}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,color-mix(in_srgb,var(--primary)_30%,transparent),transparent_60%)]" />
                <span className="text-gradient relative font-mono text-6xl font-bold tracking-tighter sm:text-7xl">ZA</span>
              </div>
            )}
          </div>

          {/* floating terminal card */}
          <div className="float-y glass absolute -bottom-4 -left-2 z-10 w-[255px] rounded-xl bg-card/90 p-3.5 font-mono text-[11px] leading-relaxed shadow-[var(--shadow)] sm:-left-8">
            <div className="mb-2 flex gap-1.5" aria-hidden>
              <span className="h-2 w-2 rounded-full bg-rose-400/80" />
              <span className="h-2 w-2 rounded-full bg-amber-400/80" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
            </div>
            <p><span className="text-secondary">$</span> whoami</p>
            <p className="text-muted">cloud-platform-engineer</p>
            <p className="mt-1"><span className="text-secondary">$</span> focus --list</p>
            <p className="text-muted">azure · aws · devsecops · netsec</p>
          </div>

          <div className="glass absolute -right-1 top-6 z-10 rounded-xl bg-card/90 px-3.5 py-2.5 shadow-[var(--shadow)] sm:-right-6">
            <p className="text-2xl font-semibold tracking-tight">{profile.stats[0]?.value}</p>
            <p className="text-[11px] text-muted">{profile.stats[0]?.label}</p>
          </div>
        </motion.div>
      </div>

      {/* scroll hint */}
      <motion.a
        href="#about"
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: BASE_DELAY + 1 }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-subtle md:flex"
      >
        Scroll
        <span className="relative h-9 w-[1px] overflow-hidden bg-line-strong">
          <span className="scan-line absolute left-0 top-0 h-1/2 w-full bg-secondary" />
        </span>
      </motion.a>
    </section>
  );
}
