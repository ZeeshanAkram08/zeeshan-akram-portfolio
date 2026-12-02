import { icons, type IconName } from "@/lib/icons";
import type { Accent } from "@/content/types";
import { cn } from "@/lib/utils";

const sizes = {
  sm: { box: "h-8 w-8 rounded-lg", icon: 16 },
  md: { box: "h-10 w-10 rounded-xl", icon: 19 },
  lg: { box: "h-12 w-12 rounded-xl", icon: 22 },
  xl: { box: "h-14 w-14 rounded-2xl", icon: 26 },
};

interface IconBoxProps {
  icon: IconName;
  accent?: Accent;
  size?: keyof typeof sizes;
  className?: string;
}

/** A tinted rounded square with an icon — the main visual building block. */
export function IconBox({ icon, accent = "blue", size = "md", className }: IconBoxProps) {
  const Icon = icons[icon];
  const s = sizes[size];
  return (
    <span
      data-accent={accent}
      className={cn("accent-soft accent-text accent-border inline-flex shrink-0 items-center justify-center border", s.box, className)}
      aria-hidden
    >
      <Icon size={s.icon} strokeWidth={1.75} />
    </span>
  );
}

export function Icon({ name, size = 16, className }: { name: IconName; size?: number; className?: string }) {
  const C = icons[name];
  return <C size={size} strokeWidth={1.75} className={className} aria-hidden />;
}
