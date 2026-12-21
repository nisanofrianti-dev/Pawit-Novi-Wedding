"use client";

import React from "react";
import { motion } from "framer-motion";
import { GoldSparkles } from "./AnimatedOrnaments";

/**
 * Sticky left showcase panel visible on laptop/desktop (lg+) for split-screen layout.
 */
export function DesktopShowcasePanel() {
  return (
    <aside
      aria-label="Pawit dan Novi Showcase"
      className="hidden lg:flex lg:sticky lg:top-0 lg:h-[100dvh] relative overflow-hidden bg-[#1D0306] border-r border-[#D4AF65]/40 select-none"
    >
      {/* Full-bleed Royal Aesan Gede Portrait */}
      <motion.img
        src="/images/gallery/galeri-1.jpg"
        alt="Pawit dan Novi dalam busana adat Palembang Aesan Gede"
        initial={{ scale: 1.05, opacity: 0.85 }}
        animate={{ scale: [1.02, 1.06, 1.02], opacity: 1 }}
        transition={{
          scale: { duration: 22, repeat: Infinity, ease: "easeInOut" },
          opacity: { duration: 1.1, ease: "easeOut" },
        }}
        className="absolute inset-0 w-full h-full object-cover object-[50%_36%]"
      />

      {/* Warm Maroon-Gold Editorial Vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#190205]/95 via-[#2B0408]/35 to-[#190205]/30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#190205]/65 via-transparent to-[#190205]/35"
      />

      {/* Ambient Drifting Gold Sparkles */}
      <GoldSparkles count={18} />

      {/* Bottom-Left Editorial Title (matches desktop split-screen reference) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="relative z-10 mt-auto p-10 xl:p-14 text-left"
      >
        <p className="font-ui text-xs tracking-[0.34em] uppercase text-[#F4DA9B] font-medium">
          The Wedding Of
        </p>
        <h2 className="mt-2 font-serif-body text-5xl xl:text-6xl font-medium text-white tracking-wide drop-shadow-[0_4px_18px_rgba(0,0,0,0.65)]">
          Pawit &amp; Novi
        </h2>
        <p className="mt-3 font-ui text-sm tracking-[0.36em] text-[#F5E8D0]/90">
          14 . 03 . 2027
        </p>
      </motion.div>
    </aside>
  );
}
