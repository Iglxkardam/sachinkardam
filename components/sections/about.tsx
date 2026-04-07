"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Code2, Globe, Zap, Shield } from "lucide-react";
import CircularGallery from "@/components/reactbits/circular-gallery";
import { BlurFade } from "@/components/ui/blur-fade";

import { Marquee } from "@/components/ui/marquee";
import { TextAnimate } from "@/components/ui/text-animate";

const capabilities = [
  {
    icon: Code2,
    title: "Smart Contracts",
    description:
      "Secure, gas-optimized Solidity contracts with comprehensive test coverage using Foundry and Hardhat.",
  },
  {
    icon: Globe,
    title: "Full Stack Web3",
    description:
      "End-to-end dApp development from blockchain infrastructure to responsive frontend interfaces.",
  },
  {
    icon: Zap,
    title: "AI Integration",
    description:
      "Multi-agent systems and AI-powered trading agents that interact with on-chain protocols.",
  },
  {
    icon: Shield,
    title: "Security First",
    description:
      "Rigorous testing and auditing practices resulting in zero failed production transactions.",
  },
];

const skills = [
  {
    category: "Languages",
    items: ["Solidity", "TypeScript", "Python", "JavaScript"],
  },
  {
    category: "Blockchain",
    items: ["Ethereum", "Base L2", "ERC-4337", "Foundry"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "tRPC"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Fastify", "PostgreSQL", "Redis"],
  },
];

const techStackRow1 = [
  "Solidity",
  "TypeScript",
  "React",
  "Next.js",
  "Foundry",
  "Hardhat",
  "Base L2",
  "ERC-4337",
  "tRPC",
  "Tailwind CSS",
  "Node.js",
  "PostgreSQL",
];

const techStackRow2 = [
  "PostgreSQL",
  "Node.js",
  "Tailwind CSS",
  "tRPC",
  "ERC-4337",
  "Base L2",
  "Hardhat",
  "Foundry",
  "Next.js",
  "React",
  "TypeScript",
  "Solidity",
];

export function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  return (
    <section
      ref={containerRef}
      id="about"
      className="relative py-24 overflow-hidden bg-[#050505]/60"
    >
      <motion.div
        style={{ y, willChange: "transform" }}
        className="absolute inset-0 bg-gradient-to-b from-[#050505]/80 via-[#050505]/60 to-[#050505]/80"
      />

      <div className="relative max-w-[1800px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-16">
          <div>
            <BlurFade inView delay={0} duration={0.6}>
              <span className="text-[#666] text-sm font-medium uppercase tracking-[0.2em] mb-6 block">
                About
              </span>
            </BlurFade>
            <BlurFade inView delay={0.1} duration={0.8}>
              <TextAnimate
                animation="blurInUp"
                by="word"
                as="h2"
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#e5e5e5] leading-[1.1]"
                startOnView
                once
              >
                Building the decentralized future
              </TextAnimate>
            </BlurFade>
          </div>

          <BlurFade
            delay={0.2}
            duration={0.8}
            className="flex flex-col justify-end"
          inView
          >
            <p className="text-lg md:text-xl text-[#777] leading-relaxed mb-6">
              I&apos;m a Web3 Developer passionate about creating innovative
              blockchain solutions. Currently building at MangoWebies, I
              specialize in DeFi protocols, prediction markets, and AI-integrated
              decentralized applications.
            </p>
            <p className="text-[#555] leading-relaxed">
              Pursuing B.Tech in AI at Gautam Buddha University with focus on
              Blockchain Technology, Smart Contract Security, and Zero-Knowledge
              Proofs. Led the MLSA Club as Blockchain Head, scaling the community
              to 100+ members.
            </p>
          </BlurFade>
        </div>

        <BlurFade inView delay={0.25} duration={0.8} className="mb-16">
          <div className="h-[500px] md:h-[600px]">
            <CircularGallery />
          </div>
        </BlurFade>

        <BlurFade inView delay={0.3} duration={0.6} className="mb-16">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none" />
            <Marquee
              pauseOnHover
              className="[--duration:30s] [--gap:2rem]"
            >
              {techStackRow1.map((tech) => (
                <span
                  key={tech}
                  className="text-[#444] hover:text-[#888] text-sm font-medium uppercase tracking-[0.15em] transition-colors duration-300 cursor-default select-none px-4 py-2 rounded-full border border-white/[0.04] bg-white/[0.02]"
                >
                  {tech}
                </span>
              ))}
            </Marquee>
            <div className="h-4" />
            <Marquee
              reverse
              pauseOnHover
              className="[--duration:30s] [--gap:2rem]"
            >
              {techStackRow2.map((tech) => (
                <span
                  key={tech}
                  className="text-[#444] hover:text-[#888] text-sm font-medium uppercase tracking-[0.15em] transition-colors duration-300 cursor-default select-none px-4 py-2 rounded-full border border-white/[0.04] bg-white/[0.02]"
                >
                  {tech}
                </span>
              ))}
            </Marquee>
          </div>
        </BlurFade>

        <BlurFade inView delay={0.3} duration={0.6} className="mb-16">
          <div className="flex items-stretch gap-0">
            {capabilities.map((cap, index) => (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="flex-1 group px-6 md:px-10 py-8 relative"
              >
                {index < capabilities.length - 1 && (
                  <div className="absolute right-0 top-1/4 bottom-1/4 w-px bg-white/[0.06]" />
                )}
                <cap.icon className="w-5 h-5 text-[#555] group-hover:text-[#888] transition-colors duration-300 mb-4" />
                <h3 className="text-base md:text-lg font-semibold text-[#e5e5e5] mb-2">
                  {cap.title}
                </h3>
                <p className="text-sm text-[#555] leading-relaxed">
                  {cap.description}
                </p>
              </motion.div>
            ))}
          </div>
        </BlurFade>

        <BlurFade
          inView
          delay={0.4}
          duration={0.8}
          className="border-t border-white/[0.06] pt-16"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {skills.map((skillGroup) => (
              <div key={skillGroup.category} className="space-y-4">
                <h4 className="text-xs uppercase tracking-[0.2em] text-[#555]">
                  {skillGroup.category}
                </h4>
                <ul className="space-y-2">
                  {skillGroup.items.map((skill) => (
                    <li
                      key={skill}
                      className="text-[#777] hover:text-[#e5e5e5] transition-colors cursor-default"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
