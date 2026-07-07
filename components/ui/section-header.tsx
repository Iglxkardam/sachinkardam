import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

interface SectionHeaderProps {
  index: string;
  title: string;
  subtitle?: string;
  className?: string;
}

/** Minimal header: a small tracked label + a clean sans title. */
export function SectionHeader({ index, title, subtitle, className }: SectionHeaderProps) {
  return (
    <Reveal className={cn("mb-10 sm:mb-12", className)}>
      <h2 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">{title}</h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-fg-muted">{subtitle}</p>
      )}
    </Reveal>
  );
}
