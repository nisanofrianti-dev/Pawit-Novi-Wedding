"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ChevronRight, Menu, X } from "lucide-react";
import { OpeningSection } from "./OpeningSection";
import { DesktopShowcasePanel } from "./DesktopShowcasePanel";
import { WelcomeSection } from "./WelcomeSection";
import { CoupleSection } from "./CoupleSection";
import { CountdownSection } from "./CountdownSection";
import { EventSection } from "./EventSection";
import { GallerySection } from "./GallerySection";
import { RSVPSection } from "./RSVPSection";
import { WishesSection } from "./WishesSection";
import { GiftSection } from "./GiftSection";
import { ClosingSection } from "./ClosingSection";
import {
  FloatingMusicPlayer,
  type MusicPlayerHandle,
} from "./FloatingMusicPlayer";
import { FloatingWhatsAppButton } from "./FloatingWhatsAppButton";
import { ScrollProgress } from "./ScrollProgress";
import { GoldSectionSeparator } from "./AnimatedOrnaments";

const SESSION_MUSIC_PREF_KEY = "pawit_novi_music_muted";

const innerNavItems = [
  { id: "welcome", label: "Salam Pembuka" },
  { id: "couple", label: "Mempelai" },
  { id: "countdown", label: "Hitung Mundur" },
  { id: "events", label: "Acara" },
  { id: "gallery", label: "Galeri" },
  { id: "rsvp", label: "RSVP" },
  { id: "wishes", label: "Ucapan" },
  { id: "gift", label: "Kado Digital" },
];

