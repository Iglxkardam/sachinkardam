"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { MagneticButton } from "@/components/magnetic-button";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { BlurFade } from "@/components/ui/blur-fade";
import { NumberTicker } from "@/components/ui/number-ticker";

const CHARS = "!@#$%^&*()_+-=[]{}|;:<>?/~0123456789abcdef";

function DecodeText({ text, delay = 0 }: { text: string; delay?: number }) {
  const [displayed, setDisplayed] = useState(text);
  const [started, setStarted] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(timeout);
  }, [delay]);

  useEffect(() => {
    if (!started) return;

    let frame: number;
    const startTime = performance.now();
    const totalDuration = 1500;
    const charDelay = totalDuration / text.length;

    const randomChars = text.split("").map(() =>
      Array.from(
        { length: 20 },
        () => CHARS[Math.floor(Math.random() * CHARS.length)]
      )
    );

    const animate = () => {
      const elapsed = performance.now() - startTime;
      const newDisplayed = text
        .split("")
        .map((char, i) => {
          if (char === " ") return " ";
          const charStart = i * charDelay;
          const charEnd = charStart + charDelay * 3;
          if (elapsed < charStart) {
            const idx = Math.floor((elapsed / 50) % 20);
            return randomChars[i][idx];
          } else if (elapsed < charEnd) {
            const progress = (elapsed - charStart) / (charEnd - charStart);
            if (progress > 0.7) return char;
            const idx = Math.floor(((elapsed - charStart) / 50) % 20);
            return randomChars[i][idx];
          }
          return char;
        })
        .join("");

      setDisplayed(newDisplayed);

      if (elapsed < totalDuration + charDelay * 3) {
        frame = requestAnimationFrame(animate);
      } else {
        setDisplayed(text);
        setRevealed(true);
      }
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [started, text]);

  const firstName = "Sachin";
  const lastName = "Kumar";
  const isDecoded = revealed && displayed === text;

  if (isDecoded) {
    return (
      <div className="inline-block">
        <div className="relative">
          {/* Fire particles container — positioned over Sachin */}
          <div className="absolute -top-4 left-0 right-0 h-full pointer-events-none overflow-visible">
            {[
              { left: '5%', delay: '0s', size: '3px', duration: '3.0s' },
              { left: '12%', delay: '0.3s', size: '4px', duration: '3.8s' },
              { left: '20%', delay: '0.1s', size: '2px', duration: '2.5s' },
              { left: '30%', delay: '0.5s', size: '3px', duration: '3.2s' },
              { left: '40%', delay: '0.2s', size: '4px', duration: '2.8s' },
              { left: '50%', delay: '0.4s', size: '3px', duration: '3.5s' },
              { left: '60%', delay: '0.15s', size: '2px', duration: '3.0s' },
              { left: '70%', delay: '0.35s', size: '3px', duration: '2.5s' },
              { left: '80%', delay: '0.25s', size: '4px', duration: '3.8s' },
              { left: '88%', delay: '0.45s', size: '2px', duration: '3.2s' },
              { left: '15%', delay: '0.6s', size: '2px', duration: '4.0s' },
              { left: '55%', delay: '0.55s', size: '3px', duration: '2.8s' },
              { left: '75%', delay: '0.7s', size: '2px', duration: '3.5s' },
            ].map((p, i) => (
              <div
                key={i}
                className="absolute bottom-0"
                style={{
                  left: p.left,
                  width: p.size,
                  height: p.size,
                  borderRadius: '50%',
                  animation: `fireRise ${p.duration} ease-out ${p.delay} infinite`,
                }}
              />
            ))}
          </div>

          {/* Sachin — with fire gradient text + fire glow */}
          <span
            className="relative text-6xl md:text-8xl lg:text-[7rem] font-bold tracking-[-0.04em]"
            style={{
              fontFamily: "var(--font-inter)",
              background: "linear-gradient(180deg, #ffd700 0%, #ff8c00 25%, #ff4500 50%, #ff6347 75%, #ffd700 100%)",
              backgroundSize: "100% 300%",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              animation: "fireFlicker 2.5s ease-in-out infinite alternate, fireGradient 6s ease-in-out infinite",
              textShadow: "none",
              filter: "drop-shadow(0 0 4px rgba(255,120,0,0.15)) drop-shadow(0 0 10px rgba(255,80,0,0.08))",
            }}
          >
            {firstName}
            {/* Fire underlay glow */}
            <span
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "linear-gradient(180deg, #ffd700, #ff8c00, #ff4500)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                filter: "blur(6px) brightness(1.2)",
                opacity: 0.2,
                animation: "fireGlow 3s ease-in-out infinite alternate",
              }}
              aria-hidden="true"
            >
              {firstName}
            </span>
          </span>

          {/* Space */}
          <span className="text-6xl md:text-8xl lg:text-[7rem]"> </span>

          {/* Kumar — cool gray, no fire */}
          <span
            className="text-6xl md:text-8xl lg:text-[7rem] font-extralight tracking-[-0.02em] text-[#444] ml-0"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            {lastName}
          </span>

          {/* Animated underline with fire gradient */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="origin-left h-[2px] mt-2 md:mt-3"
            style={{
              background: "linear-gradient(90deg, #ff4500, #ff8c00, #ffd700, #e5e5e5, #444444, transparent)",
            }}
          />
        </div>
        <style>{`
          @keyframes fireFlicker {
            0% { 
              filter: drop-shadow(0 0 4px rgba(255,120,0,0.15)) drop-shadow(0 0 10px rgba(255,80,0,0.08));
            }
            50% {
              filter: drop-shadow(0 0 6px rgba(255,140,0,0.2)) drop-shadow(0 0 14px rgba(255,80,0,0.1));
            }
            100% {
              filter: drop-shadow(0 0 3px rgba(255,100,0,0.1)) drop-shadow(0 0 8px rgba(255,60,0,0.06));
            }
          }
          @keyframes fireGradient {
            0%, 100% { background-position: 0% 0%; }
            50% { background-position: 0% 100%; }
          }
          @keyframes fireGlow {
            0% { opacity: 0.15; filter: blur(6px) brightness(1.2); }
            100% { opacity: 0.3; filter: blur(8px) brightness(1.4); }
          }
          @keyframes fireRise {
            0% {
              transform: translateY(0) scale(1);
              opacity: 0.6;
              background: #ffd700;
              box-shadow: 0 0 4px rgba(255,215,0,0.4);
            }
            30% {
              background: #ff8c00;
              box-shadow: 0 0 5px rgba(255,140,0,0.3);
            }
            60% {
              transform: translateY(-35px) scale(0.6);
              opacity: 0.3;
              background: #ff4500;
              box-shadow: 0 0 3px rgba(255,69,0,0.2);
            }
            100% {
              transform: translateY(-55px) scale(0.2);
              opacity: 0;
              background: #ff6347;
              box-shadow: 0 0 2px rgba(255,99,71,0.1);
            }
          }
        `}</style>
      </div>
    );
  }

  return (
    <span
      className="text-6xl md:text-8xl lg:text-[7rem] font-bold tracking-[-0.04em] text-[#e5e5e5]"
      style={{
        fontFamily: "var(--font-inter)",
        textShadow: "0 0 80px rgba(229,229,229,0.3)",
      }}
    >
      {displayed}
    </span>
  );
}

