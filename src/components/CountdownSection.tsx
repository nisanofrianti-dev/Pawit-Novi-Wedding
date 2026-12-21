"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { weddingConfig } from "@/data/wedding";
import { GoldSparkles } from "./AnimatedOrnaments";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function calculateTimeLeft(targetIso: string): TimeLeft {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(weddingConfig.eventTargetIso)
  );

  useEffect(() => {
    const update = () => {
      const next = calculateTimeLeft(weddingConfig.eventTargetIso);
      setTimeLeft(next);
      return next.isPast;
    };

    if (update()) return;

    const timer = window.setInterval(() => {
      const done = update();
      if (done) {
        window.clearInterval(timer);
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const blocks = [
    { label: "Hari", value: timeLeft.days },
    { label: "Jam", value: timeLeft.hours },
    { label: "Menit", value: timeLeft.minutes },
    { label: "Detik", value: timeLeft.seconds },
  ];

  return (
    <section
      id="countdown"
      className="relative overflow-hidden pattern-emerald-songket border-y-2 border-[#D4AF65] py-9 sm:py-11 px-4 text-center"
    >
      <GoldSparkles count={12} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.75, ease: "easeOut" }}
        className="relative z-10 mx-auto max-w-[440px]"
      >
        <h2 className="font-script text-3xl sm:text-4xl text-[#F5E8D0] drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)]">
          Menuju Hari Bahagia
        </h2>

        <div className="mt-5 grid grid-cols-4 gap-2 sm:gap-3.5 max-w-[360px] mx-auto">
          {blocks.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.88 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="rounded-xl border border-[#F5E8D0]/80 bg-gradient-to-b from-[#F4DA9B] via-[#D4AF65] to-[#B68632] py-2.5 sm:py-3 px-1 shadow-[0_8px_20px_rgba(0,0,0,0.35)]"
            >
              <span className="block font-display text-xl sm:text-3xl font-bold text-[#43070D] leading-none tabular-nums">
                {String(item.value).padStart(2, "0")}
              </span>
              <span className="mt-1 block font-ui text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[#5A0B14]">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>

        <p className="mt-4 font-serif-body text-sm sm:text-base tracking-wide text-[#F5E8D0]/95">
          {timeLeft.isPast
            ? "Hari Bahagia Telah Tiba — Terima Kasih Atas Doa Restu Anda"
            : weddingConfig.eventDateDisplay}
        </p>
      </motion.div>
    </section>
  );
}
