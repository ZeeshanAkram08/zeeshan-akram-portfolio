import type { FlowStep } from "@/content/types";
import { icons } from "@/lib/icons";
import { cn } from "@/lib/utils";

/** Compact left-to-right workflow (wraps on small screens). */
export function StepFlow({ steps, className, size = "md" }: { steps: FlowStep[]; className?: string; size?: "sm" | "md" }) {
  return (
    <ol className={cn("flex flex-wrap items-stretch gap-y-3", className)} aria-label="Workflow">
      {steps.map((s, i) => {
        const Icon = icons[s.icon];
        return (
          <li key={`${s.label}-${i}`} className="flex items-center">
            <div
              className={cn(
                "flex items-center gap-2 rounded-lg border border-line bg-bg-2/70 text-fg",
                size === "sm" ? "px-2 py-1 text-[11px]" : "px-3 py-2 text-xs",
              )}
            >
              <Icon size={size === "sm" ? 12 : 14} className="text-secondary" aria-hidden />
              <span className="whitespace-nowrap">{s.label}</span>
            </div>
            {i < steps.length - 1 && (
              <span className={cn("relative mx-1.5 h-px bg-line-strong", size === "sm" ? "w-3" : "w-5")} aria-hidden>
                <span className="travel-dot absolute -top-[2px] h-[5px] w-[5px] -translate-x-1/2 rounded-full bg-secondary" style={{ animationDelay: `${i * 0.25}s` }} />
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
