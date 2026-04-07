"use client";

import { ArrowUpRight } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { TextAnimate } from "@/components/ui/text-animate";
import { MagneticButton } from "@/components/magnetic-button";

const projects = [
  {
    id: "01",
    title: "Telshi",
    subtitle: "Decentralized Prediction Market",
    description:
      "Full-stack binary prediction market on Base L2 with EIP-7702 gasless transactions, automated order matching, and real-time price feeds. 5 Solidity contracts powering 8 integrated apps.",
    tags: ["Solidity", "Base L2", "React", "tRPC"],
    year: "2025",
    stats: { contracts: "5", ops: "2000+" },
    link: "https://telshi.com",
    linkLabel: "Telshi.com",
  },
  {
    id: "02",
    title: "Omenly",
    subtitle: "AI-Powered Oracle",
    description:
      "Multi-agent consensus system for trustless market resolution. 99.2% accuracy with primary-fallback LLM validation and MCP tool integration for decentralized data feeds.",
    tags: ["Multi-Agent", "LLM", "Oracle", "Consensus"],
    year: "2025",
    stats: { accuracy: "99.2%", agents: "4" },
    link: "https://omenly.xyz",
    linkLabel: "omenly.xyz",
  },
  {
    id: "03",
    title: "GweAI",
    subtitle: "AI Trading DEX",
    description:
      "Decentralized exchange with natural language AI trading agent. Spot trading, perpetual futures, and gasless transactions via ERC-4337 account abstraction on Base.",
    tags: ["Solidity", "ERC-4337", "AI Agent", "DEX"],
    year: "2024",
    stats: { modules: "4", chain: "Base" },
    link: "https://gweai.in",
    linkLabel: "gweai.in",
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  return (
    <BlurFade delay={0.2 + index * 0.15} inView>
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="group block w-full"
      >
        <div className="relative w-full border border-white/10 bg-[#050505]/75 backdrop-blur-sm transition-all duration-500 hover:border-white/20 hover:bg-[#0a0a0a]/85">
          {/* Top accent line — expands on hover */}
          <div className="absolute top-0 left-0 h-px w-0 bg-gradient-to-r from-[#e5e5e5] to-transparent transition-all duration-700 group-hover:w-full" />

          <div className="flex flex-col px-5 py-5 lg:flex-row lg:items-center lg:gap-6 lg:px-6 lg:py-5">
            {/* Number */}
            <div className="hidden w-10 shrink-0 lg:flex">
              <span className="font-mono text-xs text-[#444] group-hover:text-[#666] transition-colors">
                {project.id}
              </span>
            </div>

            {/* Title + Description */}
            <div className="flex-1 space-y-2.5">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold text-[#e5e5e5] group-hover:text-white transition-colors md:text-2xl lg:text-3xl">
                    {project.title}
                  </h3>
                  <ArrowUpRight className="w-4 h-4 text-[#444] group-hover:text-[#888] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <p className="text-xs text-[#777]">{project.subtitle}</p>
              </div>

              <p className="max-w-lg text-sm leading-relaxed text-[#888]">
                {project.description}
              </p>

              {/* Tags — slash separated */}
              <div className="flex flex-wrap items-center gap-0">
                {project.tags.map((tag, i) => (
                  <span key={tag} className="flex items-center">
                    <span className="text-[11px] uppercase tracking-wider text-[#666] group-hover:text-[#888] transition-colors">
                      {tag}
                    </span>
                    {i < project.tags.length - 1 && (
                      <span className="mx-1.5 text-[#333]">/</span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            {/* Stats + Link */}
            <div className="mt-3 flex items-center justify-between lg:mt-0 lg:flex-col lg:items-end lg:gap-3 lg:min-w-30">
              <div className="flex items-center gap-5 lg:flex-col lg:items-end lg:gap-3">
                {Object.entries(project.stats).map(([key, value]) => (
                  <div key={key} className="text-right">
                    <p className="text-xl font-bold text-[#e5e5e5] group-hover:text-white transition-colors md:text-2xl leading-none">
                      {value}
                    </p>
                    <p className="text-[9px] uppercase tracking-[0.15em] text-[#555] mt-0.5">
                      {key}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 lg:mt-1">
                <span className="hidden text-[11px] text-[#555] group-hover:text-[#888] transition-colors font-mono lg:block">
                  {project.linkLabel}
                </span>
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/8 text-[#555] transition-all duration-300 group-hover:border-[#e5e5e5] group-hover:bg-[#e5e5e5] group-hover:text-[#050505]">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom border line */}
          <div className="absolute bottom-0 left-0 right-0 h-px bg-white/6" />
        </div>
      </a>
    </BlurFade>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative py-32">
      <div className="mx-auto max-w-[1800px] px-6 md:px-12 lg:px-20">
        {/* Header */}
        <div className="flex flex-col gap-8 pb-16 md:flex-row md:items-end md:justify-between">
          <div className="space-y-4">
            <BlurFade delay={0.1} inView>
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-[#666]">
                Selected Work
              </span>
            </BlurFade>
            <TextAnimate
              animation="blurInUp"
              by="word"
              className="text-5xl font-bold text-[#e5e5e5] md:text-6xl lg:text-7xl"
            >
              Projects
            </TextAnimate>
          </div>
          <BlurFade delay={0.15} inView>
            <p className="max-w-md text-right text-[#777]">
              A selection of recent work in Web3, showcasing smart contracts,
              full-stack dApps, and AI-integrated solutions.
            </p>
          </BlurFade>
        </div>

        {/* Project List — full width rows */}
        <div className="flex flex-col">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* Load More — GitHub */}
        <BlurFade delay={0.6} inView>
          <div className="flex justify-center pt-20">
            <MagneticButton>
              <a
                href="https://github.com/iglxkardam"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-4 px-8 py-4 border border-white/[0.06] bg-transparent hover:bg-white/[0.02] hover:border-white/[0.12] transition-all duration-300"
              >
                <svg
                  className="w-5 h-5 text-[#555] group-hover:text-[#e5e5e5] transition-colors"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                <span className="text-sm uppercase tracking-wider text-[#555] group-hover:text-[#e5e5e5] transition-colors">
                  View All on GitHub
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#444] group-hover:text-[#e5e5e5] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </a>
            </MagneticButton>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
