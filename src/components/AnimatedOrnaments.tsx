"use client";

import React from "react";
import { motion } from "framer-motion";

/**
 * Gold particles drifting gently to give a living video-like atmosphere.
 */
export function GoldSparkles({ count = 16 }: { count?: number }) {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${((i * 37 + 11) % 92) + 4}%`,
    top: `${((i * 53 + 7) % 86) + 6}%`,
    size: (i % 3) * 2 + 3,
    delay: (i % 6) * 0.85,
    duration: 4.5 + (i % 4) * 1.1,
  }));

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background:
              "radial-gradient(circle, #FFF3C4 0%, #D4AF65 55%, transparent 100%)",
            boxShadow: "0 0 8px rgba(212, 175, 101, 0.7)",
            animation: `goldSparkle ${p.duration}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

/**
 * Hanging gold filigree garlands swaying softly at the top corners.
 */
export function HangingGoldGarland({
  side = "left",
}: {
  side?: "left" | "right";
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute top-0 z-10 w-24 sm:w-32 ${
        side === "left" ? "left-0" : "right-0 -scale-x-100"
      }`}
    >
      <svg
        viewBox="0 0 140 160"
        className="w-full h-auto animate-sway-gentle drop-shadow-[0_4px_10px_rgba(0,0,0,0.4)]"
        fill="none"
      >
        <defs>
          <linearGradient id={`goldGarland-${side}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F6E1A8" />
            <stop offset="50%" stopColor="#D4AF65" />
            <stop offset="100%" stopColor="#9A6F28" />
          </linearGradient>
        </defs>
        <path
          d="M0 0 C35 28, 85 18, 128 0"
          stroke={`url(#goldGarland-${side})`}
          strokeWidth="2.5"
        />
        <path
          d="M0 14 C34 45, 70 35, 104 8"
          stroke={`url(#goldGarland-${side})`}
          strokeWidth="1.4"
          strokeDasharray="3 3"
        />
        {/* Hanging strands */}
        {[
          { x: 24, len: 92, r: 5 },
          { x: 48, len: 118, r: 6 },
          { x: 74, len: 82, r: 4.5 },
          { x: 98, len: 62, r: 4 },
        ].map((strand, idx) => (
          <g key={idx}>
            <line
              x1={strand.x}
              y1="12"
              x2={strand.x}
              y2={strand.len}
              stroke={`url(#goldGarland-${side})`}
              strokeWidth="1.2"
            />
            <circle
              cx={strand.x}
              cy={strand.len * 0.45}
              r="2.4"
              fill="#F3DCA1"
            />
            <circle
              cx={strand.x}
              cy={strand.len * 0.72}
              r="2.4"
              fill="#D4AF65"
            />
            <path
              d={`M${strand.x} ${strand.len} l${strand.r} ${strand.r * 1.4} l-${strand.r} ${strand.r * 1.6} l-${strand.r} -${strand.r * 1.6} Z`}
              fill={`url(#goldGarland-${side})`}
            />
          </g>
        ))}
        {/* Corner Javanese/Palembang scroll */}
        <path
          d="M0 28 C28 32, 36 58, 16 74 C6 82, 24 96, 10 112"
          stroke={`url(#goldGarland-${side})`}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/**
 * Top Royal Gunungan Crest with Emerald Jewel (matches the Opening Arch apex).
 */
export function RoyalCrownCrest() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none flex justify-center -mb-3 relative z-20"
    >
      <svg
        viewBox="0 0 240 84"
        className="w-44 sm:w-52 h-auto drop-shadow-[0_4px_12px_rgba(0,0,0,0.45)]"
        fill="none"
      >
        <defs>
          <linearGradient id="crestGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FCE7AC" />
            <stop offset="50%" stopColor="#D4AF65" />
            <stop offset="100%" stopColor="#8F6522" />
          </linearGradient>
          <radialGradient id="emeraldGem" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#26B98E" />
            <stop offset="60%" stopColor="#064D3B" />
            <stop offset="100%" stopColor="#02251B" />
          </radialGradient>
        </defs>
        {/* Outer gold filigree crown arch */}
        <path
          d="M22 76 C56 64, 88 40, 120 12 C152 40, 184 64, 218 76 C188 70, 152 68, 120 68 C88 68, 52 70, 22 76 Z"
          fill="url(#crestGold)"
          stroke="#5A0B14"
          strokeWidth="1.2"
        />
        {/* Inner filigree loops */}
        <path
          d="M46 72 C74 58, 96 42, 120 22 C144 42, 166 58, 194 72"
          stroke="#FFF1C2"
          strokeWidth="1.2"
          fill="none"
        />
        <path
          d="M72 68 C84 52, 92 52, 100 66 M168 68 C156 52, 148 52, 140 66"
          stroke="#5A0B14"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Crown peak & Emerald Jewel */}
        <circle cx="120" cy="10" r="4" fill="#FCE7AC" />
        <ellipse
          cx="120"
          cy="46"
          rx="10"
          ry="14"
          fill="url(#emeraldGem)"
          stroke="#FCE7AC"
          strokeWidth="2.2"
        />
        <ellipse cx="117" cy="41" rx="2.5" ry="4" fill="#8BF5D1" opacity="0.55" />
      </svg>
    </div>
  );
}

