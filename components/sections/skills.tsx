import { SKILL_GROUPS } from "@/lib/data";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";

/** label -> badge filename (matches the slugs downloaded to /badges/skills). */
const slug = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-4xl px-5 py-12 sm:px-8">
      <SectionHeader
        index="02"
        title="Tech Stack & Tools"
        subtitle="The languages, chains, and infrastructure I reach for to ship."
      />

      {/* masonry columns → each card is content-height, no wasted space */}
      <div className="columns-1 gap-4 sm:columns-2">
        {SKILL_GROUPS.map((group, i) => (
          <Reveal key={group.label} delay={i * 0.06} className="mb-4 break-inside-avoid">
            <div className="card-float rounded-2xl p-5">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider">
                <span
                  className="size-2 rounded-full"
                  style={{ backgroundColor: `var(--${group.color})` }}
                />
                <span className="text-fg-muted">{group.label}</span>
                <span className="ml-auto text-fg-subtle">{group.items.length}</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex overflow-hidden rounded-full ring-1 ring-border/60 transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/badges/skills/${slug(item)}.svg`} alt={item} className="h-6" />
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
