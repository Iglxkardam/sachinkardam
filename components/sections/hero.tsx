import { ArrowUpRight, FileDown } from "lucide-react";
import { PROFILE, SOCIALS } from "@/lib/data";
import { Typing } from "@/components/ui/typing";
import { Reveal } from "@/components/ui/reveal";
import { SocialIcon } from "@/components/social-icon";

const ROLES = ["Smart contracts", "AI agents", "Multi-agent oracles", "Full-stack dApps"];

// Core stack - kept an even 50/50 split between Web3 and AI.
const BADGE_GROUPS: { label: string; badges: { src: string; alt: string }[] }[] = [
  {
    label: "Web3",
    badges: [
      { src: "/badges/solidity.svg", alt: "Solidity" },
      { src: "/badges/ethereum.svg", alt: "Ethereum" },
      { src: "/badges/typescript.svg", alt: "TypeScript" },
      { src: "/badges/chainlink.svg", alt: "Chainlink" },
    ],
  },
  {
    label: "AI",
    badges: [
      { src: "/badges/python.svg", alt: "Python" },
      { src: "/badges/langchain.svg", alt: "LangChain" },
      { src: "/badges/huggingface.svg", alt: "Hugging Face" },
      { src: "/badges/anthropic.svg", alt: "Anthropic" },
    ],
  },
];

export function Hero() {
  return (
    <section id="top" className="relative px-5 pt-6 pb-16 sm:px-8 sm:pt-8">
      <div className="grid items-center gap-10 md:grid-cols-[minmax(0,300px)_minmax(0,1fr)]">
        {/* ── Avatar / identity ── */}
        <Reveal>
          <div className="flex flex-col items-center md:items-start">
            <div className="relative">
              {/* soft glow behind avatar */}
              <div
                className="absolute -inset-4 -z-10 rounded-[2rem] opacity-70 blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle at 50% 40%, var(--accent-soft), transparent 70%)",
                }}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PROFILE.avatar}
                alt={PROFILE.name}
                className="size-52 rounded-[1.75rem] border border-border object-cover shadow-[0_28px_70px_-30px_rgba(0,0,0,0.8)] sm:size-64"
              />
              <span className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-border bg-surface px-3 py-1 text-xs text-fg-muted shadow-lg md:left-4 md:translate-x-0">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-green opacity-70" />
                  <span className="relative inline-flex size-2 rounded-full bg-green" />
                </span>
                Available for work
              </span>
            </div>

            <div className="mt-7 flex flex-wrap justify-center gap-2 md:justify-start">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-10 place-items-center rounded-xl border border-border bg-surface/50 text-fg-muted transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
                >
                  <SocialIcon name={s.icon} size={17} />
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        {/* ── Intro ── */}
        <Reveal delay={0.1}>
          <div>
            <p className="font-mono text-sm text-fg-muted">
              <span className="text-accent">@{PROFILE.handle}</span> · {PROFILE.pronouns}
            </p>

            <h1 className="mt-2 text-5xl font-semibold leading-[1.02] tracking-tight text-fg sm:text-6xl">
              {PROFILE.name}
            </h1>

            <p className="mt-4 text-lg text-fg-muted sm:text-xl">
              <span className="font-medium text-fg">{PROFILE.role}.</span>
              <br className="hidden sm:block" /> Building{" "}
              <Typing words={ROLES} className="font-medium text-accent" />
            </p>

            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-fg-muted">
              I design, build, and audit smart contracts across{" "}
              <span className="text-fg">EVM chains</span>, and build the{" "}
              <span className="text-fg">autonomous multi-agent AI</span> that operates them. From
              prediction markets and on-chain savings to trustless oracles.
            </p>

            <div className="mt-6 space-y-2.5">
              {BADGE_GROUPS.map((group) => (
                <div key={group.label} className="flex flex-wrap items-center gap-2">
                  <span className="w-9 shrink-0 font-mono text-[10px] uppercase tracking-widest text-fg-subtle">
                    {group.label}
                  </span>
                  {group.badges.map((b) => (
                    <span
                      key={b.alt}
                      className="inline-flex overflow-hidden rounded-full ring-1 ring-border/60 transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={b.src} alt={b.alt} className="h-6" />
                    </span>
                  ))}
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-fg px-5 py-2.5 text-sm font-medium text-canvas transition-transform hover:-translate-y-0.5"
              >
                View work
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              <a
                href={PROFILE.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface/50 px-5 py-2.5 text-sm text-fg-muted transition-colors hover:border-accent/50 hover:text-fg"
              >
                <FileDown size={16} />
                Resume
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
