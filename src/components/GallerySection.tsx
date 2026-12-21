"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { weddingConfig } from "@/data/wedding";
import { FloralCornerCluster } from "./AnimatedOrnaments";

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const photos = weddingConfig.gallery;

  const handlePrev = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex - 1 + photos.length) % photos.length);
  };

  const handleNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % photos.length);
  };

  return (
    <section
      id="gallery"
      className="relative overflow-hidden pattern-ivory-parchment py-12 sm:py-16 px-4 sm:px-6"
    >
      {/* Keep Gambar 1 background style: Top-right & bottom-left crimson floral bouquets */}
      <div className="pointer-events-none absolute -top-3 -right-4 w-24 sm:w-32 z-10">
        <FloralCornerCluster position="top-right" palette="crimson" />
      </div>
      <div className="pointer-events-none absolute -bottom-3 -left-4 w-24 sm:w-32 z-10">
        <FloralCornerCluster position="bottom-left" palette="crimson" />
      </div>

      <div className="relative z-20 mx-auto max-w-[540px]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="flex items-center justify-center gap-3 mb-7"
        >
          <span className="h-[1px] w-10 sm:w-14 bg-gradient-to-r from-transparent to-[#B68936]" />
          <h2 className="font-script text-4xl sm:text-[2.75rem] text-[#5A0B14] leading-none">
            Our Moments
          </h2>
          <span className="h-[1px] w-10 sm:w-14 bg-gradient-to-l from-transparent to-[#B68936]" />
        </motion.div>

        {/* 2-column vertical editorial portrait pairs, appearing one by one slowly on scroll */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5 items-start">
          {photos.map((photo, idx) => {
            const isRightCol = idx % 2 === 1;
            return (
              <motion.button
                key={photo.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                initial={{
                  opacity: 0,
                  y: 38,
                  scale: 0.96,
                  filter: "blur(3px)",
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  filter: "blur(0px)",
                }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.95,
                  delay: isRightCol ? 0.34 : 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                aria-label={`Perbesar foto ${idx + 1}`}
                className={`group relative w-full aspect-[2/3] overflow-hidden rounded-xl border-2 border-[#D4AF65] bg-[#43070D] shadow-[0_12px_28px_rgba(67,7,13,0.22)] focus:outline-none focus:ring-2 focus:ring-[#D4AF65] cursor-pointer ${
                  isRightCol ? "mt-5 sm:mt-8" : ""
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  style={{
                    objectPosition: photo.objectPosition || "50% 50%",
                  }}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-1.5 rounded-lg border border-[#F4DA9B]/30" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2A0408]/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-2.5">
                  <ZoomIn className="w-4 h-4 text-[#F4DA9B] shrink-0" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal with Zoom (without caption text) */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 bg-[#1B0306]/90 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md w-full rounded-2xl border-2 border-[#D4AF65] bg-[#43070D] p-2.5 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Tutup foto"
                className="absolute -top-3 -right-3 z-20 w-8 h-8 rounded-full border border-[#D4AF65] bg-[#650D16] text-[#F5E8D0] flex items-center justify-center shadow-lg hover:bg-[#82111D] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative overflow-hidden rounded-xl aspect-[2/3] bg-[#2B0408]">
                <img
                  src={photos[selectedIndex].src}
                  alt={photos[selectedIndex].alt}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="mt-2.5 flex items-center justify-between px-1">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Foto sebelumnya"
                  className="w-8 h-8 rounded-full border border-[#D4AF65]/60 bg-[#650D16] text-[#F5E8D0] flex items-center justify-center hover:bg-[#7A1320] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="font-ui text-xs text-[#F4DA9B]">
                  {selectedIndex + 1} / {photos.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Foto berikutnya"
                  className="w-8 h-8 rounded-full border border-[#D4AF65]/60 bg-[#650D16] text-[#F5E8D0] flex items-center justify-center hover:bg-[#7A1320] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
