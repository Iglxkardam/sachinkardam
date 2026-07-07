import { ArrowUpRight } from "lucide-react";
import { EDUCATION, EXPERIENCE } from "@/lib/data";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";

export function Experience() {
  return (
    <section id="work" className="mx-auto max-w-4xl px-5 py-12 sm:px-8">
      <SectionHeader index="03" title="Experience & Education" />

      {/* Borderless logo-timeline — deliberately card-less, unlike the other sections. */}
      <ol className="relative space-y-10">
        <span aria-hidden className="absolute left-5 top-4 bottom-4 w-px bg-border" />

        {EXPERIENCE.map((job, i) => (
          <Reveal key={job.company} delay={i * 0.05}>
            <li className="relative pl-16">
              <Node logo={job.logo} name={job.company} />
              <Header title={job.company} period={job.period} href={job.href} />
              <p className="mt-0.5 text-sm text-accent">{job.role}</p>
              <ul className="mt-3 space-y-2">
                {job.points.map((point, j) => (
                  <li key={j} className="flex gap-2.5 text-sm leading-relaxed text-fg-muted">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-fg-subtle" />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          </Reveal>
        ))}

        <Reveal delay={0.1}>
          <li className="relative pl-16">
            <Node logo={EDUCATION.logo} name={EDUCATION.school} />
            <Header title={EDUCATION.school} period={EDUCATION.period} href={EDUCATION.href} />
            <p className="mt-0.5 text-sm text-accent">{EDUCATION.degree}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {EDUCATION.coursework.map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-border bg-surface/50 px-2.5 py-1 font-mono text-xs text-fg-muted"
                >
                  {c}
                </span>
              ))}
            </div>
          </li>
        </Reveal>
      </ol>
    </section>
  );
}

/** Name + link badge on the left, period on the right. */
function Header({ title, period, href }: { title: string; period: string; href?: string }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="font-mono text-base font-semibold text-fg">{title}</h3>
        {href && <LinkBadge href={href} />}
      </div>
      <span className="font-mono text-xs text-fg-subtle">{period}</span>
    </div>
  );
}

/** Clickable pill showing the real domain. */
function LinkBadge({ href }: { href: string }) {
  const domain = href.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 font-mono text-[11px] text-fg-muted transition-colors hover:border-accent hover:text-accent"
    >
      {domain}
      <ArrowUpRight size={11} />
    </a>
  );
}

/** Timeline node: real logo when available, else a monogram. Opaque bg hides the line behind it. */
function Node({ logo, name }: { logo?: string; name: string }) {
  if (logo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={logo}
        alt={name}
        className="absolute left-0 top-0 size-10 rounded-full border border-border bg-surface object-contain p-1.5"
      />
    );
  }
  return (
    <span className="absolute left-0 top-0 grid size-10 place-items-center rounded-full border border-border bg-surface font-mono text-sm font-bold text-fg">
      {name.charAt(0)}
    </span>
  );
}
