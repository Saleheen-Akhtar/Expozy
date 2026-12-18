"use client";

import { useState } from "react";
import Image from "next/image";

interface EnigmaSilhouettesProps {
  onSelectSilhouette: (name: string) => void;
}

const silhouettes = [
  {
    roman: "I",
    num: "01",
    name: "The Bronze Double-Breasted",
    mill: "Scabal Super 150s Worsted Wool",
    hours: "65 Master Hours",
    anatomy: "100% Floating Horsehair Canvas",
    image: "/assets/hero/hero_cutout_gentleman.png",
  },
  {
    roman: "II",
    num: "02",
    name: "The Black-Tie Royal Tuxedo",
    mill: "Dormeuil Paris Barathea & Satin Silk",
    hours: "70 Master Hours",
    anatomy: "Hand-Rolled Silk Shawl Lapel",
    image: "/assets/hero/hero_cutout_tuxedo.png",
  },
  {
    roman: "III",
    num: "03",
    name: "The Imperial Zardozi Sherwani",
    mill: "Pure Raw Matka Silk & Antique Bullion Gold",
    hours: "120 Master Hours",
    anatomy: "Hand-Embroidered Bullion Zari",
    image: "/assets/hero/hero_cutout_sherwani.png",
  },
  {
    roman: "IV",
    num: "04",
    name: "The Heritage Royal Bandhgala",
    mill: "Loro Piana Tasmanian Cashmere Blend",
    hours: "55 Master Hours",
    anatomy: "Military High-Collar & Rajputana Buttons",
    image: "/assets/hero/hero_cutout_espresso.png",
  },
  {
    roman: "V",
    num: "05",
    name: "The Savile Row Three-Piece",
    mill: "Huddersfield Fine Worsteds England",
    hours: "60 Master Hours",
    anatomy: "Full Floating Canvas with Double-Pleat",
    image: "/assets/hero/hero_cutout_emerald.png",
  },
];

export default function EnigmaSilhouettes({
  onSelectSilhouette,
}: EnigmaSilhouettesProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const current = silhouettes[activeIndex];

  return (
    <section
      id="silhouettes"
      className="relative w-full min-h-screen flex flex-col justify-between py-24 sm:py-32 px-6 sm:px-12 bg-black text-[#FAF9F6] overflow-hidden select-none"
    >
      {/* Background Celestial Line Grid */}
      <div className="absolute inset-0 pointer-events-none opacity-15">
        <Image
          src="/assets/enigma/contact-lines.svg"
          alt=""
          fill
          className="object-cover"
        />
      </div>

      {/* Monumental Italic Serif Header */}
      <div className="relative z-10 text-center mb-12 sm:mb-16">
        <span className="font-mono text-[10px] sm:text-xs tracking-[0.25em] text-[#E8D0A0] uppercase block mb-3">
          ANNUAL MASTERWORK SELECTION // 05 SILHOUETTES
        </span>
        <h2 className="font-serif italic font-extralight text-5xl sm:text-7xl md:text-8xl uppercase tracking-[-0.03em] text-[#FAF9F6]">
          BESPOKE SILHOUETTES
        </h2>
      </div>

      {/* 3-Column Interactive Showcase (Identical to Enigma tsneak) */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-[1440px] mx-auto w-full my-auto">
        {/* Left Column: Roman Numeral Roster (4 Cols) */}
        <div className="lg:col-span-4 flex flex-col gap-3">
          <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest mb-2">
            SELECT SILHOUETTE //
          </span>

          {silhouettes.map((item, idx) => {
            const isSelected = activeIndex === idx;
            return (
              <button
                key={item.roman}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group flex items-center justify-between p-3.5 rounded-xl border transition-all duration-300 text-left ${
                  isSelected
                    ? "bg-white/10 border-white/40 pl-6 text-white"
                    : "bg-transparent border-white/10 text-white/60 hover:text-white hover:border-white/20 hover:pl-5"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`font-mono text-xs ${
                      isSelected ? "text-[#E8D0A0] font-bold" : "text-white/40"
                    }`}
                  >
                    {item.roman}.
                  </span>
                  <span className="font-serif italic text-base sm:text-lg">
                    {item.name}
                  </span>
                </div>
                <span
                  className={`font-mono text-xs ${
                    isSelected ? "text-[#E8D0A0]" : "text-white/30"
                  }`}
                >
                  {isSelected ? "●" : "○"}
                </span>
              </button>
            );
          })}
        </div>

        {/* Center Column: Blueprint Bounding Frame with Floating Suit (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
          <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-2xl border border-white/20 bg-gradient-to-b from-white/[0.03] to-transparent p-4 flex items-center justify-center shadow-2xl backdrop-blur-md">
            {/* Technical Blueprint Tick Marks */}
            <div className="absolute top-2 left-2 font-mono text-[9px] text-white/30 uppercase tracking-widest">
              [COORD_48 // {current.roman}]
            </div>
            <div className="absolute bottom-2 right-2 font-mono text-[9px] text-[#E8D0A0] uppercase tracking-widest">
              {current.hours}
            </div>

            {/* Floating Cutout Image (Zero Background) */}
            <div className="relative w-full h-full flex items-center justify-center p-4 group">
              <div className="relative w-full h-[85%] filter drop-shadow-[0_25px_45px_rgba(0,0,0,0.95)] drop-shadow-[0_0_30px_rgba(232,208,160,0.2)] group-hover:scale-105 transition-transform duration-700 ease-out">
                <Image
                  src={current.image}
                  alt={current.name}
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div className="absolute bottom-3 left-4 right-4 text-center">
                <span className="font-mono text-[10px] text-[#E8D0A0] block uppercase tracking-wider mb-0.5">
                  {current.mill}
                </span>
                <span className="font-sans text-xs text-white/80 block">
                  {current.anatomy}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Monumental Outline Numeral (3 Cols) */}
        <div className="lg:col-span-3 flex flex-col items-center lg:items-end justify-center text-center lg:text-right">
          <span
            className="font-serif italic text-8xl sm:text-9xl md:text-[140px] font-thin select-none"
            style={{
              WebkitTextStroke: "1px rgba(255, 255, 255, 0.4)",
              color: "transparent",
            }}
          >
            {current.num}
          </span>
          <span className="font-mono text-xs text-white/50 uppercase tracking-widest mt-2">
            COMMISSION CODE // EX-{current.num}
          </span>
        </div>
      </div>

      {/* Bottom Center: Signature Elliptical Button */}
      <div className="relative z-10 flex justify-center mt-12 sm:mt-16">
        <button
          type="button"
          onClick={() => onSelectSilhouette(current.name)}
          className="w-[260px] h-[40px] rounded-[50%] border border-white/80 text-white hover:bg-white hover:text-black font-serif italic text-xs uppercase tracking-[0.2em] transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.15)]"
        >
          COMMISSION THIS SILHOUETTE
        </button>
      </div>
    </section>
  );
}
