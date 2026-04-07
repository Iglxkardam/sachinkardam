"use client";

import { useState, useCallback } from "react";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { GrainOverlay } from "@/components/grain-overlay";
import { VideoBackground } from "@/components/backgrounds/video-background";
import { LoadingScreen } from "@/components/backgrounds/loading-screen";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { Navigation } from "@/components/navigation";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  useSmoothScroll();

  const [progress, setProgress] = useState(0);
  const [showContent, setShowContent] = useState(false);

  // progress must only ever go up — prevents interval overwriting canPlay's 100%
  const updateProgress = useCallback((p: number) => {
    setProgress((prev) => Math.max(prev, Math.round(p)));
  }, []);

  // When loading exits, snap to absolute top before fading in content
  const handleLoadingComplete = useCallback(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    setShowContent(true);
  }, []);

  return (
    <>
      <VideoBackground onProgress={updateProgress} />
      <GrainOverlay />
      
      {!showContent && (
        <LoadingScreen
          progress={progress}
          isComplete={progress >= 100}
          onComplete={handleLoadingComplete}
        />
      )}

      {showContent && (
        <ScrollProgress className="fixed inset-x-0 top-0 z-100 h-px origin-left bg-linear-to-r from-[#333] via-[#888] to-[#333]" />
      )}

      <main
        className="relative transition-opacity duration-700"
        style={{ opacity: showContent ? 1 : 0 }}
      >
        <Navigation />
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
