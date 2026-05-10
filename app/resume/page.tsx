"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";
import Link from "next/link";

export default function ResumePage() {
  const pdfPath = "/sachin_resume (2).pdf";

  return (
    <div className="h-screen flex flex-col bg-[#050505] text-[#e5e5e5] overflow-hidden">
      {/* Header */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="shrink-0 bg-[#050505]/90 backdrop-blur-xl border-b border-white/[0.06] z-50"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 h-14 flex items-center justify-between">
          <Link href="/">
            <motion.div
              className="flex items-center gap-2 text-[#555] hover:text-[#e5e5e5] transition-colors cursor-pointer group"
              whileHover={{ x: -2 }}
            >
              <ArrowLeft size={15} className="group-hover:-translate-x-0.5 transition-transform" />
              <span className="text-xs uppercase tracking-wider font-mono">Back</span>
            </motion.div>
          </Link>

          <span className="text-xs uppercase tracking-[0.25em] text-[#555] font-mono">
            Sachin Kumar &nbsp;·&nbsp; Resume
          </span>

          <div className="flex items-center gap-2">
            <motion.a
              href={pdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs uppercase tracking-wider text-[#555] hover:text-[#e5e5e5] border border-white/8 hover:border-white/20 transition-all font-mono"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <ExternalLink size={12} />
              <span className="hidden sm:block">Open</span>
            </motion.a>
            <motion.a
              href={pdfPath}
              download="Sachin_Kumar_Resume.pdf"
              className="flex items-center gap-1.5 px-4 py-1.5 text-xs uppercase tracking-wider text-[#050505] bg-[#e5e5e5] hover:bg-white transition-colors font-mono font-medium"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Download size={12} />
              Download
            </motion.a>
          </div>
        </div>
        {/* orange accent */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#ff6b2b]/30 to-transparent" />
      </motion.header>

      {/* PDF — centered, constrained width, fills remaining height */}
      <motion.div
        className="flex-1 min-h-0 flex items-start justify-center bg-[#0a0a0a] px-6 py-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <iframe
          src={`${pdfPath}#toolbar=0&navpanes=0&scrollbar=0&view=Fit&page=1`}
          className="h-full rounded-sm shadow-2xl shadow-black/80"
          style={{ width: "min(760px, 100%)", border: "none" }}
          title="Sachin Kumar Resume"
        />
      </motion.div>
    </div>
  );
}
