"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Send } from "lucide-react";
import { SectionHeading } from "./AnimatedOrnaments";

interface RSVPSectionProps {
  guestId: string | null;
  defaultGuestName: string;
  onGuestResolved?: (id: string) => void;
}

const LOCAL_RSVP_KEY = "pawit_novi_rsvp_entries";

export function RSVPSection({
  guestId,
  defaultGuestName,
  onGuestResolved,
}: RSVPSectionProps) {
  const [name, setName] = useState(
    defaultGuestName !== "Tamu Undangan" ? defaultGuestName : ""
  );
  const [attendance, setAttendance] = useState<"hadir" | "tidak_hadir">("hadir");
  const [guestCount, setGuestCount] = useState<number>(1);
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (defaultGuestName !== "Tamu Undangan" && !name) {
      setName(defaultGuestName);
    }
  }, [defaultGuestName, name]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    const trimmedName = name.trim();
    if (!trimmedName) {
      setErrorMessage("Mohon isi nama lengkap Anda terlebih dahulu.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "rsvp",
          guestId,
          guestName: trimmedName,
          attendance,
          count: attendance === "hadir" ? guestCount : 1,
        }),
      });

      const result = await response.json();

      if (response.status === 503 && result?.configured === false) {
        if (typeof window !== "undefined") {
          const existingRaw = window.localStorage.getItem(LOCAL_RSVP_KEY);
          const existing = existingRaw ? JSON.parse(existingRaw) : [];
          existing.unshift({
            guest_id: guestId,
            guest_name: trimmedName,
            attendance,
            count: attendance === "hadir" ? guestCount : 1,
            created_at: new Date().toISOString(),
          });
          window.localStorage.setItem(LOCAL_RSVP_KEY, JSON.stringify(existing));
        }
      } else if (!response.ok) {
        throw new Error(result?.error || "Gagal menyimpan RSVP");
      } else if (result?.guest?.id) {
        onGuestResolved?.(result.guest.id);
      }

      setStatusMessage(
        attendance === "hadir"
          ? `Terima kasih, ${trimmedName}! Konfirmasi kehadiran (${guestCount} tamu) berhasil dikirim.`
          : `Terima kasih, ${trimmedName}. Konfirmasi Anda telah kami catat.`
      );
    } catch {
      setErrorMessage(
        "Maaf, terjadi kendala saat menyimpan konfirmasi. Silakan coba lagi."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="rsvp"
      className="relative overflow-hidden pattern-ivory-parchment pt-10 sm:pt-14 pb-6 px-4 sm:px-6"
    >
      <div className="relative z-10 mx-auto max-w-[460px]">
        <SectionHeading title="Konfirmasi Kehadiran (RSVP)" theme="light" />

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="royal-gold-card rounded-2xl p-5 sm:p-6 space-y-4"
        >
          <div>
            <label
              htmlFor="rsvp-name"
              className="block font-ui text-xs font-semibold text-[#5A0B14] mb-1.5"
            >
              Nama Lengkap
            </label>
            <input
              id="rsvp-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Masukkan nama lengkap Anda"
              maxLength={80}
              className="w-full rounded-xl border border-[#D4AF65] bg-white/95 px-3.5 py-2.5 font-ui text-sm text-[#43070D] placeholder:text-[#9A7A6E] focus:outline-none focus:ring-2 focus:ring-[#064D3B]"
            />
          </div>

          <div>
            <span className="block font-ui text-xs font-semibold text-[#5A0B14] mb-1.5">
              Konfirmasi Kehadiran
            </span>
            <div className="flex items-center gap-4">
              <label className="inline-flex items-center gap-2 cursor-pointer font-ui text-sm text-[#43070D]">
                <input
                  type="radio"
                  name="attendance"
                  value="hadir"
                  checked={attendance === "hadir"}
                  onChange={() => setAttendance("hadir")}
                  className="accent-[#064D3B] w-4 h-4"
                />
                <span>Hadir</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer font-ui text-sm text-[#43070D]">
                <input
                  type="radio"
                  name="attendance"
                  value="tidak_hadir"
                  checked={attendance === "tidak_hadir"}
                  onChange={() => setAttendance("tidak_hadir")}
                  className="accent-[#650D16] w-4 h-4"
                />
                <span>Tidak Hadir</span>
              </label>
            </div>
          </div>

          {attendance === "hadir" && (
            <div>
              <label
                htmlFor="rsvp-count"
                className="block font-ui text-xs font-semibold text-[#5A0B14] mb-1.5"
              >
                Jumlah Tamu
              </label>
              <select
                id="rsvp-count"
                value={guestCount}
                onChange={(e) => setGuestCount(Number(e.target.value))}
                className="w-full rounded-xl border border-[#D4AF65] bg-white/95 px-3.5 py-2.5 font-ui text-sm text-[#43070D] focus:outline-none focus:ring-2 focus:ring-[#064D3B]"
              >
                {[1, 2, 3, 4, 5].map((num) => (
                  <option key={num} value={num}>
                    {num} Orang
                  </option>
                ))}
              </select>
            </div>
          )}

          {errorMessage && (
            <p className="rounded-lg bg-[#650D16]/10 border border-[#650D16]/30 px-3 py-2 font-ui text-xs text-[#650D16]">
              {errorMessage}
            </p>
          )}

          {statusMessage && (
            <div className="flex items-start gap-2 rounded-lg bg-[#064D3B]/10 border border-[#064D3B]/35 px-3 py-2.5 font-ui text-xs text-[#064D3B]">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{statusMessage}</span>
            </div>
          )}

          <div className="pt-1 text-center">
            <button
              type="submit"
              disabled={submitting}
              className="emerald-royal-btn inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 font-ui text-xs sm:text-sm font-semibold text-[#F5E8D0] hover:brightness-110 active:scale-95 disabled:opacity-60 transition cursor-pointer"
            >
              <Send className="w-3.5 h-3.5 text-[#F0D696]" />
              <span>
                {submitting ? "Mengirim..." : "Kirim Konfirmasi Kehadiran"}
              </span>
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