export function WeddingInvitationApp({
  initialGuestId,
  initialGuestName,
}: {
  initialGuestId: string | null;
  initialGuestName: string;
}) {
  const [guestId, setGuestId] = useState<string | null>(initialGuestId);
  const [guestName, setGuestName] = useState(
    initialGuestName || "Tamu Undangan"
  );
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [innerMenuOpen, setInnerMenuOpen] = useState(false);

  const musicRef = useRef<MusicPlayerHandle | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pendingScrollTargetRef = useRef<string | null>(null);

  // Sync guest data with `/api/guest?to=` on client navigation if needed
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const paramName = params.get("to") || params.get("tamu");
    if (paramName && paramName.trim() && !initialGuestId) {
      fetch(`/api/guest?to=${encodeURIComponent(paramName.trim())}`)
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data?.guest?.name) {
            setGuestName(data.guest.name);
            setGuestId(data.guest.id ?? null);
          }
        })
        .catch(() => {
          // Keep SSR guest name if offline
        });
    }

    const timer = window.setTimeout(() => setShowSplash(false), 600);
    return () => window.clearTimeout(timer);
  }, [initialGuestId]);

  // Subtle GSAP ScrollTrigger transitions when invitation page is opened
  useEffect(() => {
    if (!isOpened || typeof window === "undefined") return;

    const targetId = pendingScrollTargetRef.current;
    pendingScrollTargetRef.current = null;
    if (targetId) {
      window.setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
      }, 320);
    } else {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>("[data-scroll-section]");
      sections.forEach((sec) => {
        gsap.fromTo(
          sec,
          { opacity: 0.92 },
          {
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sec,
              start: "top 88%",
              end: "top 35%",
              scrub: 0.5,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [isOpened]);

  const handleOpenInvitation = (targetSectionId?: string) => {
    pendingScrollTargetRef.current = targetSectionId ?? null;
    setIsOpened(true);

    const mutedPref =
      typeof window !== "undefined" &&
      window.sessionStorage.getItem(SESSION_MUSIC_PREF_KEY) === "true";

    if (!mutedPref) {
      musicRef.current?.play();
      setIsPlaying(true);
    }
  };

  const handleBackToCover = () => {
    setInnerMenuOpen(false);
    setIsOpened(false);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  };

  const handleToggleMusic = () => {
    if (isPlaying) {
      musicRef.current?.pause();
      setIsPlaying(false);
      if (typeof window !== "undefined") {
        window.sessionStorage.setItem(SESSION_MUSIC_PREF_KEY, "true");
      }
    } else {
      musicRef.current?.play();
      setIsPlaying(true);
      if (typeof window !== "undefined") {
        window.sessionStorage.setItem(SESSION_MUSIC_PREF_KEY, "false");
      }
    }
  };

  return (
    <div
      ref={containerRef}
      className="min-h-screen w-full bg-[#43070D] bg-[radial-gradient(ellipse_at_top,_#650D16_0%,_#43070D_55%,_#290307_100%)] lg:grid lg:grid-cols-[1fr_520px] xl:grid-cols-[1fr_560px]"
    >
      {/* Persistent Split-Screen Left Showcase on Laptop/Desktop (lg+) */}
      <DesktopShowcasePanel />

      {/* Initial Royal Loading Transition Curtain */}
      <AnimatePresence>
        {showSplash && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="fixed inset-0 z-50 bg-[#43070D] flex flex-col items-center justify-center px-6 text-center pointer-events-none"
          >
            <p className="font-display text-[11px] tracking-[0.25em] text-[#D4AF65] uppercase">
              Undangan Pernikahan
            </p>
            <p className="mt-2 font-script text-5xl text-[#F5E8D0]">
              Pawit &amp; Novi
            </p>
            <div className="mt-4 w-28 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF65] to-transparent animate-pulse" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Right Column (Standalone Cover -> Opened Invitation Pages) */}
      <div className="w-full min-w-0 flex justify-center lg:block">
        <AnimatePresence mode="wait">
          {!isOpened ? (
            <motion.div
              key="cover-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -24, scale: 0.98 }}
              transition={{ duration: 0.55, ease: "easeInOut" }}
              className="w-full"
            >
              <OpeningSection
                guestName={guestName}
                isPlaying={isPlaying}
                onOpenInvitation={handleOpenInvitation}
                onToggleMusic={handleToggleMusic}
              />
            </motion.div>
          ) : (
            <motion.div
              key="invitation-pages"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="w-full flex justify-center lg:block"
            >
              <ScrollProgress />

              <main className="relative w-full max-w-[540px] md:max-w-[600px] lg:max-w-none min-h-screen bg-[#650D16] shadow-[0_0_90px_rgba(0,0,0,0.75)] md:border-x md:border-[#D4AF65]/40 lg:border-x-0 overflow-x-clip">
              {/* Top Royal Bar inside Opened Invitation */}
              <header className="sticky top-0 z-40 flex items-center justify-between px-4 py-2.5 bg-[#43070D]/92 backdrop-blur-md border-b border-[#D4AF65]/40">
                <button
                  type="button"
                  onClick={handleBackToCover}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF65]/60 bg-[#650D16] px-3 py-1 font-ui text-[11px] font-semibold text-[#F5E8D0] hover:bg-[#7A1320] transition cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5 text-[#F0D696]" />
                  <span>Sampul</span>
                </button>

                <span className="font-script text-2xl text-[#F5E8D0] leading-none">
                  Pawit &amp; Novi
                </span>

                <button
                  type="button"
                  onClick={() => setInnerMenuOpen((prev) => !prev)}
                  aria-label="Menu navigasi"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#D4AF65] bg-gradient-to-br from-[#F3DCA1] to-[#B88835] text-[#43070D] shadow cursor-pointer"
                >
                  {innerMenuOpen ? (
                    <X className="w-4 h-4" />
                  ) : (
                    <Menu className="w-4 h-4" />
                  )}
                </button>
              </header>

              <AnimatePresence>
                {innerMenuOpen && (
                  <motion.nav
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="sticky top-[49px] z-40 mx-3 mt-2 rounded-2xl border border-[#D4AF65] bg-[#43070D]/95 backdrop-blur-md p-3 shadow-2xl"
                  >
                    <div className="grid grid-cols-2 gap-1.5">
                      {innerNavItems.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setInnerMenuOpen(false);
                            document
                              .getElementById(item.id)
                              ?.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="flex items-center justify-between rounded-lg px-2.5 py-2 text-left font-ui text-xs text-[#F5E8D0] hover:bg-[#650D16] transition cursor-pointer"
                        >
                          <span>{item.label}</span>
                          <ChevronRight className="w-3.5 h-3.5 text-[#D4AF65]" />
                        </button>
                      ))}
                    </div>
                  </motion.nav>
                )}
              </AnimatePresence>

              <div data-scroll-section>
                <WelcomeSection />
              </div>

              <GoldSectionSeparator variant="line" />

              <div data-scroll-section>
                <CoupleSection />
              </div>

              <div data-scroll-section>
                <CountdownSection />
              </div>

              <div data-scroll-section>
                <EventSection />
              </div>

              <GoldSectionSeparator variant="line" />

              <div data-scroll-section>
                <GallerySection />
              </div>

              <GoldSectionSeparator variant="line" />

              <div data-scroll-section>
                <RSVPSection
                  guestId={guestId}
                  defaultGuestName={guestName}
                  onGuestResolved={(id) => setGuestId(id)}
                />
                <WishesSection
                  guestId={guestId}
                  defaultGuestName={guestName}
                  onGuestResolved={(id) => setGuestId(id)}
                />
              </div>

              <GoldSectionSeparator variant="line" />

              <div data-scroll-section>
                <GiftSection />
              </div>

              <GoldSectionSeparator variant="line" />

              <ClosingSection />
            </main>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Keep audio player mounted across cover <-> invitation transition */}
      <div className={isOpened ? "block" : "hidden"}>
        <FloatingWhatsAppButton />
      </div>
      <div className={isOpened ? "block" : "hidden"}>
        <FloatingMusicPlayer
          ref={musicRef}
          isPlaying={isPlaying}
          onToggle={handleToggleMusic}
          onSyncPlaying={setIsPlaying}
        />
      </div>
    </div>
  );
}
