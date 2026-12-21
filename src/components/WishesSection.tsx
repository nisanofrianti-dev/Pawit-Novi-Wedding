"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart, MessageSquareHeart } from "lucide-react";
import { weddingConfig, type WishItem } from "@/data/wedding";
import { SectionHeading } from "./AnimatedOrnaments";

interface WishesSectionProps {
  guestId: string | null;
  defaultGuestName: string;
  onGuestResolved?: (id: string) => void;
}

const LOCAL_WISHES_KEY = "pawit_novi_wishes";

export function WishesSection({
  guestId,
  defaultGuestName,
  onGuestResolved,
}: WishesSectionProps) {
  const [senderName, setSenderName] = useState(
    defaultGuestName !== "Tamu Undangan" ? defaultGuestName : ""
  );
  const [message, setMessage] = useState("");
  const [wishes, setWishes] = useState<WishItem[]>(weddingConfig.initialWishes);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (defaultGuestName !== "Tamu Undangan" && !senderName) {
      setSenderName(defaultGuestName);
    }
  }, [defaultGuestName, senderName]);

  useEffect(() => {
    let active = true;

    async function loadWishes() {
      try {
        const res = await fetch("/api/rsvp", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (data?.configured && active) {
            setWishes(
              Array.isArray(data.wishes) && data.wishes.length > 0
                ? data.wishes
                : weddingConfig.initialWishes
            );
            return;
          }
        }
      } catch {
        // Fallback to localStorage below
      }

      if (typeof window !== "undefined" && active) {
        try {
          const savedRaw = window.localStorage.getItem(LOCAL_WISHES_KEY);
          if (savedRaw) {
            const saved = JSON.parse(savedRaw) as WishItem[];
            setWishes([...saved, ...weddingConfig.initialWishes]);
          }
        } catch {
          // ignore localStorage read failure
        }
      }
    }

    loadWishes();
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const trimmedName = senderName.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedMessage) {
      setFeedback("Mohon isi nama dan ucapan doa restu Anda.");
      return;
    }

    setSubmitting(true);
    const optimisticWish: WishItem = {
      id: `local-${Date.now()}`,
      sender_name: trimmedName,
      message: trimmedMessage,
      created_at: new Date().toISOString(),
    };

    try {
      const response = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "wish",
          guestId,
          guestName: trimmedName,
          message: trimmedMessage,
        }),
      });

      const result = await response.json();

      if (response.status === 503 && result?.configured === false) {
        setWishes((prev) => [optimisticWish, ...prev]);
        if (typeof window !== "undefined") {
          const savedRaw = window.localStorage.getItem(LOCAL_WISHES_KEY);
          const saved = savedRaw ? (JSON.parse(savedRaw) as WishItem[]) : [];
          saved.unshift(optimisticWish);
          window.localStorage.setItem(LOCAL_WISHES_KEY, JSON.stringify(saved));
        }
      } else if (!response.ok) {
        throw new Error(result?.error || "Gagal menyimpan ucapan");
      } else {
        if (result?.guest?.id) {
          onGuestResolved?.(result.guest.id);
        }
        if (result?.wish) {
          setWishes((prev) => {
            const withoutDup = prev.filter((w) => w.id !== result.wish.id);
            return [result.wish, ...withoutDup];
          });
        }
      }

      setMessage("");
      setFeedback("Terima kasih atas doa dan ucapan hangat Anda!");
    } catch {
      setFeedback("Gagal mengirim ucapan. Silakan coba kembali.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="wishes"
      className="relative overflow-hidden pattern-ivory-parchment pt-6 pb-12 sm:pb-16 px-4 sm:px-6"
    >
      <div className="relative z-10 mx-auto max-w-[460px]">
        <SectionHeading title="Ucapan & Doa Restu" theme="light" />

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="royal-gold-card rounded-2xl p-5 sm:p-6 space-y-3.5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="wish-name"
                className="block font-ui text-xs font-semibold text-[#5A0B14] mb-1"
              >
                Nama
              </label>
              <input
                id="wish-name"
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Nama Anda"
                maxLength={60}
                className="w-full rounded-xl border border-[#D4AF65] bg-white/95 px-3 py-2 font-ui text-sm text-[#43070D] placeholder:text-[#9A7A6E] focus:outline-none focus:ring-2 focus:ring-[#064D3B]"
              />
            </div>

            <div>
              <label
                htmlFor="wish-message"
                className="block font-ui text-xs font-semibold text-[#5A0B14] mb-1"
              >
                Ucapan &amp; Doa Restu
              </label>
              <textarea
                id="wish-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tuliskan doa dan ucapan..."
                maxLength={320}
                className="w-full rounded-xl border border-[#D4AF65] bg-white/95 px-3 py-2 font-ui text-sm text-[#43070D] placeholder:text-[#9A7A6E] focus:outline-none focus:ring-2 focus:ring-[#064D3B] resize-none"
              />
            </div>
          </div>

          {feedback && (
            <p className="text-center font-ui text-xs text-[#064D3B] font-medium">
              {feedback}
            </p>
          )}

          <div className="text-center pt-1">
            <button
              type="submit"
              disabled={submitting}
              className="emerald-royal-btn inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 font-ui text-xs sm:text-sm font-semibold text-[#F5E8D0] hover:brightness-110 active:scale-95 disabled:opacity-60 transition cursor-pointer"
            >
              <MessageSquareHeart className="w-4 h-4 text-[#F0D696]" />
              <span>{submitting ? "Mengirim..." : "Kirim Ucapan"}</span>
            </button>
          </div>
        </motion.form>

        {/* Guest Wishes List (2 columns matching reference) */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[340px] overflow-y-auto pr-0.5">
          {wishes.map((wish, idx) => (
            <motion.article
              key={wish.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: Math.min(idx * 0.08, 0.35) }}
              className="rounded-xl border border-[#D4AF65]/80 bg-[#FFF9ED] p-3.5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <h3 className="font-display text-xs font-bold text-[#5A0B14] truncate">
                  {wish.sender_name}
                </h3>
                <Heart className="w-3.5 h-3.5 text-[#8E1622] shrink-0 fill-[#8E1622]/20" />
              </div>
              <p className="font-serif-body text-sm text-[#43070D] leading-snug break-words">
                {wish.message}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
