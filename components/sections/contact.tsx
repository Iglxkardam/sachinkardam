import { ArrowUpRight, Copy } from "lucide-react";
import { PROFILE, SOCIALS } from "@/lib/data";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { SocialIcon } from "@/components/social-icon";
import { CopyEmail } from "@/components/copy-email";

// Fixed positions/timing so the static export stays deterministic (no hydration drift).
const METEORS = [
  { left: "8%", delay: "0s", duration: "4.6s" },
  { left: "22%", delay: "1.4s", duration: "5.4s" },
  { left: "38%", delay: "0.6s", duration: "4.2s" },
  { left: "52%", delay: "2.2s", duration: "5.8s" },
  { left: "66%", delay: "1s", duration: "4.9s" },
  { left: "80%", delay: "2.8s", duration: "5.2s" },
  { left: "92%", delay: "0.3s", duration: "4.4s" },
];

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-4xl px-5 py-12 sm:px-8">
      <SectionHeader index="05" title="Contact" />

      <Reveal>
        <div className="card-float card-fx relative overflow-hidden rounded-3xl px-6 py-12 text-center sm:px-12 sm:py-16">
          {/* meteor-grid FX (always visible, brighter on hover) */}
          <div className="card-fx-grid" aria-hidden />
          <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
            {METEORS.map((m, i) => (
              <span
                key={i}
                className="meteor"
                style={{ left: m.left, animationDelay: m.delay, animationDuration: m.duration }}
              />
            ))}
          </div>

          <div className="relative z-10">
            <span className="status-badge">
              <span className="inline-flex items-center gap-2 rounded-full bg-surface px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em]">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-green opacity-70" />
                  <span className="relative inline-flex size-2 rounded-full bg-green" />
                </span>
                <span className="text-green">Available</span>
                <span className="text-fg-subtle">/</span>
                <span className="text-fg">open to work</span>
              </span>
            </span>

            <h3 className="mx-auto mt-6 max-w-2xl text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
              Let&apos;s build something <span className="text-gradient">trustless</span>.
            </h3>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-fg-muted sm:text-base">
              Open to Web3 &amp; AI-agent roles, freelance smart-contract work, and audits. The
              fastest way to reach me is email.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group inline-flex items-center gap-2 rounded-full bg-fg px-6 py-2.5 text-sm font-medium text-canvas transition-transform hover:-translate-y-0.5"
              >
                Email me
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              <div className="w-full sm:w-auto">
                <CopyEmail email={PROFILE.email}>
                  <span className="inline-flex w-full min-w-0 items-center justify-center gap-2 rounded-full border border-border bg-canvas-inset/50 px-4 py-2.5 font-mono text-xs text-fg-muted transition-colors hover:border-accent/50 hover:text-fg sm:px-5 sm:text-sm">
                    <Copy size={14} className="shrink-0 text-fg-subtle" />
                    {PROFILE.email}
                  </span>
                </CopyEmail>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-10 place-items-center rounded-full border border-border bg-surface/50 text-fg-muted transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
                >
                  <SocialIcon name={s.icon} size={17} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      <footer className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-8 font-mono text-xs text-fg-subtle sm:flex-row">
        <span>
          © {new Date().getFullYear()} {PROFILE.name}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-green" />
          {PROFILE.motto}
        </span>
      </footer>
    </section>
  );
}
