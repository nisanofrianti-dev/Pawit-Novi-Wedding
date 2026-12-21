"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";
import { weddingConfig } from "@/data/wedding";
import { GoldSparkles, SectionHeading } from "./AnimatedOrnaments";

export function LocationSection() {
  return (
    <section
      id="location"
      className="relative overflow-hidden pattern-songket-maroon py-10 sm:py-14 px-4 sm:px-6 text-center"
    >
      <GoldSparkles count={10} />

      <div className="relative z-10 mx-auto max-w-[460px]">
        <SectionHeading title="Lokasi Acara" theme="dark" />

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="rounded-2xl border-2 border-[#D4AF65] bg-[#FAF1DF] p-2 shadow-[0_14px_34px_rgba(0,0,0,0.4)] overflow-hidden"
        >
          <div className="relative w-full h-52 sm:h-60 rounded-xl overflow-hidden bg-[#EAE0CC]">
            <iframe
              title="Peta Lokasi Pernikahan Pawit dan Novi"
              src={weddingConfig.location.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
              allowFullScreen
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-4"
        >
          <p className="font-display text-sm font-semibold text-[#F4DA9B]">
            {weddingConfig.location.venueName}
          </p>
          <p className="mt-1 font-serif-body text-sm sm:text-base text-[#F5E8D0]/95 leading-relaxed max-w-[380px] mx-auto">
            {weddingConfig.location.fullAddress}
          </p>

          <a
            href={weddingConfig.location.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-gradient-btn mt-4 inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 font-ui text-xs sm:text-sm font-semibold text-[#43070D] hover:brightness-105 active:scale-95 transition"
          >
            <MapPin className="w-4 h-4 text-[#650D16]" />
            <span>Buka Google Maps</span>
            <Navigation className="w-3.5 h-3.5 text-[#43070D]" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
