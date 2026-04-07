"use client";

import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#050505]/70 backdrop-blur-sm border-t border-white/[0.04]">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-20 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Copyright */}
          <div className="flex items-center gap-6 text-sm text-[#555]">
            <span>© {currentYear} Sachin Kumar</span>
            <span className="hidden md:inline">—</span>
            <span className="hidden md:inline">Web3 Developer</span>
          </div>

          {/* Back to top */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -2 }}
            className="group flex items-center gap-3 text-sm text-[#777] hover:text-[#e5e5e5] transition-colors"
          >
            <span className="uppercase tracking-wider">Back to top</span>
            <span className="w-8 h-8 rounded-full border border-white/[0.06] flex items-center justify-center group-hover:border-white/[0.15] group-hover:bg-white/[0.03] transition-all">
              <ArrowUp className="w-4 h-4" />
            </span>
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
