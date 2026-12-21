"use client";

import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";
import { Music, Volume2, VolumeX } from "lucide-react";
import { weddingConfig } from "@/data/wedding";

export interface MusicPlayerHandle {
  play: () => void;
  pause: () => void;
}

interface FloatingMusicPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
  onSyncPlaying?: (playing: boolean) => void;
}

const SESSION_MUSIC_PREF_KEY = "pawit_novi_music_muted";

export const FloatingMusicPlayer = forwardRef<
  MusicPlayerHandle,
  FloatingMusicPlayerProps
>(function FloatingMusicPlayer({ isPlaying, onToggle, onSyncPlaying }, ref) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const startOffset = weddingConfig.music.startOffsetSeconds ?? 0;

  const seekToStartIfNeeded = (audio: HTMLAudioElement) => {
    if (startOffset > 0 && audio.currentTime < startOffset) {
      try {
        audio.currentTime = startOffset;
      } catch {
        // Ignore if metadata is not loaded yet; loadedmetadata handler will seek
      }
    }
  };

  useEffect(() => {
    const srcWithFragment =
      startOffset > 0
        ? `${weddingConfig.music.src}#t=${startOffset}`
        : weddingConfig.music.src;

    const audio = new Audio(srcWithFragment);
    audio.preload = "auto";
    audio.volume = 0.65;

    const handleLoadedMetadata = () => seekToStartIfNeeded(audio);
    const handlePlay = () => onSyncPlaying?.(true);
    const handlePause = () => onSyncPlaying?.(false);
    const handleEnded = () => {
      audio.currentTime = startOffset;
      audio.play().catch(() => {});
    };

    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("ended", handleEnded);
    audioRef.current = audio;

    let unlocked = false;
    const interactionEvents: Array<keyof WindowEventMap> = [
      "pointerdown",
      "touchstart",
      "keydown",
    ];

    const cleanupListeners = () => {
      interactionEvents.forEach((evt) =>
        window.removeEventListener(evt, handleFirstInteraction)
      );
    };

    const handleFirstInteraction = (event: Event) => {
      if (unlocked) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest?.("[data-music-toggle='true']")) {
        unlocked = true;
        cleanupListeners();
        return;
      }
      if (window.sessionStorage.getItem(SESSION_MUSIC_PREF_KEY) === "true") {
        unlocked = true;
        cleanupListeners();
        return;
      }
      if (!audio.paused) {
        unlocked = true;
        cleanupListeners();
        return;
      }
      seekToStartIfNeeded(audio);
      audio
        .play()
        .then(() => {
          unlocked = true;
          cleanupListeners();
        })
        .catch(() => {
          // Wait for next user gesture if rejected
        });
    };

    const isMutedInSession =
      typeof window !== "undefined" &&
      window.sessionStorage.getItem(SESSION_MUSIC_PREF_KEY) === "true";

    if (!isMutedInSession) {
      seekToStartIfNeeded(audio);
      const attempt = audio.play();
      if (attempt && typeof attempt.then === "function") {
        attempt
          .then(() => {
            unlocked = true;
          })
          .catch(() => {
            onSyncPlaying?.(false);
            interactionEvents.forEach((evt) =>
              window.addEventListener(evt, handleFirstInteraction, {
                passive: true,
              })
            );
          });
      }
    }

    return () => {
      cleanupListeners();
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("ended", handleEnded);
      audio.pause();
      audioRef.current = null;
    };
  }, [onSyncPlaying, startOffset]);

  useImperativeHandle(ref, () => ({
    play: () => {
      const audio = audioRef.current;
      if (!audio) return;
      seekToStartIfNeeded(audio);
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          onSyncPlaying?.(false);
        });
      }
    },
    pause: () => {
      audioRef.current?.pause();
    },
  }));

  return (
    <button
      type="button"
      data-music-toggle="true"
      onClick={onToggle}
      aria-label={
        isPlaying
          ? `Matikan musik (${weddingConfig.music.title})`
          : `Putar musik (${weddingConfig.music.title})`
      }
      title={
        isPlaying
          ? `Mute — ${weddingConfig.music.title}`
          : `Putar — ${weddingConfig.music.title}`
      }
      className={`fixed bottom-4 right-4 z-40 w-11 h-11 rounded-full border-2 border-[#D4AF65] shadow-[0_6px_18px_rgba(0,0,0,0.45)] flex items-center justify-center transition-transform active:scale-90 cursor-pointer ${
        isPlaying
          ? "bg-[#064D3B] text-[#F5E8D0]"
          : "bg-[#43070D]/95 text-[#F4DA9B]"
      }`}
    >
      {isPlaying ? (
        <span className="relative flex items-center justify-center">
          <Volume2 className="w-5 h-5" />
          <Music className="w-2.5 h-2.5 absolute -top-1 -right-1.5 text-[#F4DA9B] animate-bounce" />
        </span>
      ) : (
        <VolumeX className="w-5 h-5" />
      )}
    </button>
  );
});
