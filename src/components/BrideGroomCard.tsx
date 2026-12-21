"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Instagram } from "lucide-react";
import type { CoupleMemberProfile } from "@/data/wedding";
import { FloralCornerCluster } from "./AnimatedOrnaments";

interface BrideGroomCardProps {
  person: CoupleMemberProfile;
  variant: "bride" | "groom";
  delay?: number;
  initialDelayMs?: number;
}

/**
 * Full-bleed editorial portrait card with automatic 2-photo crossfade & motion,
 * styled after the reference layout while keeping Palembang-Jawa Royal accents.
 */
export function BrideGroomCard({
  person,
  variant,
  delay = 0,
  initialDelayMs = 0,
}: BrideGroomCardProps) {
  const slides =
    person.images && person.images.length > 0 ? person.images : [person.image];
  const [activeIndex, setActiveIndex] = useState(0);
  const isBride = variant === "bride";

  useEffect(() => {
    if (slides.length <= 1) return;

    let intervalId: number | undefined;
    const startTimeout = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
      intervalId = window.setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % slides.length);
      }, 4800);
    }, 4800 + initialDelayMs);

    return () => {
      window.clearTimeout(startTimeout);
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
      }
    };
  }, [slides.length, initialDelayMs]);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      className="relative group"
    >
      {/* Delicate swaying floral accent peeking from top outer corner */}
      <div
        className={`pointer-events-none absolute -top-5 ${
          isBride ? "-left-4" : "-right-4"
        } w-20 sm:w-24 z-30 opacity-90`}
      >
        <FloralCornerCluster
          position={isBride ? "top-left" : "top-right"}
          palette={isBride ? "crimson" : "gold"}
        />
      </div>

      {/* Full-bleed Portrait Frame */}
      <div className="relative w-full aspect-[2/3] rounded-2xl border-2 border-[#D4AF65] bg-[#2C0509] shadow-[0_18px_40px_rgba(32,4,8,0.38)] overflow-hidden">
        {/* Moving Crossfade & Ken Burns Photo Slideshow (Foto 1 <-> Foto 2) */}
        <AnimatePresence mode="sync">
          <motion.div
            key={slides[activeIndex]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.15, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <img
              src={slides[activeIndex]}
              alt={`${person.roleLabel} — ${person.fullName}`}
              loading="lazy"
              className="w-full h-full object-cover object-center select-none"
            />
          </motion.div>
        </AnimatePresence>

        {/* Subtle inner gold hairline frame */}
        <div className="pointer-events-none absolute inset-2 rounded-xl border border-[#F4DA9B]/35 z-20" />

        {/* Slide Indicator Pills (Top-Right, interactive) */}
        {slides.length > 1 && (
          <div className="absolute top-3.5 right-3.5 z-30 flex items-center gap-1.5 rounded-full bg-[#2B0408]/60 backdrop-blur-sm px-2 py-1 border border-[#D4AF65]/50">
            {slides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Lihat foto ${idx + 1} ${person.nickName}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeIndex
                    ? "w-5 bg-[#F4DA9B]"
                    : "w-1.5 bg-[#F5E8D0]/45 hover:bg-[#F5E8D0]/80"
                }`}
              />
            ))}
          </div>
        )}

        {/* Editorial Bottom Gradient Scrim for Crisp Text Contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-[#190205]/95 via-[#2E050A]/65 to-transparent z-10"
        />

        {/* Bottom-Left Editorial Profile Overlay (Matches Gambar 1 & Gambar 2) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: delay + 0.15, ease: "easeOut" }}
          className="relative z-20 h-full flex flex-col justify-end p-5 sm:p-6 lg:p-3.5 xl:p-4 text-left"
        >
          <span className="font-ui text-[10px] sm:text-[11px] font-semibold tracking-[0.26em] uppercase text-[#F4DA9B]">
            {person.roleLabel}
          </span>

          <h3
            className={`mt-1.5 font-serif-body font-semibold text-white leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] tracking-[-0.01em] whitespace-nowrap ${
              isBride
                ? "text-[1.42rem] sm:text-[1.45rem] lg:text-[1.12rem] xl:text-[1.22rem]"
                : "text-[1.28rem] sm:text-[1.34rem] lg:text-[1.02rem] xl:text-[1.12rem]"
            }`}
          >
            {person.fullName}
          </h3>

          <p className="mt-2.5 font-ui text-xs font-bold text-[#F5E8D0]">
            {person.childOrder}
          </p>
          <p className="font-ui text-xs sm:text-[13px] text-[#F5E8D0]/95 leading-snug break-words">
            {person.parents}
          </p>

          <div className="mt-3.5">
            <a
              href={person.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${person.fullName}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF65]/85 bg-[#064D3B]/90 hover:bg-[#08634B] backdrop-blur-sm px-3.5 py-1.5 font-ui text-[11px] font-medium text-[#F5E8D0] shadow-md transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 text-[#F4DA9B]" />
              <span>{person.instagramHandle}</span>
            </a>
          </div>
        </motion.div>
      </div>
    </motion.article>
  );
}
