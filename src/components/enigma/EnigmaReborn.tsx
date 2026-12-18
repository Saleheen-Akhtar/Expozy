"use client";

import { useState } from "react";

interface EnigmaRebornProps {
  onOpenBooking: () => void;
}

const dossiers = [
  {
    author: "TARIQ MAHMOOD",
    role: "Senior Partner, Corporate Law",
    commission: "Bespoke Three-Piece Suit & French-Cuff Shirts",
    year: "PATRON SINCE 2022",
    quote:
      "Jamal Bhai and Parvez Master are true assets. Their extensive experience in customized suiting truly shines through in every piece they craft. Attention to shoulder slope and waist drape is unmatched.",
  },
  {
    author: "VIKRAMADITYA RAO",
    role: "Global Tech Executive (London & US)",
    commission: "Virtual Video Fitting & International Delivery",
    year: "COMMISSION 2023",
    quote:
      "Since 2017, Expozy has been more than a tailor. When I urgently needed a suit while in London, Feroz Bhai guided measurements over video, and 3 weeks later the suit arrived fitting like a dream.",
  },
  {
    author: "ZEESHAN KHAN",
    role: "Groom Patron",
    commission: "Full Floating Canvas Tuxedo & Bridal Accessories",
    year: "WEDDING 2024",
    quote:
      "I chose Expozy for my wedding reception suit. Both the baste trial and final fitting went smoothly. The final result was exactly how I had imagined—flawless fit for shirt, trousers, and blazer.",
  },
  {
    author: "ADITYA VERMA",
    role: "Express Gala Client",
    commission: "Express Same-Day Hand-Tailored Suit",
    year: "URGENT COMMISSION",
    quote:
      "Mr. Feroz Khan went above and beyond to ensure my suit was stitched, hand-pressed, and delivered within a single day for an urgent embassy gala. Extraordinary dedication.",
  },
];

export default function EnigmaReborn({ onOpenBooking }: EnigmaRebornProps) {
  const [activeDossier, setActiveDossier] = useState<number>(0);

  return (
    <section
      id="reborn"
      className="relative w-full py-28 sm:py-36 px-6 sm:px-12 bg-black text-[#FAF9F6] overflow-hidden select-none"
    >
      {/* Radiant Amber Atmospheric Glow */}
      <div className="absolute inset-0 pointer-events-none opacity-25 bg-[radial-gradient(ellipse_at_center,rgb(173,102,70)_0,transparent_70%)]" />

      {/* Header */}
      <div className="relative z-10 text-center mb-16">
        <span className="font-mono text-[10px] sm:text-xs tracking-[0.25em] text-[#E8D0A0] uppercase block mb-3">
          VERIFIED PATRON REGISTRY // ARCHIVE
        </span>
        <h2 className="font-serif italic font-extralight text-5xl sm:text-7xl md:text-8xl uppercase tracking-[-0.03em] text-[#FAF9F6]">
          THE PATRON ARCHIVE
        </h2>
      </div>

      {/* 2-Column Editorial Grid (Exact Enigma lreborn structure) */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-[1440px] mx-auto w-full items-start">
        {/* Left Column: Interactive Dossier List (6 Cols) */}
        <div className="lg:col-span-6 flex flex-col gap-3">
          {dossiers.map((item, idx) => {
            const isSelected = activeDossier === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveDossier(idx)}
                className={`text-left p-5 rounded-xl border transition-all duration-300 flex items-center justify-between ${
                  isSelected
                    ? "bg-white/10 border-white/40 pl-8 text-white shadow-lg"
                    : "bg-white/[0.02] border-white/10 text-white/60 hover:text-white hover:border-white/20 hover:pl-6"
                }`}
              >
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span className="font-mono text-[10px] text-[#E8D0A0]">
                      [{item.year}]
                    </span>
                    <h4 className="font-sans font-bold text-sm tracking-wide text-white">
                      {item.author}
                    </h4>
                  </div>
                  <span className="font-mono text-[11px] text-white/50 block">
                    {item.commission}
                  </span>
                </div>
                <span className="font-mono text-sm text-[#E8D0A0]">
                  {isSelected ? "→" : "—"}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Column: Featured Verbatim Quote in Giant Editorial Serif (6 Cols) */}
        <div className="lg:col-span-6 p-8 sm:p-12 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-md flex flex-col justify-between min-h-[340px]">
          <div>
            <span className="font-mono text-xs text-[#E8D0A0] uppercase tracking-widest block mb-6">
              VERBATIM DOSSIER // {dossiers[activeDossier].role}
            </span>
            <blockquote className="font-serif italic text-2xl sm:text-3xl font-light text-white leading-relaxed mb-8">
              “{dossiers[activeDossier].quote}”
            </blockquote>
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-white/10">
            <span className="font-mono text-xs text-white/60">
              COMMISSIONED AT 109 NARAYAN PILLAI ST
            </span>
            <button
              type="button"
              onClick={onOpenBooking}
              className="text-xs font-serif italic text-[#E8D0A0] hover:text-white transition-colors"
            >
              Reserve Similar Commission ↗
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
