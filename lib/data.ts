/**
 * Single source of truth for portfolio content.
 * Mirrors the resume (sachin-kumar-resume.pdf). Update here, not in components.
 */

export const PROFILE = {
  name: "Sachin Kumar",
  handle: "iglxkardam",
  pronouns: "he/him",
  role: "Full-Stack Web3 & AI Engineer",
  tagline:
    "I build secure smart contracts and the autonomous AI agents that run on top of them.",
  motto: "Your Key, Your Data.",
  location: "India",
  email: "sachinkardam5581@gmail.com",
  phone: "+91 8865809484",
  resume: "/sachin-kumar-resume.pdf",
  avatar: "/avatar.gif",
} as const;

export const SOCIALS = [
  { label: "GitHub", handle: "iglxkardam", href: "https://github.com/iglxkardam", icon: "github" },
  { label: "LinkedIn", handle: "sachin-kumar", href: "https://linkedin.com/in/sachin-kumar-5677a3389", icon: "linkedin" },
  { label: "Twitter", handle: "@Jhod869800", href: "https://x.com/Jhod869800", icon: "twitter" },
  { label: "Website", handle: "fethron.com", href: "https://fethron.com", icon: "globe" },
  { label: "Email", handle: PROFILE.email, href: `mailto:${PROFILE.email}`, icon: "mail" },
] as const;

/** Skill groups mirror the resume's SKILLS block. `color` maps to a theme token. */
export type SkillColor =
  | "coral"
  | "blue"
  | "purple"
  | "green"
  | "cyan"
  | "amber"
  | "pink"
  | "accent";

export interface SkillGroup {
  label: string;
  color: SkillColor;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: "Languages",
    color: "coral",
    items: ["Solidity", "TypeScript", "Python", "JavaScript"],
  },
  {
    label: "AI & Agents",
    color: "purple",
    items: [
      "LLM Orchestration",
      "Multi-Agent Systems",
      "MCP",
      "RAG",
      "LangChain",
      "n8n",
      "Claude Agent SDK",
      "OpenAI",
      "Anthropic Claude",
    ],
  },
  {
    label: "Blockchain",
    color: "blue",
    items: [
      "Ethereum",
      "Base L2",
      "Foundry",
      "Hardhat",
      "OpenZeppelin",
      "Chainlink",
      "ERC-4337",
      "EIP-7702",
      "Wagmi",
      "Viem",
    ],
  },
  {
    label: "Full-Stack",
    color: "green",
    items: [
      "React",
      "Next.js",
      "tRPC",
      "Node.js",
      "Fastify",
      "PostgreSQL",
      "Drizzle ORM",
      "Redis",
      "BullMQ",
      "Socket.io",
    ],
  },
  {
    label: "Tools & Infra",
    color: "cyan",
    items: ["Alchemy", "Ponder", "Docker", "Vercel", "Railway", "Turborepo", "Git"],
  },
];

export interface Project {
  name: string;
  subtitle: string;
  tag: string; // domain badge - keeps Web3 / AI weighting visible
  status: "Live";
  blurb: string;
  stack: string[];
  href: string; // live link
  logo: string; // brand logo path
  highlights: string[]; // max 2 - curated, not a resume dump
}

