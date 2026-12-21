"use client";

import React from "react";
import { motion } from "framer-motion";
import { Share2 } from "lucide-react";
import { weddingConfig } from "@/data/wedding";
import {
  AmperaBridgeOrnament,
  FloralCornerCluster,
  GoldSectionSeparator,
  GoldSparkles,
  WayangGununganOrnament,
} from "./AnimatedOrnaments";

export function ClosingSection() {
  const handleWhatsAppShare = () => {
    const shareUrl =
      typeof window !== "undefined" ? window.location.href : "";
    const text = encodeURIComponent(
      `${weddingConfig.closing.shareMessage} ${shareUrl}`
    );
    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
  };

  return (
    <footer
      id="closing"
      className="relative overflow-hidden pattern-songket-maroon pt-6 pb-20 px-0"
    >
      <GoldSparkles count={14} />

      {/* Royal Ivory Scalloped Closing Arch matching reference */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: "easeOut" }}
        className="relative mx-3 sm:mx-6 rounded-t-[130px] sm:rounded-t-[160px] rounded-b-3xl border-2 border-[#D4AF65] pattern-ivory-parchment px-5 sm:px-8 pt-9 pb-14 text-center shadow-[0_18px_45px_rgba(0,0,0,0.45)] overflow-hidden"
      >
        <div className="pointer-events-none absolute inset-2 rounded-t-[122px] sm:rounded-t-[152px] rounded-b-2xl border border-[#D4AF65]/55" />

        {/* Flanking Ampera Bridge (left) & Wayang Gunungan (right) */}
        <div className="pointer-events-none absolute -left-4 bottom-2 w-32 sm:w-40 opacity-55">
          <AmperaBridgeOrnament className="w-full h-auto" variant="light" />
        </div>
        <div className="pointer-events-none absolute -right-4 bottom-2 w-28 sm:w-36 opacity-55">
          <WayangGununganOrnament className="w-full h-auto" />
        </div>

        {/* Bottom Crimson Roses & Emerald Leaves */}
        <div className="pointer-events-none absolute -left-3 -bottom-2 w-24 sm:w-32 z-20">
          <FloralCornerCluster position="bottom-left" palette="crimson" />
        </div>
        <div className="pointer-events-none absolute -right-3 -bottom-2 w-24 sm:w-32 z-20">
          <FloralCornerCluster position="bottom-right" palette="crimson" />
        </div>

        <div className="relative z-10 max-w-[340px] mx-auto">
          {/* Closing Couple Photo (#6 from Our Moments) in Royal Gold Arch */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8 }}
            className="relative w-44 h-56 sm:w-48 sm:h-60 mx-auto rounded-t-[96px] rounded-b-2xl border-2 border-[#D4AF65] bg-[#650D16] shadow-[0_10px_26px_rgba(67,7,13,0.35)] overflow-hidden"
          >
            <img
              src={weddingConfig.couple.closingIllustration}
              alt="Foto Prewedding Pawit dan Novi di taman"
              loading="lazy"
              className="w-full h-full object-cover object-[50%_62%] select-none"
            />
            <div className="pointer-events-none absolute inset-1 rounded-t-[90px] rounded-b-xl border border-[#F4DA9B]/45" />
          </motion.div>

          <h2 className="mt-4 font-display text-lg sm:text-xl font-bold tracking-[0.16em] text-[#5A0B14]">
            {weddingConfig.closing.title}
          </h2>

          <p className="mt-2 font-serif-body text-sm sm:text-base leading-relaxed text-[#43070D]">
            {weddingConfig.closing.message}
          </p>

          <p className="mt-4 font-serif-body italic text-sm text-[#6E3B2B]">
            {weddingConfig.closing.signOff}
          </p>
          <p className="mt-1 font-script text-4xl text-[#5A0B14]">
            {weddingConfig.couple.shortTitle}
          </p>

          <div className="mt-5">
            <button
              type="button"
              onClick={handleWhatsAppShare}
              className="emerald-royal-btn inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 font-ui text-xs font-semibold text-[#F5E8D0] hover:brightness-110 active:scale-95 transition cursor-pointer"
            >
              <Share2 className="w-4 h-4 text-[#F0D696]" />
              <span>Bagikan Undangan via WhatsApp</span>
            </button>
          </div>
        </div>
      </motion.div>

      <div className="mt-6">
        <GoldSectionSeparator variant="arch" />
      </div>
      <p className="mt-3 text-center font-ui text-[11px] text-[#F5E8D0]/70 px-4">
        Pawit &amp; Novi — {weddingConfig.eventDateDisplay}
      </p>
    </footer>
  );
}