/**
 * Iconic Palembang Ampera Bridge ornament.
 */
export function AmperaBridgeOrnament({
  className = "",
  variant = "hero",
}: {
  className?: string;
  variant?: "hero" | "light";
}) {
  const towerColor = variant === "hero" ? "#9D1F28" : "#8D252C";
  const accentColor = variant === "hero" ? "#D4AF65" : "#C9A24A";

  return (
    <svg
      viewBox="0 0 220 200"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      {/* Drifting river mist clouds behind bridge */}
      <g className="animate-cloud-drift" opacity="0.55">
        <ellipse cx="75" cy="48" rx="52" ry="16" fill="#F5E8D0" />
        <ellipse cx="135" cy="64" rx="44" ry="13" fill="#F5E8D0" />
      </g>
      {/* Left main tower */}
      <rect x="44" y="34" width="22" height="122" rx="2" fill={towerColor} />
      <rect x="49" y="44" width="12" height="22" fill="#F5E8D0" opacity="0.45" />
      <rect x="49" y="74" width="12" height="26" fill="#F5E8D0" opacity="0.35" />
      <path d="M40 34 L55 20 L70 34 Z" fill={towerColor} />
      <rect x="43" y="34" width="24" height="4" fill={accentColor} />

      {/* Right main tower */}
      <rect x="128" y="50" width="18" height="106" rx="2" fill={towerColor} />
      <rect x="132" y="58" width="10" height="18" fill="#F5E8D0" opacity="0.45" />
      <rect x="132" y="84" width="10" height="20" fill="#F5E8D0" opacity="0.35" />
      <path d="M124 50 L137 38 L150 50 Z" fill={towerColor} />
      <rect x="127" y="50" width="20" height="3.5" fill={accentColor} />

      {/* Upper horizontal connecting beam */}
      <rect x="44" y="44" width="102" height="7" fill={towerColor} />
      <rect x="44" y="44" width="102" height="2" fill={accentColor} />

      {/* Suspension cables */}
      <path
        d="M8 122 L48 48 M18 122 L48 64 M66 48 L128 118 M66 64 L128 54 M146 56 L208 124"
        stroke={towerColor}
        strokeWidth="1.6"
        opacity="0.85"
      />

      {/* Road deck & bridge piers */}
      <rect x="0" y="122" width="220" height="10" fill="#650D16" />
      <rect x="0" y="122" width="220" height="2.5" fill={accentColor} />
      <rect x="38" y="132" width="34" height="34" fill="#43070D" opacity="0.8" />
      <rect x="122" y="132" width="28" height="34" fill="#43070D" opacity="0.7" />
      {/* Musi river shimmer */}
      <path
        d="M12 172 Q70 166 130 173 T212 170"
        stroke={accentColor}
        strokeWidth="1.5"
        opacity="0.4"
      />
    </svg>
  );
}

/**
 * Javanese Wayang Kulit Gunungan carved ornament.
 */
