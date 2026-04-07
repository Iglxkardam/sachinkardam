"use client";

import { useRef } from "react";
import { Briefcase, GraduationCap, Trophy } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { MagicCard } from "@/components/ui/magic-card";
import { BorderBeam } from "@/components/ui/border-beam";
import { TextAnimate } from "@/components/ui/text-animate";
import { ShineBorder } from "@/components/ui/shine-border";
import { AnimatedBeam } from "@/components/ui/animated-beam";

const experiences = [
  {
    role: "Web3 Developer",
    company: "MangoWebies",
    period: "Oct 2025 – Present",
    description:
      "Building Telshi – a decentralized binary prediction market on Base L2, and Omenly – its trustless multi-agent oracle infrastructure.",
    highlights: [
      "Authored 5 Solidity contracts with EIP-7702 gasless relay",
      "Zero failed transactions across 2000+ testnet operations",
      "Integrated Dynamic Labs wallet auth and comprehensive testing",
      "Developed admin dashboards for real-time monitoring",
    ],
  },
];

const education = [
  {
    degree: "B.Tech in Artificial Intelligence",
    institution: "Gautam Buddha University",
    period: "Aug 2022 – Jun 2026",
    details: "CGPA: 7.1 | Focus: Blockchain, Cryptography, ZK Proofs",
  },
  {
    degree: "Class XII (CBSE)",
    institution: "S. R.B.S International School",
    period: "2022",
    details: "Percentage: 71.4%",
  },
];

const leadership = [
  {
    role: "Blockchain Head",
    org: "MLSA Club, GBU",
    achievement:
      "Scaled community to 100+ members; organized 8+ workshops on Solidity",
  },
  {
    role: "Smart India Hackathon",
    org: "National Hackathon",
    achievement: "Built blockchain-based document verification system",
  },
];

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const workRef = useRef<HTMLDivElement>(null);
  const leadershipRef = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={containerRef}
      id="experience"
      className="relative py-32 bg-[#050505]/50 backdrop-blur-sm"
    >
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-20">
        <BlurFade inView delay={0} duration={0.8} className="mb-24">
          <span className="text-[#666] text-sm font-medium uppercase tracking-[0.2em] mb-6 block">
            Experience
          </span>
          <TextAnimate
            animation="blurInUp"
            by="word"
            as="h2"
            startOnView
            once
            duration={0.5}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#e5e5e5]"
          >
            Journey so far
          </TextAnimate>
        </BlurFade>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          <div className="lg:col-span-7 space-y-16">
            <BlurFade inView delay={0.1} duration={0.8}>
              <div ref={workRef}>
                <h3 className="text-xs uppercase tracking-[0.2em] text-[#555] mb-8 flex items-center gap-3">
                  <Briefcase className="w-4 h-4" />
                  Work
                </h3>

                {experiences.map((exp, index) => (
                  <MagicCard
                    key={index}
                    className="relative rounded-lg bg-[#0a0a0a]/60 border border-white/[0.06]"
                    gradientSize={200}
                    gradientColor="#222"
                    gradientFrom="#444"
                    gradientTo="#222"
                  >
                    <div className="p-6 md:p-8 space-y-4">
                      <div className="flex flex-wrap items-baseline gap-4">
                        <h4 className="text-2xl md:text-3xl font-bold text-[#e5e5e5]">
                          {exp.role}
                        </h4>
                        <span className="text-[#888]">@ {exp.company}</span>
                      </div>
                      <p className="text-sm text-[#555] font-mono">
                        {exp.period}
                      </p>
                      <p className="text-[#777] leading-relaxed max-w-xl">
                        {exp.description}
                      </p>
                      <ul className="space-y-2 pt-4">
                        {exp.highlights.map((highlight, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-sm text-[#555]"
                          >
                            <span className="w-1 h-1 rounded-full bg-[#666] mt-2 flex-shrink-0" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <BorderBeam
                      size={100}
                      duration={8}
                      colorFrom="rgba(255,255,255,0.1)"
                      colorTo="rgba(255,255,255,0.02)"
                      borderWidth={1}
                    />
                  </MagicCard>
                ))}
              </div>
            </BlurFade>

            <BlurFade inView delay={0.2} duration={0.8}>
              <div ref={leadershipRef}>
                <h3 className="text-xs uppercase tracking-[0.2em] text-[#555] mb-8 flex items-center gap-3">
                  <Trophy className="w-4 h-4" />
                  Leadership
                </h3>
                <div className="space-y-6">
                  {leadership.map((item, index) => (
                    <div
                      key={index}
                      className="group flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8 border-b border-white/[0.03] pb-6"
                    >
                      <div className="md:w-48">
                        <h4 className="text-lg font-semibold text-[#e5e5e5]">
                          {item.role}
                        </h4>
                        <p className="text-sm text-[#555]">{item.org}</p>
                      </div>
                      <p className="text-[#777] flex-1">{item.achievement}</p>
                    </div>
                  ))}
                </div>
              </div>
            </BlurFade>
          </div>

          <div className="lg:col-span-5">
            <BlurFade inView delay={0.3} duration={0.8}>
              <h3 className="text-xs uppercase tracking-[0.2em] text-[#555] mb-8 flex items-center gap-3">
                <GraduationCap className="w-4 h-4" />
                Education
              </h3>
              <div className="space-y-8">
                {education.map((edu, index) => (
                  <div key={index} className="relative rounded-lg">
                    <MagicCard
                      className="rounded-lg bg-[#0a0a0a]/60 border border-white/[0.06]"
                      gradientSize={200}
                      gradientColor="#222"
                      gradientFrom="#444"
                      gradientTo="#222"
                    >
                      <div className="p-6">
                        <p className="text-sm text-[#555] font-mono mb-2">
                          {edu.period}
                        </p>
                        <h4 className="text-xl font-semibold text-[#e5e5e5] mb-1">
                          {edu.degree}
                        </h4>
                        <p className="text-[#777] mb-2">{edu.institution}</p>
                        <p className="text-sm text-[#555]">{edu.details}</p>
                      </div>
                    </MagicCard>
                    <ShineBorder
                      shineColor={["#333", "#555"]}
                      duration={12}
                      borderWidth={1}
                      className="rounded-lg"
                    />
                  </div>
                ))}
              </div>
            </BlurFade>
          </div>
        </div>
      </div>

      <AnimatedBeam
        containerRef={containerRef}
        fromRef={workRef}
        toRef={leadershipRef}
        curvature={-30}
        pathColor="#333"
        pathWidth={1}
        pathOpacity={0.4}
        gradientStartColor="#555"
        gradientStopColor="#333"
        duration={4}
      />
    </section>
  );
}
