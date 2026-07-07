"use client";

import { useState } from "react";
import { Check } from "lucide-react";

interface CopyEmailProps {
  email: string;
  children: React.ReactNode;
}

/** Click to copy email; briefly swaps in a confirmation. */
export function CopyEmail({ email, children }: CopyEmailProps) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked - fall back to mailto below */
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button type="button" onClick={copy} className="block w-full text-left">
      {copied ? (
        <span className="flex items-center gap-3 rounded-md border border-green/40 bg-green/10 px-4 py-3 font-mono text-sm text-green">
          <Check size={15} />
          Copied to clipboard
        </span>
      ) : (
        children
      )}
    </button>
  );
}
