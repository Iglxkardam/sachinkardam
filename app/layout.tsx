import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sachin Kumar | Web3 Developer & Smart Contract Engineer",
  description: "Web3 Developer specializing in Solidity, TypeScript, and decentralized applications. Building the future of blockchain technology.",
  keywords: ["Web3", "Solidity", "Blockchain", "Smart Contracts", "Ethereum", "React", "Next.js", "TypeScript"],
  authors: [{ name: "Sachin Kumar" }],
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Sachin Kumar | Web3 Developer",
    description: "Building the decentralized future with Solidity and TypeScript",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <head>
        <link rel="preload" as="image" href="/loading-bg.jpg" fetchPriority="high" />
        <link rel="preload" as="video" href="/loading-bg.webm" fetchPriority="high" />
      </head>
      <body className="min-h-screen bg-[#050505] text-[#e5e5e5] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
