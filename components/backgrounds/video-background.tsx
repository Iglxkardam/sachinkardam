"use client";

import { useState, useRef, useEffect, useCallback } from "react";

interface VideoBackgroundProps {
  onProgress?: (progress: number) => void;
}

const MIN_LOADING_MS = 3200; // loading screen shows for at least this long

export function VideoBackground({ onProgress }: VideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const initializedRef = useRef(false);
  const progressRef = useRef(0);
  const canPlayFiredRef = useRef(false);
  const startTimeRef = useRef(Date.now());
  const onProgressRef = useRef(onProgress);
  onProgressRef.current = onProgress;

  // Complete loading — respects minimum duration so loading video actually plays
  const complete = useCallback(() => {
    if (canPlayFiredRef.current) return;
    canPlayFiredRef.current = true;
    setIsLoaded(true);
    progressRef.current = 100;
    onProgressRef.current?.(100);
    setTimeout(() => setIsLoading(false), 300);
  }, []);

  const handleCanPlay = useCallback(() => {
    const elapsed = Date.now() - startTimeRef.current;
    const remaining = Math.max(0, MIN_LOADING_MS - elapsed);
    // If canPlay fires early (e.g. localhost), wait out the minimum duration
    setTimeout(complete, remaining);
  }, [complete]);

  const handleLoadedData = useCallback(() => {
    if (progressRef.current < 85) {
      progressRef.current = 85;
      onProgressRef.current?.(85);
    }
  }, []);

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    startTimeRef.current = Date.now();

    // Phase 1: fast fill 5 → 72%
    let pct = 5;
    progressRef.current = pct;
    onProgressRef.current?.(pct);

    const intervalRef = { id: null as ReturnType<typeof setInterval> | null };
    const creepRef = { id: null as ReturnType<typeof setInterval> | null };

    intervalRef.id = setInterval(() => {
      pct += 3 + Math.random() * 9;
      if (pct >= 72) {
        pct = 72;
        if (intervalRef.id !== null) clearInterval(intervalRef.id);
        // Phase 2: slow creep 72 → 96% while waiting for canPlay + min duration
        creepRef.id = setInterval(() => {
          if (canPlayFiredRef.current) { if (creepRef.id !== null) clearInterval(creepRef.id); return; }
          pct += 0.5 + Math.random() * 0.7;
          if (pct >= 96) { pct = 96; if (creepRef.id !== null) clearInterval(creepRef.id); }
          progressRef.current = Math.round(pct);
          onProgressRef.current?.(Math.round(pct));
        }, 280);
      }
      progressRef.current = Math.round(pct);
      onProgressRef.current?.(Math.round(pct));
    }, 280);

    // Hard fallback: complete at MIN_LOADING_MS + 3s if video never fires canPlay
    const timeout = setTimeout(() => {
      if (creepRef.id !== null) clearInterval(creepRef.id);
      if (!canPlayFiredRef.current) {
        canPlayFiredRef.current = true;
        setIsLoaded(true);
        setIsLoading(false);
        progressRef.current = 100;
        onProgressRef.current?.(100);
      }
    }, MIN_LOADING_MS + 3000);

    return () => {
      if (intervalRef.id !== null) clearInterval(intervalRef.id);
      if (creepRef.id !== null) clearInterval(creepRef.id);
      clearTimeout(timeout);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.load();

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        video.muted = true;
        video.play().catch(() => {
          // Video blocked entirely — complete after minimum duration
          const elapsed = Date.now() - startTimeRef.current;
          const remaining = Math.max(0, MIN_LOADING_MS - elapsed);
          setTimeout(complete, remaining);
        });
      });
    }
  }, [complete]);

  return (
    <div className="fixed inset-0 -z-20 overflow-hidden" suppressHydrationWarning>
      <div
        className={`absolute inset-0 bg-[#050505] transition-opacity duration-1000 ${
          isLoading ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
        }`}
      />

      <video
        ref={videoRef}
        src="/background.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onCanPlay={handleCanPlay}
        onCanPlayThrough={handleCanPlay}
        onLoadedData={handleLoadedData}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
        style={{
          backgroundColor: "#050505",
          transform: "translate3d(0,0,0) scale(1.02)",
          willChange: "transform",
          backfaceVisibility: "hidden",
        }}
      />

      {/* brightness via overlay — cheaper than CSS filter on video */}
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundColor: "rgba(5,5,5,0.45)", mixBlendMode: "multiply" }} />
      <div className="absolute inset-0 bg-linear-to-b from-[#050505]/40 via-[#050505]/20 to-[#050505]/50 pointer-events-none" />
      <div className="absolute inset-0 bg-linear-to-r from-[#050505]/30 via-transparent to-[#050505]/30 pointer-events-none" />
    </div>
  );
}
