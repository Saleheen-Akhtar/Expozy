"use client";

import Image from "next/image";

interface EnigmaVaultProps {
  onOpenBooking: () => void;
}

const rawBolts = [
  { name: "Scabal Super 150s Pure Wool", origin: "Huddersfield, England", spec: "Midnight Barathea" },
  { name: "Dormeuil Ceremonial Barathea", origin: "Paris, France", spec: "Black-Tie Twill" },
  { name: "Loro Piana Tasmanian Cashmere", origin: "Quarona, Italy", spec: "Espresso Flannel" },
  { name: "Pure Mulberry Raw Matka Silk", origin: "Bengaluru, India", spec: "Deep Emerald Matka" },
  { name: "Irish Heritage Pure Linen", origin: "Belfast, Ireland", spec: "Oatmeal Natural" },
  { name: "Vitale Barberis Canonico 130s", origin: "Biella, Italy", spec: "Prince of Wales Check" },
];

export default function EnigmaVault({ onOpenBooking }: EnigmaVaultProps) {
  return (
    <section
      id="vault"
      className="relative w-full min-h-screen flex flex-col items-center justify-between py-24 sm:py-32 bg-black text-[#FAF9F6] overflow-hidden select-none"
    >
      {/* Subtle Glow Vignette */}
      <div className="absolute inset-0 pointer-events-none opacity-40 bg-[radial-gradient(circle_at_center,rgba(173,102,70,0.15)_0,transparent_70%)]" />

      {/* Top Section Header */}
      <div className="relative z-10 flex flex-col items-center text-center px-4">
        <span className="font-mono text-[10px] sm:text-xs tracking-[0.25em] text-[#E8D0A0] uppercase mb-4">
          HOUSE ARCHIVE // OVER 4,000 BOLTS AT MAISON 02
        </span>

        <h2 className="relative font-serif italic font-extralight text-5xl sm:text-7xl md:text-8xl uppercase tracking-[-0.03em] text-[#FAF9F6] mb-8">
          THE FABRIC ARCHIVE
        </h2>
      </div>

      {/* Centerpiece: Antique Carved Heirloom Chest */}
      <div className="relative z-10 my-6 sm:my-10 flex flex-col items-center">
        <div className="relative w-64 sm:w-80 md:w-96 aspect-square hover:scale-105 transition-transform duration-700 filter drop-shadow-[0_25px_50px_rgba(232,208,160,0.25)]">
          <Image
            src="/assets/enigma/mystery-chest.webp"
            alt="The Bespoke Archive Chest"
            fill
            className="object-contain"
          />
        </div>

        {/* Wireframe Elliptical Button */}
        <button
          type="button"
          onClick={onOpenBooking}
          className="mt-6 w-[260px] h-[42px] rounded-[50%] border border-white/80 text-white hover:bg-white hover:text-black font-serif italic text-xs uppercase tracking-[0.2em] transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.15)]"
        >
          CURATE YOUR FABRIC BOLT
        </button>
      </div>

      {/* Flowing Filmstrip Ribbon of Bolts */}
      <div className="relative w-full overflow-hidden py-4 border-y border-white/10 bg-white/[0.01] my-8">
        <div className="flex items-center gap-8 animate-marquee whitespace-nowrap">
          {[...rawBolts, ...rawBolts, ...rawBolts].map((bolt, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 px-6 py-2 rounded-full border border-white/10 bg-white/[0.02]"
            >
              <span className="w-2 h-2 rounded-full bg-[#E8D0A0]" />
              <span className="font-serif italic text-sm text-white">
                {bolt.name}
              </span>
              <span className="font-mono text-[10px] text-white/50 uppercase">
                [{bolt.origin} // {bolt.spec}]
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Editorial Bespoke Paragraph */}
      <div className="relative z-10 max-w-[680px] mx-auto text-center px-6">
        <p className="font-sans text-xs sm:text-sm text-white/80 leading-relaxed mb-4">
          Over 4,000 cataloged bolts directly sourced from premier mills across Huddersfield, Biella, Paris, and Bengaluru.
          Every cloth is draped over your shoulder under natural studio daylight to judge drape, weight, and seasonal comfort.
        </p>
        <p className="font-serif italic text-xs sm:text-sm text-[#E8D0A0]/90 leading-relaxed">
          “True bespoke begins at the bolt. Paired with genuine buffalo horn or mother-of-pearl buttons and hand-felled Bemberg cupro lining.”
        </p>
      </div>
    </section>
  );
}
