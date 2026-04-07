"use client";

import { useState } from "react";
import { ArrowUpRight, Copy, Check, Mail } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { Dock, DockIcon } from "@/components/ui/dock";
import { TextAnimate } from "@/components/ui/text-animate";
import { MagicCard } from "@/components/ui/magic-card";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { Magnetic } from "@/components/magnetic-button";

const email = "sachinkardam5581@gmail.com";

const socials = [
  { name: "GitHub", handle: "@iglxkardam", url: "https://github.com/iglxkardam" },
  { name: "Twitter", handle: "@Jhod869800", url: "https://x.com/Jhod869800" },
  { name: "LinkedIn", handle: "Sachin Kumar", url: "https://www.linkedin.com/in/sachin-kumar-2572273b3" },
];

const socialIcons: Record<string, React.ReactNode> = {
  GitHub: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  ),
  Twitter: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  LinkedIn: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
};

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden"
      style={{
        backgroundImage: "url(/contact.png)",
        backgroundSize: "contain",
        backgroundPosition: "center bottom",
        backgroundRepeat: "no-repeat",
        backgroundColor: "#050505",
        minHeight: "70vh",
      }}
    >
      {/* 30% dim overlay for background image */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundColor: "rgba(5, 5, 5, 0.3)",
        }}
      />
      {/* Gradient overlay — top darker for text, bottom transparent for image */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, rgba(5,5,5,0.85) 0%, rgba(5,5,5,0.6) 35%, rgba(5,5,5,0.15) 65%, transparent 100%)",
        }}
      />

      {/* Content — pushed to top half */}
      <div className="relative z-10 max-w-[1800px] mx-auto px-6 md:px-12 lg:px-20 pt-20 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left column — heading + email */}
          <div className="space-y-6">
            <BlurFade delay={0.1} duration={0.5}>
              <span className="text-[#666] text-sm font-medium uppercase tracking-[0.2em]">
                Contact
              </span>
            </BlurFade>

            <BlurFade delay={0.15} duration={0.5}>
              <TextAnimate
                animation="blurInUp"
                by="word"
                as="h2"
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#e5e5e5] leading-[1.1]"
              >
                Let&apos;s build something great
              </TextAnimate>
            </BlurFade>

            <BlurFade delay={0.2} duration={0.5}>
              <p className="text-lg text-[#888] max-w-md leading-relaxed">
                Have a project in mind or want to discuss Web3? I&apos;m always
                open to interesting conversations and collaboration
                opportunities.
              </p>
            </BlurFade>

            <BlurFade delay={0.25} duration={0.5}>
              <div className="pt-4">
                <p className="text-sm text-[#555] uppercase tracking-wider mb-3">
                  Email
                </p>
                <div className="flex items-center gap-4">
                  <Magnetic strength={0.15}>
                    <ShimmerButton
                      onClick={handleCopy}
                      shimmerColor="#ffffff"
                      shimmerSize="0.03em"
                      shimmerDuration="4s"
                      borderRadius="12px"
                      background="rgba(10, 10, 10, 1)"
                      className="gap-3 text-xl md:text-2xl font-medium text-[#e5e5e5] hover:text-white transition-colors"
                    >
                      <Mail className="w-5 h-5 text-[#666]" />
                      <span>{email}</span>
                      <span className="p-1.5 rounded-lg bg-white/[0.04]">
                        {copied ? (
                          <Check className="w-4 h-4 text-emerald-500" />
                        ) : (
                          <Copy className="w-4 h-4 text-[#666]" />
                        )}
                      </span>
                    </ShimmerButton>
                  </Magnetic>
                </div>
                {copied && (
                  <p className="text-sm text-emerald-500/70 mt-3">
                    Copied to clipboard!
                  </p>
                )}
              </div>
            </BlurFade>
          </div>

          {/* Right column — social links */}
          <div className="lg:pt-24">
            <BlurFade delay={0.2} duration={0.5}>
              <p className="text-sm text-[#555] uppercase tracking-wider mb-6">
                Connect
              </p>
            </BlurFade>

            <div className="space-y-3">
              {socials.map((social, index) => (
                <BlurFade
                  key={social.name}
                  delay={0.25 + index * 0.08}
                  duration={0.5}
                >
                  <Magnetic strength={0.2}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <MagicCard
                        gradientSize={200}
                        gradientColor="#222"
                        gradientFrom="#444"
                        gradientTo="#222"
                        className="group rounded-xl border border-white/[0.06] hover:border-white/[0.12] transition-colors duration-300"
                      >
                        <div className="flex items-center justify-between p-5">
                          <div className="flex items-center gap-4">
                            <div className="w-8 h-8 text-[#555] group-hover:text-[#888] transition-colors">
                              {socialIcons[social.name]}
                            </div>
                            <div>
                              <p className="text-base font-medium text-[#e5e5e5] group-hover:text-white transition-colors">
                                {social.name}
                              </p>
                              <p className="text-sm text-[#555]">
                                {social.handle}
                              </p>
                            </div>
                          </div>
                          <ArrowUpRight className="w-5 h-5 text-[#555] group-hover:text-[#888] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                        </div>
                      </MagicCard>
                    </a>
                  </Magnetic>
                </BlurFade>
              ))}
            </div>

            <BlurFade delay={0.5} duration={0.5}>
              <div className="mt-8 flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500/40 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
                </span>
                <span className="text-[#888] text-sm">
                  Available for freelance &amp; full-time
                </span>
              </div>
            </BlurFade>
          </div>
        </div>

        {/* SAY HELLO — sits between content and image */}
        <BlurFade delay={0.4} duration={0.6}>
          <a
            href={`mailto:${email}`}
            className="mt-16 block relative group"
          >
            <div className="flex flex-col items-center text-center py-12">
              <span className="text-sm text-[#555] uppercase tracking-[0.3em] mb-4 group-hover:text-[#888] transition-colors duration-500">
                Get in Touch
              </span>
              <div className="relative">
                {/* Glow effect behind text on hover */}
                <div className="absolute inset-0 blur-3xl group-hover:opacity-40 transition-opacity duration-700 bg-gradient-to-r from-red-500/30 via-orange-500/30 to-yellow-500/30 rounded-full" />
                <span
                  className="relative text-6xl md:text-8xl lg:text-9xl font-bold tracking-[-0.04em] bg-clip-text text-transparent bg-gradient-to-r from-[#e5e5e5] to-[#999] group-hover:from-red-400 group-hover:via-orange-400 group-hover:to-yellow-400 transition-all duration-700 ease-out group-hover:scale-105 transform origin-center"
                  style={{
                    fontFamily: "var(--font-inter)",
                  }}
                >
                  SAY HELLO
                </span>
                {/* Animated underline */}
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 group-hover:w-3/4 h-[2px] bg-gradient-to-r from-transparent via-orange-400 to-transparent transition-all duration-700 ease-out" />
              </div>
              <div className="mt-6 flex items-center gap-2 text-[#555] group-hover:text-[#999] transition-all duration-500 group-hover:translate-y-[-2px]">
                <Mail className="w-4 h-4 group-hover:text-orange-400 transition-colors duration-500" />
                <span className="text-sm">{email}</span>
              </div>
            </div>
          </a>
        </BlurFade>

        {/* Dock — at very bottom, overlapping image */}
        <BlurFade delay={0.6} duration={0.5}>
          <div className="flex justify-center pb-8">
            <Dock
              iconSize={48}
              iconMagnification={70}
              className="bg-black/60 border border-white/[0.08] backdrop-blur-xl rounded-2xl shadow-2xl shadow-black/50"
            >
              {socials.map((social) => (
                <DockIcon
                  key={social.name}
                  className="bg-white/[0.03] hover:bg-white/[0.08] transition-colors"
                >
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-full h-full text-[#888] hover:text-[#e5e5e5] transition-colors"
                  >
                    <div className="w-6 h-6">
                      {socialIcons[social.name]}
                    </div>
                  </a>
                </DockIcon>
              ))}
            </Dock>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