export const PROJECTS: Project[] = [
  {
    name: "Telshi",
    subtitle: "Decentralized binary prediction market on Base L2",
    tag: "Web3 · Full-Stack",
    status: "Live",
    href: "https://telshi.com",
    logo: "/telshi.svg",
    blurb:
      "A full-stack prediction market: an 8-app monorepo with 14 real-time services, contracts to client.",
    stack: ["Solidity", "Foundry", "EIP-7702", "React 19", "tRPC", "Fastify", "Redis"],
    highlights: [
      "5 Foundry contracts with an EIP-7702 gasless relay & USDC settlement, 0 failed txns across 2,000+ ops.",
      "React 19 + tRPC over Fastify/Postgres/Redis, driven by 14 background services for live order matching.",
    ],
  },
  {
    name: "Omenly",
    subtitle: "Trustless oracle layer for prediction markets",
    tag: "AI · Agents",
    status: "Live",
    href: "https://omenly.xyz",
    logo: "/omenly.svg",
    blurb:
      "A 4-agent consensus engine that reads on- and off-chain data and settles markets on its own.",
    stack: ["Multi-Agent", "MCP", "LLM Orchestration", "Nansen", "Polygon"],
    highlights: [
      "Weighted-confidence consensus across 4 agents settles outcomes autonomously at 99.2% accuracy.",
      "Primary-fallback LLM chains with MCP tools (Nansen, Polygon, web search) and <200ms failover.",
    ],
  },
  {
    name: "Kameti",
    subtitle: "On-chain rotating savings circles (ROSCA) on Base",
    tag: "Web3 · DeFi",
    status: "Live",
    href: "https://kameticore.vercel.app",
    logo: "/kameti.png",
    blurb:
      "Savings circles with VRF-random or sealed-bid payouts — $50-$500 monthly across up to 10 members.",
    stack: ["Solidity", "Foundry", "Chainlink VRF", "EIP-1167", "Next.js", "Ponder"],
    highlights: [
      "EIP-1167 clone factory + over-collateralized loans with Chainlink feeds and automated liquidation.",
      "Next.js front-end with a Ponder on-chain indexer and headless Dynamic Labs (JWKS) auth.",
    ],
  },
  {
    name: "Fethron AI",
    subtitle: "AI product-planning & smart-contract audit tools",
    tag: "AI · Tools",
    status: "Live",
    href: "https://aistudio.fethron.com",
    logo: "/fethron.svg",
    blurb:
      "Free AI tools that turn an idea into a full launch blueprint and audit Solidity for vulnerabilities.",
    stack: ["LLM Orchestration", "RAG", "Solidity", "Next.js"],
    highlights: [
      "Vision-to-Launch turns a product idea into a roadmap, feature list, stack, branding, and cost report.",
      "Smart-contract audit scans Solidity for vulnerabilities with severity ratings and fixes — no signup.",
    ],
  },
];

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  points: string[];
  logo?: string; // image path; falls back to a monogram when absent
  href?: string; // real working link
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "MangoWebies",
    role: "Full-Stack Web3 & AI Engineer",
    period: "Oct 2025 → Present",
    logo: "/mangowebies.png",
    href: "https://mangowebies.com",
    points: [
      "Shipped Telshi (prediction market) and Omenly (multi-agent oracle) end-to-end on Base L2.",
      "Wrote 5 Foundry contracts with an EIP-7702 gasless relay; test suites caught 12+ bugs pre-deploy.",
    ],
  },
  {
    company: "Fethron",
    role: "Co-Founder · Digital Studio",
    period: "2025 → Present",
    logo: "/fethron.svg",
    href: "https://fethron.com",
    points: [
      "Co-run a digital studio delivering brand, web, mobile, AI, and Web3 — strategy, design, and engineering under one roof.",
      "Shipped production websites, e-commerce, automation, and on-chain products for early-stage brands and startups.",
    ],
  },
];

export const EDUCATION = {
  school: "Gautam Buddha University",
  degree: "B.Tech, Artificial Intelligence",
  period: "2022 → 2026",
  logo: "/gbu.png",
  href: "https://www.gbu.ac.in",
  coursework: [
    "AI Agents",
    "LLMs",
    "NLP",
    "Cryptography",
    "Smart Contract Security",
    "Distributed Systems",
  ],
} as const;

export const COMMUNITY = [
  {
    title: "Blockchain Head, MLSA Club",
    detail: "Grew the community to 100+ and ran 8+ Solidity & security workshops.",
  },
  {
    title: "Smart India Hackathon",
    detail: "Built blockchain document-verification at India's largest hackathon.",
  },
  {
    title: "Open Source",
    detail: "5+ dApps live across Base, Megaeth, Abstract & BSC.",
  },
] as const;

/** 2 Web3 + 2 AI core metrics. `kind` drives the tag colour. */
export const STATS = [
  { kind: "web3", value: "2,000+", label: "On-chain ops · 0 failed" },
  { kind: "ai", value: "99.2%", label: "Oracle accuracy" },
  { kind: "web3", value: "5+", label: "Production dApps" },
  { kind: "ai", value: "<200ms", label: "Agent failover" },
] as const;

export const NAV_LINKS = [
  { label: "about", href: "#about" },
  { label: "skills", href: "#skills" },
  { label: "work", href: "#work" },
  { label: "projects", href: "#projects" },
  { label: "contact", href: "#contact" },
] as const;