export function WayangGununganOrnament({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 180 240"
      className={`${className} animate-carving-float`}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="gununganGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D4AF65" />
          <stop offset="55%" stopColor="#9A6D2A" />
          <stop offset="100%" stopColor="#5C3612" />
        </linearGradient>
      </defs>
      {/* Outer Gunungan leaf silhouette */}
      <path
        d="M90 10 C122 65, 160 118, 162 178 C162 204, 134 224, 90 228 C46 224, 18 204, 18 178 C20 118, 58 65, 90 10 Z"
        fill="url(#gununganGrad)"
        stroke="#4B280A"
        strokeWidth="2.5"
      />
      {/* Inner carved frame */}
      <path
        d="M90 26 C116 74, 144 120, 146 174 C146 196, 124 210, 90 214 C56 210, 34 196, 34 174 C36 120, 64 74, 90 26 Z"
        stroke="#F6E1A8"
        strokeWidth="1.3"
        strokeDasharray="4 2"
      />
      {/* Tree of Life (Kalpataru) central trunk & branches */}
      <path
        d="M90 212 L90 54"
        stroke="#3F1D06"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {[
        { y: 78, w: 22 },
        { y: 102, w: 34 },
        { y: 128, w: 42 },
        { y: 154, w: 44 },
      ].map((b, i) => (
        <g key={i}>
          <path
            d={`M90 ${b.y} Q${90 - b.w * 0.5} ${b.y - 14} ${90 - b.w} ${b.y - 4}`}
            stroke="#3F1D06"
            strokeWidth="2.2"
            fill="none"
          />
          <path
            d={`M90 ${b.y} Q${90 + b.w * 0.5} ${b.y - 14} ${90 + b.w} ${b.y - 4}`}
            stroke="#3F1D06"
            strokeWidth="2.2"
            fill="none"
          />
          <circle cx={90 - b.w} cy={b.y - 4} r="3.5" fill="#F3D88C" />
          <circle cx={90 + b.w} cy={b.y - 4} r="3.5" fill="#F3D88C" />
        </g>
      ))}
      {/* Traditional Javanese gate at base */}
      <rect
        x="68"
        y="174"
        width="44"
        height="34"
        rx="2"
        fill="#4A250B"
        stroke="#F3D88C"
        strokeWidth="1.4"
      />
      <path d="M80 208 L80 184 L90 178 L100 184 L100 208" fill="#D4AF65" />
    </svg>
  );
}

/**
 * Red Roses + Emerald Leaves Floral Cluster (for Cover, Gallery, Closing).
 */
