import type { Metadata, Viewport } from "next";
import "./globals.css";
import { InteractiveGrid } from "@/components/interactive-grid";
import { CatMascot } from "@/components/cat-mascot";

export const metadata: Metadata = {
  title: "Sachin Kumar · Web3 & AI Engineer",
  description:
    "Sachin Kumar (iglxkardam) is a Web3 & AI engineer building trustless prediction markets, on-chain savings protocols, and multi-agent oracles across EVM chains. Solidity, Foundry, TypeScript, AI agents.",
  keywords: [
    "Web3",
    "Solidity",
    "Smart Contracts",
    "Base L2",
    "Foundry",
    "AI Agents",
    "Multi-Agent Systems",
    "Blockchain",
    "TypeScript",
    "Sachin Kumar",
    "iglxkardam",
  ],
  authors: [{ name: "Sachin Kumar" }],
  openGraph: {
    title: "Sachin Kumar · Web3 & AI Engineer",
    description:
      "Building trustless systems and multi-agent oracles across EVM chains with Solidity, Foundry, and TypeScript.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#121017" },
    { media: "(prefers-color-scheme: light)", color: "#fff4eb" },
  ],
};

/** Applies the persisted theme before paint to avoid a flash. Dark is default. */
const themeScript = `(function(){try{if(localStorage.getItem('theme')==='light'){document.documentElement.classList.add('light')}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Loaded via link, not next/font - degrades to the CSS stack when offline. */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Single favicon: the black mark. */}
        <link rel="icon" type="image/png" href="/favicon-light.png" />
        <link rel="apple-touch-icon" href="/favicon-light.png" />
      </head>
      <body className="min-h-screen overflow-x-hidden antialiased">
        <InteractiveGrid />
        {/* Rounded "pill" card. overflow-clip keeps the corners crisp while
            still allowing the sticky header inside to stick to the viewport. */}
        <div className="relative z-10 mx-auto my-4 w-[calc(100%-1.5rem)] max-w-4xl overflow-clip rounded-[2rem] border border-border bg-canvas/65 backdrop-blur-xl shadow-[0_40px_120px_-50px_rgba(0,0,0,0.7)]">
          {children}
        </div>
        <CatMascot />
      </body>
    </html>
  );
}