const cssParticles = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${5 + (i * 37) % 90}%`,
  top: `${10 + (i * 53) % 80}%`,
  size: 1 + (i % 3),
  duration: 12 + (i % 8) * 3,
  delay: i * 0.5,
  opacity: 0.05 + (i % 5) * 0.03,
}));

const socialLinks = [
  {
    href: "https://github.com/iglxkardam",
    label: "GitHub",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    href: "https://x.com/Jhod869800",
    label: "X",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    href: "https://www.linkedin.com/in/sachin-kumar-2572273b3",
    label: "LinkedIn",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

const stats = [
  { value: 5, suffix: "+", label: "Production dApps" },
  { value: 2000, suffix: "+", label: "Testnet Ops" },
  { value: 96, suffix: ".88%", label: "Test Coverage" },
  { value: 0, suffix: "", label: "Failed Txns" },
];

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const scrollToProjects = () => {
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      <style>{`
        @keyframes heroFloat {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(-20px) translateX(5px); }
          50% { transform: translateY(-10px) translateX(-5px); }
          75% { transform: translateY(-25px) translateX(3px); }
        }
      `}</style>

      {cssParticles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-white pointer-events-none z-[2]"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            willChange: "transform",
            animationFillMode: "both",
            animation: `heroFloat ${p.duration}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 max-w-[1800px] mx-auto px-6 md:px-12 lg:px-20 pt-28 pb-24 w-full"
      >
        {/* LEFT ALIGNED content */}
        <div className="max-w-2xl lg:max-w-[48vw] space-y-6 md:space-y-8">
          <BlurFade delay={0.1} inView>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/[0.08] bg-white/[0.02]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#666] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#888]" />
              </span>
              <span className="text-[#888] text-sm font-medium uppercase tracking-wider">
                Available for Work
              </span>
            </div>
          </BlurFade>

          <div className="space-y-3">
            <BlurFade delay={0.2} inView>
              <p className="text-[#666] text-lg md:text-xl font-light tracking-wide">
                Smart Contract Engineer &amp; Full-Stack Web3 Developer
              </p>
            </BlurFade>

            <BlurFade delay={0.3} inView>
              <DecodeText text="Sachin Kumar" delay={400} />
            </BlurFade>
          </div>

          <BlurFade delay={0.5} inView>
            <p className="text-lg md:text-xl text-[#777] leading-relaxed max-w-xl">
              Architecting production-grade dApps across <span className="text-[#999] whitespace-nowrap">any EVM-compatible chain</span>. Specialized in Solidity, <span className="whitespace-nowrap">ERC-4337</span> account abstraction, and <span className="whitespace-nowrap">AI-integrated</span> on-chain systems — delivering gas-optimized, auditable contracts from concept to mainnet.
            </p>
          </BlurFade>

          <BlurFade delay={0.6} inView>
            <div className="flex flex-wrap items-center gap-6">
              <div onClick={scrollToProjects} className="inline-block cursor-pointer">
                <MagneticButton className="group">
                  <ShimmerButton
                    shimmerColor="#ffffff"
                    background="rgba(229,229,229,1)"
                    borderRadius="4px"
                    className="px-8 py-4 text-[#050505] font-semibold hover:shadow-[0_0_40px_rgba(255,255,255,0.1)]"
                  >
                    <span className="flex items-center gap-3 text-sm font-semibold text-[#050505]">
                      View Projects
                      <ArrowDownRight className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300" />
                    </span>
                  </ShimmerButton>
                </MagneticButton>
              </div>

              <a
                href="mailto:sachinkardam5581@gmail.com"
                className="group inline-flex items-center gap-2 text-[#666] hover:text-[#e5e5e5] transition-colors"
              >
                <span className="w-8 h-[1px] bg-current transition-all group-hover:w-12" />
                <span className="text-sm uppercase tracking-wider">Get in Touch</span>
              </a>
            </div>
          </BlurFade>

          <BlurFade delay={0.7} inView>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-white/[0.06] flex items-center justify-center text-[#555] hover:text-[#e5e5e5] hover:border-white/[0.15] hover:bg-white/[0.03] transition-all duration-300"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </BlurFade>

          {/* Stats */}
          <BlurFade delay={0.8} inView>
            <div className="flex items-end gap-0 pt-2">
              {stats.map((stat, i) => (
                <div key={stat.label} className="flex items-end">
                  <div className="px-3 sm:px-5 md:px-7">
                    <p className="whitespace-nowrap text-2xl sm:text-3xl md:text-4xl font-bold text-[#e5e5e5] leading-none">
                      <NumberTicker value={stat.value} className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#e5e5e5]" />
                      <span className="text-xl sm:text-2xl md:text-3xl">{stat.suffix}</span>
                    </p>
                    <p className="text-[10px] sm:text-xs text-[#555] mt-1.5 uppercase tracking-wider whitespace-nowrap">
                      {stat.label}
                    </p>
                  </div>
                  {i < stats.length - 1 && (
                    <div className="w-px h-10 md:h-14 bg-white/8 shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </BlurFade>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="hidden md:flex absolute bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-3"
        >
          <span className="text-xs text-[#444] uppercase tracking-widest">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-[1px] h-12 bg-gradient-to-b from-[#666] to-transparent"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
