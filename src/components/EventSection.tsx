"use client";

import React from "react";
import { motion } from "framer-motion";
import { CalendarPlus, MapPin } from "lucide-react";
import { weddingConfig } from "@/data/wedding";
import { buildGoogleCalendarUrl, downloadIcsCalendar } from "@/lib/calendar";
import { GoldSparkles, SectionHeading } from "./AnimatedOrnaments";

function EventOrnamentIcon({ type }: { type: "akad" | "resepsi" }) {
  if (type === "akad") {
    return (
      <svg
        viewBox="0 0 64 56"
        className="w-12 h-11 mx-auto text-[#B68936]"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M12 48 V26 C12 16, 22 10, 32 8 C42 10, 52 16, 52 26 V48"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <path
          d="M22 48 V30 C22 23, 27 19, 32 18 C37 19, 42 23, 42 30 V48"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path d="M6 48 H58" stroke="currentColor" strokeWidth="2.4" />
        <circle cx="32" cy="5" r="2.5" fill="#D4AF65" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 64 56"
      className="w-12 h-11 mx-auto text-[#B68936]"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 46 C10 26, 20 12, 32 10 C44 12, 54 26, 56 46"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <path
        d="M18 46 V28 C18 21, 24 16, 32 16 C40 16, 46 21, 46 28 V46"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeDasharray="3 2"
      />
      <path d="M6 46 H58" stroke="currentColor" strokeWidth="2.4" />
      <circle cx="32" cy="10" r="3" fill="#064D3B" stroke="#D4AF65" strokeWidth="1.5" />
    </svg>
  );
}

export function EventSection() {
  return (
    <section
      id="events"
      className="relative overflow-hidden pattern-songket-maroon py-10 sm:py-14 px-4 sm:px-6"
    >
      <GoldSparkles count={10} />

      <div className="relative z-10 mx-auto max-w-[460px]">
        <SectionHeading title="Acara Pernikahan" theme="dark" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {weddingConfig.events.map((event, idx) => (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: idx * 0.18, ease: "easeOut" }}
              className="relative royal-gold-card rounded-2xl p-5 text-center flex flex-col justify-between"
            >
              <div className="pointer-events-none absolute inset-1.5 rounded-xl border border-[#D4AF65]/55" />

              <div className="relative z-10">
                <EventOrnamentIcon type={event.id} />

                <h3 className="mt-2 min-h-[2.75rem] flex items-center justify-center font-display text-sm sm:text-base font-bold tracking-[0.14em] text-[#5A0B14]">
                  {event.title}
                </h3>

                <div className="my-2 h-[1px] w-16 mx-auto bg-gradient-to-r from-transparent via-[#D4AF65] to-transparent" />

                <p className="font-serif-body font-semibold text-sm sm:text-base text-[#43070D]">
                  {event.dateLabel}
                </p>
                <p className="font-ui text-xs text-[#6E3B2B] mt-0.5">
                  {event.timeLabel}
                </p>

                <div className="mt-3 pt-2.5 border-t border-[#D4AF65]/35">
                  <p className="font-ui text-[10px] uppercase tracking-wider text-[#8A5F1D] font-semibold">
                    Tempat
                  </p>
                  <p className="font-serif-body font-semibold text-sm text-[#43070D] mt-0.5">
                    {event.venueName}
                  </p>
                  <p className="font-ui text-[11px] text-[#5A2D28] mt-1 leading-relaxed">
                    {event.address}
                  </p>
                </div>
              </div>

              <div className="relative z-10 mt-4 flex flex-col gap-2">
                <a
                  href={buildGoogleCalendarUrl(event)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    // Also trigger .ics download as backup for iOS/local calendar apps
                    if (e.metaKey || e.ctrlKey) return;
                    downloadIcsCalendar(event);
                  }}
                  className="gold-gradient-btn inline-flex items-center justify-center gap-1.5 rounded-full px-3.5 py-2 font-ui text-xs font-semibold text-[#43070D] hover:brightness-105 active:scale-95 transition"
                >
                  <CalendarPlus className="w-3.5 h-3.5" />
                  <span>Simpan ke Kalender</span>
                </a>

                <a
                  href={event.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#B68936] bg-[#FFF8EB] px-3.5 py-1.5 font-ui text-xs font-semibold text-[#5A0B14] hover:bg-[#F5E8D0] active:scale-95 transition"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#064D3B]" />
                  <span>Google Maps</span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
