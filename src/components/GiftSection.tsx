"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Gift, Landmark } from "lucide-react";
import { weddingConfig } from "@/data/wedding";
import { GoldSparkles, SectionHeading } from "./AnimatedOrnaments";

export function GiftSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2200);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2200);
    }
  };

  return (
    <section
      id="gift"
      className="relative overflow-hidden pattern-songket-maroon py-10 sm:py-14 px-4 sm:px-6"
    >
      <GoldSparkles count={10} />

      <div className="relative z-10 mx-auto max-w-[460px]">
        <SectionHeading title="Kado Digital / Amplop" theme="dark" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {weddingConfig.gifts.bankAccounts.map((bank, idx) => {
            const isCopied = copiedId === bank.id;
            return (
              <motion.article
                key={bank.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: idx * 0.12 }}
                className="relative royal-gold-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between"
              >
                <div className="pointer-events-none absolute inset-1.5 rounded-xl border border-[#D4AF65]/50" />

                <div className="relative z-10 flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#064D3B] border border-[#D4AF65] flex items-center justify-center shrink-0 text-[#F4DA9B]">
                    <Landmark className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-xs sm:text-sm font-bold text-[#5A0B14]">
                      Rekening {bank.bankName}
                    </h3>
                    <p className="mt-1 font-ui text-sm font-bold tracking-wide text-[#43070D] break-all">
                      {bank.accountNumber}
                    </p>
                    <p className="font-serif-body text-sm text-[#5A2D28]">
                      {bank.accountHolder}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(bank.id, bank.accountNumber)}
                  className="gold-gradient-btn relative z-10 mt-4 w-full inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 font-ui text-xs font-semibold text-[#43070D] hover:brightness-105 active:scale-95 transition cursor-pointer"
                >
                  {isCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#064D3B]" />
                      <span>Nomor Rekening Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Salin Rekening</span>
                    </>
                  )}
                </button>
              </motion.article>
            );
          })}

          {/* Shipping Gift Address Card */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="relative royal-gold-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between"
          >
            <div className="pointer-events-none absolute inset-1.5 rounded-xl border border-[#D4AF65]/50" />

            <div className="relative z-10 flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#650D16] border border-[#D4AF65] flex items-center justify-center shrink-0 text-[#F4DA9B]">
                <Gift className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-xs sm:text-sm font-bold text-[#5A0B14]">
                  {weddingConfig.gifts.shippingGift.title}
                </h3>
                <p className="mt-1 font-serif-body font-semibold text-xs sm:text-sm text-[#43070D]">
                  {weddingConfig.gifts.shippingGift.recipientName}
                </p>
                <p className="font-ui text-[11px] text-[#5A2D28] leading-relaxed mt-0.5 break-words">
                  {weddingConfig.gifts.shippingGift.address}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                handleCopy(
                  "shipping-address",
                  `${weddingConfig.gifts.shippingGift.recipientName} — ${weddingConfig.gifts.shippingGift.address}`
                )
              }
              className="gold-gradient-btn relative z-10 mt-4 w-full inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 font-ui text-xs font-semibold text-[#43070D] hover:brightness-105 active:scale-95 transition cursor-pointer"
            >
              {copiedId === "shipping-address" ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#064D3B]" />
                  <span>Alamat Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Salin Alamat</span>
                </>
              )}
            </button>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
