import {
  Briefcase,
  CandlestickChart,
  Gamepad2,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { EDUCATION, EXPERIENCE, STATS } from "@/lib/data";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { TechLogo, type TechLogoName } from "@/components/tech-logo";

const FOCUS: { k: string; v: string; logo: TechLogoName }[] = [
  {
    k: "Blockchain",
    logo: "ethereum",
    v: "Secure Solidity across EVM chains. Foundry, gas-efficient patterns, reentrancy-safe design, and test suites that catch bugs before they ship.",
  },
  {
    k: "AI Engineering",
    logo: "anthropic",
    v: "Multi-agent systems and LLM orchestration. MCP tools, RAG, and primary-fallback consensus pipelines that make autonomous decisions.",
  },
  {
    k: "Full-Stack",
    logo: "react",
    v: "The product around it: React 19, Next.js, tRPC, and Fastify/Postgres/Redis services, wired to on-chain indexers and wallet auth.",
  },
];

export function About() {
  const now = EXPERIENCE[0];

  return (
    <section id="about" className="mx-auto max-w-4xl px-5 py-12 sm:px-8">
      <SectionHeader
        index="01"
        title="About"
        subtitle="Smart contracts, AI agents, and the full-stack products that tie them together."
      />

      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        {/* Intro + currently */}
        <div>
          <Reveal>
            <p className="text-lg leading-relaxed text-fg-muted">
              I&apos;m a <span className="text-fg">Web3 &amp; AI engineer</span>. I write and
              audit the <span className="text-fg">smart contracts</span> that move value
              on-chain, build the <span className="text-fg">multi-agent AI</span> that
              automates decisions on top of them, and ship the full-stack apps around both.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card-float mt-6 space-y-3 rounded-2xl p-5">
              <p className="font-mono text-[10px] uppercase tracking-widest text-fg-subtle">
                Currently
              </p>
              <NowRow Icon={Briefcase} label={now.role} sub={`@ ${now.company}`} />
              <NowRow Icon={GraduationCap} label={EDUCATION.degree} sub={EDUCATION.school} />
              <NowRow Icon={MapPin} label="India" sub="Open to remote" />
              <NowRow Icon={Gamepad2} label="Gamer" sub="off the clock" />
              <NowRow Icon={CandlestickChart} label="Trader" sub="crypto markets" />
            </div>
          </Reveal>
        </div>

        {/* Focus cards */}
        <div className="grid gap-3">
          {FOCUS.map((f, i) => (
            <Reveal key={f.k} delay={0.12 + i * 0.06}>
              <div className="card-float rounded-2xl p-5">
                <div className="flex items-center gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-border bg-surface-2/60">
                    <TechLogo name={f.logo} size={18} />
                  </span>
                  <h3 className="font-semibold tracking-tight text-fg">{f.k}</h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-fg-muted">{f.v}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Metrics strip */}
      <Reveal delay={0.1}>
        <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="bg-surface/60 p-5">
              <span
                className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em]"
                style={{ color: stat.kind === "ai" ? "var(--purple)" : "var(--blue)" }}
              >
                {stat.kind === "ai" ? "AI" : "Web3"}
              </span>
              <dt className="mt-2 font-mono text-3xl font-bold tabular-nums tracking-tighter text-fg">
                {stat.value}
              </dt>
              <dd className="mt-1.5 text-[13px] leading-tight text-fg-muted">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}

function NowRow({
  Icon,
  label,
  sub,
}: {
  Icon: typeof Briefcase;
  label: string;
  sub: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <Icon size={16} className="shrink-0 text-fg-subtle" strokeWidth={1.8} />
      <p className="text-sm text-fg">
        {label} <span className="text-fg-subtle">· {sub}</span>
      </p>
    </div>
  );
}
