"use client";

import { FileText } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/lib/data";
import { ThemeToggle } from "@/components/theme-toggle";

export function Nav() {
  return (
    // sticky (not fixed) → stays a pill, sticks on scroll, and occupies flow
    // space so it can never overlap the hero.
    <nav className="sticky top-3 z-40 mx-3 mt-3 flex items-center justify-between gap-4 rounded-full border border-border bg-canvas/85 px-3 py-2 pl-5 backdrop-blur-xl shadow-[0_16px_50px_-24px_rgba(0,0,0,0.5)] sm:mx-4">
      <a href="#top" className="flex items-center" aria-label="Sachin Kumar — home">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-dark.png" alt="Sachin Kumar" className="logo-dark h-8 w-auto" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-light.png" alt="Sachin Kumar" className="logo-light h-8 w-auto" />
      </a>

      <div className="hidden items-center gap-0.5 md:flex">
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="rounded-full px-3 py-1.5 text-sm text-fg-muted transition-colors hover:bg-surface hover:text-fg"
          >
            {link.label}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <a
          href={PROFILE.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-1.5 rounded-full border border-border bg-surface/60 px-3.5 py-1.5 text-xs text-fg-muted transition-colors hover:border-accent/50 hover:text-fg sm:inline-flex"
        >
          <FileText size={14} />
          Resume
        </a>
        <ThemeToggle />
      </div>
    </nav>
  );
}
