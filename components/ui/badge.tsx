import { cn } from "@/lib/utils";
import type { SkillColor } from "@/lib/data";

interface BadgeProps {
  children: React.ReactNode;
  color?: SkillColor;
  className?: string;
}

/**
 * Skill pill. Colour is theme-aware via CSS vars + color-mix, so the same
 * badge stays legible and "alive" in both light and dark.
 */
export function Badge({ children, color = "accent", className }: BadgeProps) {
  const token = `var(--${color})`;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs font-medium transition-transform duration-200 will-change-transform hover:-translate-y-0.5",
        className
      )}
      style={{
        color: token,
        borderColor: `color-mix(in srgb, ${token} 34%, transparent)`,
        backgroundColor: `color-mix(in srgb, ${token} 11%, transparent)`,
      }}
    >
      {children}
    </span>
  );
}
