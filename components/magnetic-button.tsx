"use client";

import { useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

function useMagnetic(strength: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  // Cache the rect ONCE on mouseenter (before any transform is applied)
  // Never re-read it during movement — avoids oscillation from the element moving under the cursor
  const entryRectRef = useRef<{ left: number; top: number; width: number; height: number } | null>(null);
  const rafRef = useRef<number>(0);

  const handleEnter = useCallback(() => {
    if (!ref.current) return;
    // Read rect before any framer-motion transform has been applied this hover session
    const r = ref.current.getBoundingClientRect();
    entryRectRef.current = { left: r.left, top: r.top, width: r.width, height: r.height };
  }, []);

  const handleMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = entryRectRef.current;
    if (!rect) return;
    cancelAnimationFrame(rafRef.current);
    const cx = e.clientX;
    const cy = e.clientY;
    rafRef.current = requestAnimationFrame(() => {
      const x = (cx - rect.left - rect.width / 2) * strength;
      const y = (cy - rect.top - rect.height / 2) * strength;
      setPosition({ x, y });
    });
  }, [strength]);

  const handleLeave = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    entryRectRef.current = null;
    setPosition({ x: 0, y: 0 });
  }, []);

  return { ref, position, handleEnter, handleMove, handleLeave };
}

export function MagneticButton({
  children,
  className = "",
  strength = 0.3,
}: MagneticButtonProps) {
  const { ref, position, handleEnter, handleMove, handleLeave } = useMagnetic(strength);

  return (
    <motion.div
      ref={ref}
      onMouseEnter={handleEnter}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ display: "inline-block", willChange: "transform" }}
      className={className}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 200, damping: 22, mass: 0.6 }}
    >
      {children}
    </motion.div>
  );
}

export function Magnetic({
  children,
  className = "",
  strength = 0.3,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const { ref, position, handleEnter, handleMove, handleLeave } = useMagnetic(strength);

  return (
    <motion.div
      ref={ref}
      onMouseEnter={handleEnter}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={className}
      style={{ willChange: "transform" }}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 200, damping: 22, mass: 0.6 }}
    >
      {children}
    </motion.div>
  );
}
