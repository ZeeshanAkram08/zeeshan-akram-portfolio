import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

interface SectionProps {
  id: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  align?: "left" | "center";
}

export function Section({ id, eyebrow, title, description, children, className, align = "left" }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("relative py-24 sm:py-32", className)}>
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Reveal className={cn("mb-12 max-w-3xl sm:mb-16", align === "center" && "mx-auto text-center")}>
          <p className="mb-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-secondary">
            <span className="h-px w-6 bg-secondary/60" aria-hidden />
            {eyebrow}
          </p>
          <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          {description && <p className="mt-5 text-base leading-relaxed text-muted text-pretty sm:text-lg">{description}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
