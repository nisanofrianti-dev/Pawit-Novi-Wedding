"use client";

import React from "react";
import { Share2 } from "lucide-react";
import { weddingConfig } from "@/data/wedding";

export function FloatingWhatsAppButton() {
  const handleShare = () => {
    const currentUrl =
      typeof window !== "undefined" ? window.location.href : "";
    const text = encodeURIComponent(
      `${weddingConfig.closing.shareMessage} ${currentUrl}`
    );
    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      aria-label="Bagikan undangan via WhatsApp"
      className="fixed bottom-4 left-4 lg:left-auto lg:right-[4.5rem] z-40 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF65] bg-[#1D8F4E] hover:bg-[#177841] px-3.5 py-2.5 font-ui text-xs font-semibold text-white shadow-[0_6px_18px_rgba(0,0,0,0.4)] active:scale-95 transition cursor-pointer"
    >
      <Share2 className="w-3.5 h-3.5" />
      <span>Bagikan Undangan</span>
    </button>
  );
}
