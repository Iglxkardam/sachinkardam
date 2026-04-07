"use client";

import { useEffect, useState, useRef, useCallback } from "react";

interface LoadingScreenProps {
  progress: number;
  isComplete: boolean;
  onComplete?: () => void;
}

export function LoadingScreen({
  progress,
  isComplete,
  onComplete,
}: LoadingScreenProps) {
  const [visible, setVisible] = useState(true);
  const [phase, setPhase] = useState<"loading" | "complete" | "exit">("loading");
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const clamped = Math.min(100, Math.max(0, Math.round(progress)));

  const handleVideoCanPlay = useCallback(() => {
    setTimeout(() => setVideoReady(true), 200);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => {});
    const fallback = setTimeout(() => setVideoReady(true), 1500);
    return () => clearTimeout(fallback);
  }, []);

  useEffect(() => {
    if (!isComplete) return;

    const t1 = setTimeout(() => setPhase("complete"), 200);
    const t2 = setTimeout(() => setPhase("exit"), 800);
    const t3 = setTimeout(() => {
      setVisible(false);
      onCompleteRef.current?.();
    }, 1500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [isComplete]); // onComplete intentionally excluded — using ref to avoid restarting timers on re-render

  if (!visible) return null;

  const isCompletePhase = phase === "complete" || phase === "exit";

  return (
    <div
      className="fixed inset-0 z-[100] select-none overflow-hidden"
      style={{
        backgroundColor: "#050505",
        opacity: phase === "exit" ? 0 : 1,
        transition: "opacity 700ms ease-out",
      }}
    >
      {/* Image fallback — shows instantly while video loads */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "url(/loading-bg.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          opacity: videoReady ? 0 : 1,
          transition: "opacity 1.2s ease-in-out",
        }}
      />

      {/* Video background */}
      <video
        ref={videoRef}
        src="/loading-bg.webm"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onCanPlay={handleVideoCanPlay}
        onCanPlayThrough={handleVideoCanPlay}
        className="absolute inset-0 w-full h-full object-cover"
        style={{
          opacity: videoReady ? 1 : 0,
          transition: "opacity 1.2s ease-in-out",
        }}
      />

      {/* Dark gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(5,5,5,0.55) 0%, rgba(5,5,5,0.2) 45%, rgba(5,5,5,0.2) 55%, rgba(5,5,5,0.75) 100%)",
        }}
      />

      {/* ── Bottom-left: branding + progress ── */}
      <div
        className="absolute bottom-10 left-10 z-10"
        style={{
          transform: isCompletePhase ? "translateY(-6px)" : "translateY(0)",
          transition: "transform 0.9s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        {/* Name */}
        <h1
          className="font-bold leading-none"
          style={{
            fontFamily: "var(--font-jetbrains)",
            fontSize: "clamp(2.8rem, 6vw, 5.5rem)",
            letterSpacing: "-0.04em",
            color: isCompletePhase ? "#b8963e" : "#e5e5e5",
            textShadow: isCompletePhase
              ? "0 0 60px rgba(184,150,62,0.45), 0 0 120px rgba(184,150,62,0.15)"
              : "0 2px 24px rgba(0,0,0,0.9), 0 0 40px rgba(229,229,229,0.08)",
            transition: "color 0.6s ease, text-shadow 0.6s ease",
          }}
        >
          iglx
          <span
            style={{
              color: isCompletePhase ? "#d4b54a" : "#888",
              transition: "color 0.6s ease",
            }}
          >
            kardam
          </span>
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontFamily: "var(--font-jetbrains)",
            fontSize: "10px",
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "#777",
            marginTop: "6px",
            textShadow: "0 1px 8px rgba(0,0,0,0.9)",
            opacity: isCompletePhase ? 0 : 1,
            transition: "opacity 0.4s ease",
          }}
        >
          Web3 Developer
        </p>

        {/* Progress: number + thin bar */}
        <div
          style={{
            marginTop: "28px",
            opacity: isCompletePhase ? 0 : 1,
            transition: "opacity 0.4s ease",
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline", gap: "4px", marginBottom: "10px" }}>
            <span
              className="tabular-nums"
              style={{
                fontFamily: "var(--font-jetbrains)",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 300,
                lineHeight: 1,
                color: "#d0d0d0",
                textShadow: "0 1px 12px rgba(0,0,0,0.9)",
              }}
            >
              {clamped}
            </span>
            <span
              style={{
                fontFamily: "var(--font-jetbrains)",
                fontSize: "11px",
                color: "#555",
                letterSpacing: "0.05em",
              }}
            >
              %
            </span>
          </div>

          {/* Thin horizontal progress bar */}
          <div
            style={{
              width: "clamp(140px, 18vw, 220px)",
              height: "1px",
              backgroundColor: "rgba(255,255,255,0.07)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                right: "auto",
                width: `${clamped}%`,
                backgroundColor: "rgba(229,229,229,0.45)",
                transition: "width 350ms ease-out",
              }}
            />
          </div>
        </div>
      </div>

      {/* ── Bottom-right: tech stack ── */}
      <div
        className="absolute bottom-10 right-10 z-10 flex flex-col items-end gap-1.5"
        style={{
          opacity: isCompletePhase ? 0 : 1,
          transition: "opacity 0.4s ease",
        }}
      >
        {["Solidity", "Base L2", "TypeScript"].map((tech) => (
          <span
            key={tech}
            style={{
              fontFamily: "var(--font-jetbrains)",
              fontSize: "9px",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#444",
              textShadow: "0 1px 4px rgba(0,0,0,0.9)",
            }}
          >
            {tech}
          </span>
        ))}
        <span
          style={{
            fontFamily: "var(--font-jetbrains)",
            fontSize: "9px",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: isCompletePhase ? "#b8963e" : "#333",
            marginTop: "6px",
            transition: "color 0.4s ease",
            textShadow: "0 1px 4px rgba(0,0,0,0.9)",
          }}
        >
          {isCompletePhase ? "Online" : "Syncing"}
        </span>
      </div>
    </div>
  );
}
