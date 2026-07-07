import { Globe } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";

/** tech label -> badge filename (matches slugs in /badges/stack). */
const slug = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-4xl px-5 py-12 sm:px-8">
      <SectionHeader index="04" title="Projects" />

      <div className="grid gap-4 sm:grid-cols-2">
        {PROJECTS.map((project, i) => (
          <Reveal key={project.name} delay={i * 0.06}>
            <article className="card-float flex h-full flex-col rounded-2xl p-5 sm:p-6">
              {/* Header: logo + name/tag on the left, live link on the right */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl border border-border bg-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.logo}
                      alt={`${project.name} logo`}
                      className="size-8 object-contain"
                    />
                  </span>
                  <div>
                    <h3 className="font-mono text-lg font-semibold leading-none text-fg">
                      {project.name}
                    </h3>
                    <span className="mt-1 block font-mono text-[11px] uppercase tracking-wider text-fg-subtle">
                      {project.tag}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-green/30 bg-green/10 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-green">
                    <span className="size-1.5 rounded-full bg-green" />
                    {project.status}
                  </span>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.name}`}
                    className="grid size-8 shrink-0 place-items-center rounded-full border border-border text-fg-muted transition-colors hover:border-accent hover:text-accent"
                  >
                    <Globe size={15} />
                  </a>
                </div>
              </div>

              <p className="mt-4 text-sm font-medium leading-snug text-fg">{project.subtitle}</p>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{project.blurb}</p>

              <ul className="mt-4 space-y-2">
                {project.highlights.map((h, j) => (
                  <li key={j} className="flex gap-2.5 text-[13px] leading-relaxed text-fg-muted">
                    <span className="mt-1.5 font-mono text-xs text-accent">▹</span>
                    {h}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex overflow-hidden rounded-full ring-1 ring-border/60"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/badges/stack/${slug(tech)}.svg`} alt={tech} className="h-5" />
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
