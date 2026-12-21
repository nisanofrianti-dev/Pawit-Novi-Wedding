"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MailOpen,
  Menu,
  Music,
  VolumeX,
  X,
  ChevronRight,
} from "lucide-react";
import { weddingConfig } from "@/data/wedding";
import { GoldSparkles, HangingGoldGarland } from "./AnimatedOrnaments";

interface OpeningSectionProps {
  guestName: string;
  isPlaying: boolean;
  onOpenInvitation: (targetSectionId?: string) => void;
  onToggleMusic: () => void;
}

const navItems = [
  { id: "welcome", label: "Salam Pembuka" },
  { id: "couple", label: "Profil Mempelai" },
  { id: "countdown", label: "Menuju Hari Bahagia" },
  { id: "events", label: "Acara Pernikahan" },
  { id: "gallery", label: "Our Moments" },
  { id: "rsvp", label: "Konfirmasi Kehadiran" },
  { id: "wishes", label: "Ucapan & Doa Restu" },
  { id: "gift", label: "Kado Digital" },
];

export function OpeningSection({
  guestName,
  isPlaying,
  onOpenInvitation,
  onToggleMusic,
}: OpeningSectionProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    onOpenInvitation(id);
  };

  return (
    <section
      id="opening"
      className="relative min-h-[100dvh] w-full flex items-center justify-center overflow-hidden bg-[#43070D] bg-[radial-gradient(ellipse_at_center,_#650D16_0%,_#43070D_60%,_#290307_100%)] sm:py-4 sm:px-4 lg:p-0"
    >
      {/* Semantic heading for accessibility & SEO */}
      <h1 className="sr-only">
        {weddingConfig.brandTitle} — {weddingConfig.eventDateDisplay}
      </h1>

      {/* Standalone Cover Frame: Always preserves 9:16 proportion fitted to viewport height on laptop */}
      <div className="relative w-full h-[100dvh] sm:h-[94dvh] sm:max-h-[900px] sm:w-auto sm:aspect-[9/16] max-w-[540px] lg:h-[100dvh] lg:max-h-[860px] lg:w-auto lg:aspect-[9/16] lg:max-w-full sm:rounded-3xl sm:border-2 sm:border-[#D4AF65]/65 lg:rounded-none lg:border-y-0 lg:border-x lg:border-[#D4AF65]/35 overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.75)] bg-[#43070D]">
        {/* Original High-Res Gambar 1 Cover */}
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <motion.img
            src={weddingConfig.couple.heroIllustration}
            alt="Undangan Pernikahan Pawit dan Novi — Minggu, 14 Maret 2027"
            animate={{ scale: [1, 1.015, 1] }}
            transition={{
              duration: 16,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-full h-full object-cover object-center select-none"
          />
        </motion.div>

        {/* Living Video-Like Animated Overlays */}
        <GoldSparkles count={22} />

        <div className="opacity-70">
          <HangingGoldGarland side="left" />
          <HangingGoldGarland side="right" />
        </div>

        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.22, 0.4, 0.22] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#2A0408]/90 via-[#43070D]/40 to-transparent z-20"
        />

        {/* Top Bar: Music Pill & Quick Navigation Menu */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative z-30 flex items-center justify-between px-3.5 sm:px-5 pt-3.5 sm:pt-4"
        >
          <button
            type="button"
            data-music-toggle="true"
            onClick={onToggleMusic}
            aria-label={isPlaying ? "Matikan musik" : "Putar musik"}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF65] bg-[#F5E8D0]/95 px-3 py-1.5 text-[11px] sm:text-xs font-ui font-semibold text-[#5A0B14] shadow-md hover:bg-[#FFF5E2] active:scale-95 transition cursor-pointer"
          >
            {isPlaying ? (
              <Music className="w-3.5 h-3.5 text-[#064D3B] animate-pulse" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-[#650D16]" />
            )}
            <span>{isPlaying ? "Musik Aktif" : "Musik"}</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Menu navigasi undangan"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#D4AF65] bg-gradient-to-br from-[#F3DCA1] to-[#B88835] text-[#43070D] shadow-md hover:brightness-105 active:scale-95 transition cursor-pointer"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </motion.div>

        {/* Slide-down Quick Navigation Drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="relative z-40 mx-4 mt-2 rounded-2xl border border-[#D4AF65] bg-[#43070D]/95 backdrop-blur-md p-3 shadow-2xl"
            >
              <p className="font-display text-[11px] tracking-[0.18em] text-[#D4AF65] uppercase text-center pb-2 border-b border-[#D4AF65]/30">
                Navigasi Undangan
              </p>
              <div className="grid grid-cols-2 gap-1.5 pt-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className="flex items-center justify-between rounded-lg px-2.5 py-2 text-left font-ui text-xs text-[#F5E8D0] hover:bg-[#650D16] hover:text-[#F4DA9B] transition cursor-pointer"
                  >
                    <span className="truncate">{item.label}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#D4AF65] shrink-0" />
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Interactive Guest Card & Buka Undangan CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.45 }}
          className="absolute inset-x-0 bottom-3.5 sm:bottom-5 z-30 px-4 flex flex-col items-center gap-2"
        >
          <div className="w-full max-w-[260px] sm:max-w-[295px] rounded-xl border border-[#D4AF65] bg-[#FAF1DF]/95 backdrop-blur-sm px-3.5 py-1.5 text-center shadow-[0_10px_28px_rgba(20,2,4,0.55)]">
            <p className="font-ui text-[9px] sm:text-[10px] uppercase tracking-[0.08em] text-[#6E3B2B]">
              Kepada Yth. Bapak/Ibu/Saudara/i:
            </p>
            <p className="font-display text-xs sm:text-sm font-bold text-[#43070D] mt-0.5 break-words">
              {guestName}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenInvitation()}
            className="emerald-royal-btn animate-pulse-royal inline-flex items-center justify-center gap-2 rounded-full px-5 py-2 font-display text-[11px] sm:text-xs tracking-[0.12em] uppercase text-[#F5E8D0] hover:brightness-110 active:scale-95 transition cursor-pointer"
          >
            <span>Buka Undangan</span>
            <MailOpen className="w-3.5 h-3.5 text-[#F0D696]" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
