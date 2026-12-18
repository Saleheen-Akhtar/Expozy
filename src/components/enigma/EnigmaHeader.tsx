"use client";

import { useState } from "react";
import { enigmaAudio } from "./EnigmaSoundManager";

interface EnigmaHeaderProps {
  onOpenMenu: () => void;
  onOpenBooking: () => void;
}

export default function EnigmaHeader({
  onOpenMenu,
  onOpenBooking,
}: EnigmaHeaderProps) {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const handleToggleAudio = () => {
    const active = enigmaAudio.toggle();
    setIsPlaying(active);
  };

  return (
    <>
      {/* Top Header Bar */}
      <header className="fixed top-0 left-0 right-0 z-40 px-6 sm:px-12 py-6 flex items-center justify-between pointer-events-none">
        {/* Left Utility */}
        <div className="pointer-events-auto">
          <button
            type="button"
            onClick={onOpenBooking}
            className="text-xs sm:text-sm font-serif italic text-white/80 hover:text-white transition-colors tracking-wide"
          >
            HERITAGE 2002 // BENGALURU
          </button>
        </div>

        {/* Center Logo */}
        <div className="pointer-events-auto">
          <a
            href="#hero"
            className="text-xl sm:text-2xl font-serif font-normal tracking-[0.25em] text-[#FAF9F6] uppercase hover:text-[#E8D0A0] transition-colors"
          >
            EXPOZY
          </a>
        </div>

        {/* Right Action */}
        <div className="pointer-events-auto flex items-center gap-6">
          <button
            type="button"
            onClick={onOpenBooking}
            className="text-xs sm:text-sm font-serif italic text-white/80 hover:text-white transition-colors tracking-wide"
          >
            RESERVE FITTING ↗
          </button>
        </div>
      </header>

      {/* Floating Bottom Navigation Controls */}
      <div className="fixed bottom-6 left-0 right-0 z-40 px-6 sm:px-12 flex items-center justify-between pointer-events-none">
        {/* Bottom Left: Audio Sound Toggle */}
        <div className="pointer-events-auto">
          <button
            type="button"
            onClick={handleToggleAudio}
            className="flex items-center gap-2.5 px-3 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-widest text-white/70 hover:text-white transition-all bg-black/40 backdrop-blur-md border border-white/10 hover:border-white/30"
          >
            <span className="flex items-end gap-0.5 h-3">
              <span
                className={`w-0.5 bg-[#E8D0A0] transition-all duration-300 ${
                  isPlaying ? "h-3 animate-pulse" : "h-1"
                }`}
              />
              <span
                className={`w-0.5 bg-[#E8D0A0] transition-all duration-300 ${
                  isPlaying ? "h-2 animate-bounce" : "h-2"
                }`}
              />
              <span
                className={`w-0.5 bg-[#E8D0A0] transition-all duration-300 ${
                  isPlaying ? "h-3.5 animate-pulse" : "h-1.5"
                }`}
              />
            </span>
            <span>{isPlaying ? "SOUND ON" : "SOUND OFF"}</span>
          </button>
        </div>

        {/* Bottom Center: Signature Enigma 3-Line Menu Glyph */}
        <div className="pointer-events-auto">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open Atelier Menu"
            className="group flex flex-col items-center justify-center gap-1.5 w-12 h-12 rounded-full bg-black/50 backdrop-blur-md border border-white/15 hover:border-white hover:scale-105 transition-all duration-300 shadow-2xl"
          >
            <span className="w-5 h-[1.5px] bg-[#FAF9F6] transition-all group-hover:w-6" />
            <span className="w-5 h-[1.5px] bg-[#FAF9F6] transition-all group-hover:w-4" />
            <span className="w-5 h-[1.5px] bg-[#FAF9F6] transition-all group-hover:w-6" />
          </button>
        </div>

        {/* Bottom Right: Golden Cult Seal / Quick Consultation */}
        <div className="pointer-events-auto">
          <button
            type="button"
            onClick={onOpenBooking}
            aria-label="Atelier Seal"
            className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-md border border-white/15 hover:border-[#E8D0A0] flex items-center justify-center text-sm font-serif italic text-[#E8D0A0] hover:scale-110 transition-all duration-300 shadow-xl"
          >
            ✦
          </button>
        </div>
      </div>
    </>
  );
}
