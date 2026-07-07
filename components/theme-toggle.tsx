"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

/** Toggles the `.light` class on <html> and persists the choice. Dark is default. */
export function ThemeToggle() {
  const [light, setLight] = useState(false);

  useEffect(() => {
    setLight(document.documentElement.classList.contains("light"));
  }, []);

  const toggle = () => {
    const next = !document.documentElement.classList.contains("light");
    document.documentElement.classList.toggle("light", next);
    try {
      localStorage.setItem("theme", next ? "light" : "dark");
    } catch {
      /* storage unavailable - no-op */
    }
    setLight(next);
  };

  return (
    <button
      onClick={toggle}
      aria-label={light ? "Switch to dark theme" : "Switch to light theme"}
      className="grid size-9 place-items-center rounded-full border border-border bg-surface/60 text-fg-muted backdrop-blur transition-colors hover:border-accent/50 hover:text-fg"
    >
      {light ? <Moon size={16} /> : <Sun size={16} />}
    </button>
  );
}
