"use client";

import { motion } from "motion/react";
import { principles } from "@/content";
import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/IconBox";
import { trackPointer } from "@/lib/utils";

export function Philosophy() {
  return (
    <Section
      id="philosophy"
      eyebrow="Principles"
      title={<>My engineering <span className="text-gradient">philosophy</span></>}
      description="The principles behind every environment I build and operate."
      align="center"
      className="bg-gradient-to-b from-transparent via-bg-2/40 to-transparent"
    >
      <ul className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {principles.map((p, i) => (
          <motion.li
            key={p.title}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.05 * i }}
            onPointerMove={trackPointer}
            className="spotlight group bg-card p-7"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-bg-2 text-secondary transition duration-300 group-hover:border-secondary/40 group-hover:text-primary group-hover:shadow-[var(--glow)]">
                <Icon name={p.icon} size={20} />
              </span>
              <span className="font-mono text-xs text-subtle">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <h3 className="mt-6 font-semibold">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{p.description}</p>
          </motion.li>
        ))}
      </ul>
    </Section>
  );
}
