"use client";

import React from "react";
import { motion } from "framer-motion";
import { weddingConfig } from "@/data/wedding";
import { FloralCornerCluster, GoldSparkles } from "./AnimatedOrnaments";

export function WelcomeSection() {
  return (
    <section
      id="welcome"
      className="relative overflow-hidden pattern-songket-maroon py-10 sm:py-14 px-4 sm:px-6"
    >
      <GoldSparkles count={10} />

      <motion.div
        initial={{ opacity: 0, y: 28, filter: "blur(4px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, ease: "easeOut" }}
        className="relative mx-auto max-w-[440px] royal-gold-card rounded-2xl px-6 sm:px-8 py-9 sm:py-11 text-center"
      >
        {/* Inner filigree border */}
        <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#D4AF65]/55" />

        {/* Gold Floral Bouquets at Top-Right and Bottom-Left matching reference */}
        <div className="pointer-events-none absolute -top-5 -right-5 w-24 sm:w-28 z-20">
          <FloralCornerCluster position="top-right" palette="gold" />
        </div>
        <div className="pointer-events-none absolute -bottom-5 -left-5 w-24 sm:w-28 z-20">
          <FloralCornerCluster position="bottom-left" palette="gold" />
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative z-10"
        >
          <p
            dir="rtl"
            className="text-xl sm:text-2xl text-[#650D16] font-serif-body leading-relaxed"
          >
            {weddingConfig.greeting.arabicBismillah}
          </p>

          <h2 className="mt-2 font-display text-base sm:text-xl font-bold tracking-wide text-[#43070D]">
            {weddingConfig.greeting.salam}
          </h2>

          <div className="my-3 flex items-center justify-center gap-2">
            <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#D4AF65]" />
            <span className="w-1.5 h-1.5 rotate-45 bg-[#D4AF65]" />
            <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#D4AF65]" />
          </div>

          <p className="font-serif-body italic text-sm sm:text-base leading-relaxed text-[#4E231D]">
            {weddingConfig.greeting.quranQuote}
          </p>
          <p className="mt-1.5 font-display text-[11px] sm:text-xs font-semibold tracking-[0.14em] text-[#8A5F1D]">
            {weddingConfig.greeting.quranSource}
          </p>

          <p className="mt-4 font-serif-body text-sm sm:text-base leading-relaxed text-[#43070D]">
            {weddingConfig.greeting.introText}
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
