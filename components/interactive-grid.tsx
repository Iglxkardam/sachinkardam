"use client";

import { useEffect, useRef } from "react";

/**
 * Fixed full-viewport background: ambient colour wash + grid lines + a
 * cursor-following "bubble" that reveals bright grid lines and a soft glow.
 * Pointer-events off; sits behind the framed content box.
 */
export function InteractiveGrid() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--x", `${e.clientX}px`);
        el.style.setProperty("--y", `${e.clientY}px`);
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="bg-grain pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-wash" />
      <div className="absolute inset-0 bg-grid" />
      <div className="absolute inset-0 bg-grid-bright" />
      <div className="absolute inset-0 bg-bubble" />
    </div>
  );
}