export function FloralCornerCluster({
  position = "bottom-left",
  palette = "crimson",
}: {
  position?: "bottom-left" | "bottom-right" | "top-right" | "top-left";
  palette?: "crimson" | "gold";
}) {
  const flipClass =
    position === "bottom-right"
      ? "-scale-x-100"
      : position === "top-right"
      ? "-scale-x-100 -scale-y-100"
      : position === "top-left"
      ? "-scale-y-100"
      : "";

  const flowerMain = palette === "crimson" ? "#8E1622" : "#D4AF65";
  const flowerMid = palette === "crimson" ? "#B52432" : "#E8CA82";
  const flowerCore = palette === "crimson" ? "#5A0B14" : "#9E7328";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${flipClass}`}
    >
      <svg
        viewBox="0 0 180 160"
        className="w-full h-auto animate-flower-breeze drop-shadow-[0_6px_12px_rgba(0,0,0,0.35)]"
        fill="none"
      >
        {/* Emerald leaves */}
        <g className="animate-leaf-bob">
          <path
            d="M12 148 C8 106, 26 70, 58 48 C48 84, 34 118, 12 148 Z"
            fill="#064D3B"
            stroke="#D4AF65"
            strokeWidth="0.9"
          />
          <path
            d="M28 152 C42 114, 72 92, 114 84 C92 118, 64 138, 28 152 Z"
            fill="#0A664E"
            stroke="#D4AF65"
            strokeWidth="0.9"
          />
          <path
            d="M6 122 C2 88, 12 52, 34 24 C32 58, 22 92, 6 122 Z"
            fill="#043A2C"
            stroke="#D4AF65"
            strokeWidth="0.8"
          />
          <path
            d="M54 154 C76 132, 110 124, 146 128 C118 144, 86 154, 54 154 Z"
            fill="#064D3B"
            stroke="#D4AF65"
            strokeWidth="0.8"
          />
        </g>

        {/* Main large rose */}
        <g transform="translate(46, 112)">
          <circle cx="0" cy="0" r="26" fill={flowerMain} stroke="#F3DCA1" strokeWidth="1" />
          <circle cx="-4" cy="-3" r="19" fill={flowerMid} />
          <path
            d="M-12 -6 C-4 -18, 14 -14, 12 2 C10 14, -10 16, -14 4 C-16 -2, -8 -10, 2 -8 C8 -6, 6 6, -2 6"
            stroke={flowerCore}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>

        {/* Secondary rose */}
        <g transform="translate(88, 128)">
          <circle cx="0" cy="0" r="18" fill={flowerMain} stroke="#F3DCA1" strokeWidth="0.9" />
          <circle cx="-2" cy="-2" r="12" fill={flowerMid} />
          <circle cx="0" cy="0" r="5" fill={flowerCore} />
        </g>

        {/* Upper rose bud */}
        <g transform="translate(32, 74)">
          <circle cx="0" cy="0" r="14" fill={flowerMain} stroke="#F3DCA1" strokeWidth="0.8" />
          <circle cx="0" cy="-1" r="8" fill={flowerMid} />
          <circle cx="0" cy="0" r="3.5" fill={flowerCore} />
        </g>

        {/* Gold berries/accent */}
        <circle cx="72" cy="94" r="3.5" fill="#F0D696" />
        <circle cx="114" cy="112" r="3" fill="#D4AF65" />
        <circle cx="24" cy="48" r="2.8" fill="#F0D696" />
      </svg>
    </div>
  );
}

/**
 * Decorative Gold Section Heading with Left & Right Traditional Filigree.
 */
export function SectionHeading({
  title,
  theme = "dark",
}: {
  title: string;
  theme?: "dark" | "light";
}) {
  const textColor = theme === "dark" ? "text-[#F5E8D0]" : "text-[#5A0B14]";
  const ornamentColor = theme === "dark" ? "#D4AF65" : "#B68936";

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="flex items-center justify-center gap-2 sm:gap-3 px-2 mb-6"
    >
      <svg
        viewBox="0 0 60 18"
        className="w-8 sm:w-12 h-auto shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M2 9 H42 M46 9 L52 4 L58 9 L52 14 Z M32 9 C26 3, 18 3, 14 9 C18 15, 26 15, 32 9 Z"
          stroke={ornamentColor}
          strokeWidth="1.4"
        />
      </svg>
      <h2
        className={`font-display text-center text-base sm:text-xl tracking-[0.14em] uppercase font-semibold ${textColor}`}
      >
        {title}
      </h2>
      <svg
        viewBox="0 0 60 18"
        className="w-8 sm:w-12 h-auto shrink-0 -scale-x-100"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M2 9 H42 M46 9 L52 4 L58 9 L52 14 Z M32 9 C26 3, 18 3, 14 9 C18 15, 26 15, 32 9 Z"
          stroke={ornamentColor}
          strokeWidth="1.4"
        />
      </svg>
    </motion.div>
  );
}

/**
 * Gold Ornamental Divider between sections (carved Palembang/Java border).
 */
export function GoldSectionSeparator({
  variant = "arch",
}: {
  variant?: "arch" | "line";
}) {
  if (variant === "line") {
    return (
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.85, ease: "easeOut" }}
        className="w-full py-1 flex items-center justify-center bg-gradient-to-r from-[#43070D] via-[#D4AF65] to-[#43070D] h-[3px]"
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative w-full h-9 sm:h-11 overflow-hidden flex items-center justify-center bg-[#43070D] border-y border-[#D4AF65]/60"
    >
      <svg
        viewBox="0 0 480 44"
        className="w-full h-full object-cover"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id="sepGold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8C621F" />
            <stop offset="50%" stopColor="#F4DA9B" />
            <stop offset="100%" stopColor="#8C621F" />
          </linearGradient>
        </defs>
        <path
          d="M0 44 C80 8, 160 8, 240 24 C320 8, 400 8, 480 44 L480 44 L0 44 Z"
          fill="#064D3B"
          opacity="0.7"
        />
        <path
          d="M0 40 Q60 10 120 28 T240 22 T360 28 T480 40"
          stroke="url(#sepGold)"
          strokeWidth="2.5"
          fill="none"
        />
        <circle cx="240" cy="22" r="7" fill="url(#sepGold)" />
        <circle cx="240" cy="22" r="3" fill="#064D3B" />
      </svg>
    </div>
  );
}
