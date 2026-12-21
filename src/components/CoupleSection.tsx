"use client";

import React from "react";
import { weddingConfig } from "@/data/wedding";
import {
  AmperaBridgeOrnament,
  SectionHeading,
  WayangGununganOrnament,
} from "./AnimatedOrnaments";
import { BrideGroomCard } from "./BrideGroomCard";

export function CoupleSection() {
  const { groom, bride } = weddingConfig.couple;

  return (
    <section
      id="couple"
      className="relative overflow-hidden pattern-ivory-parchment py-12 sm:py-16 px-4 sm:px-6"
    >
      {/* Subtle Cultural Silhouettes: Wayang Gunungan Left, Ampera Bridge Right */}
      <div className="pointer-events-none absolute -left-8 bottom-2 w-28 sm:w-36 opacity-25">
        <WayangGununganOrnament className="w-full h-auto" />
      </div>
      <div className="pointer-events-none absolute -right-6 bottom-2 w-32 sm:w-40 opacity-25">
        <AmperaBridgeOrnament className="w-full h-auto" variant="light" />
      </div>

      <div className="relative z-10 mx-auto max-w-[600px]">
        <SectionHeading title="The Bride & The Groom" theme="light" />

        {/* Vertical Stack on Mobile, Side-by-Side on Desktop (md+) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 md:gap-5 items-stretch">
          {/* Profil Pengantin Perempuan (The Bride) */}
          <BrideGroomCard
            person={bride}
            variant="bride"
            delay={0.05}
            initialDelayMs={0}
          />

          {/* Profil Pengantin Laki-Laki (The Groom) */}
          <BrideGroomCard
            person={groom}
            variant="groom"
            delay={0.18}
            initialDelayMs={1600}
          />
        </div>
      </div>
    </section>
  );
}
