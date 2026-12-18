"use client";

import Image from "next/image";

interface EnigmaBenchAuctionsProps {
  onOpenBookingWithGarment: (garment: string) => void;
}

const activeCommissions = [
  {
    id: "01",
    name: "SCABAL 150s BRONZE DOUBLE-BREASTED",
    fabric: "Superfine Worsted Wool (Huddersfield, England)",
    craft: "65 Master Bench Hours",
    status: "Baste Trial Scheduled // Ready for Fitting",
    image: "/assets/hero/hero_cutout_gentleman.png",
  },
  {
    id: "02",
    name: "ROYAL BLACK-TIE BARATHEA TUXEDO",
    fabric: "Dormeuil Ceremonial Barathea (Paris, France)",
    craft: "70 Master Bench Hours",
    status: "Pad-Stitched Silk Lapel Roll Complete",
    image: "/assets/hero/hero_cutout_tuxedo.png",
  },
  {
    id: "03",
    name: "IMPERIAL ZARDOZI VELVET SHERWANI",
    fabric: "Pure Matka Raw Silk & Antique Bullion Gold",
    craft: "120 Master Hand-Embroidery Hours",
    status: "Hand-Set Rajputana Crest Buttons",
    image: "/assets/hero/hero_cutout_sherwani.png",
  },
];

export default function EnigmaBenchAuctions({
  onOpenBookingWithGarment,
}: EnigmaBenchAuctionsProps) {
  return (
    <section
      id="commissions"
      className="relative w-full min-h-screen flex flex-col justify-between py-24 sm:py-32 px-6 sm:px-12 bg-black text-[#FAF9F6] overflow-hidden select-none"
    >
      {/* Background Celestial Ellipse */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <Image
          src="/assets/enigma/hero-arc.svg"
          alt=""
          fill
          className="object-contain"
        />
      </div>

      {/* Header */}
      <div className="relative z-10 text-center mb-16">
        <span className="font-mono text-[10px] sm:text-xs tracking-[0.25em] text-[#E8D0A0] uppercase block mb-3">
          SHIVAJI NAGAR BENCH PROGRESS // ACTIVE COMMISSIONS
        </span>
        <h2 className="font-serif italic font-extralight text-5xl sm:text-7xl md:text-8xl uppercase tracking-[-0.03em] text-[#FAF9F6]">
          ACTIVE COMMISSIONS
        </h2>
      </div>

      {/* 3 Pedestal Cards Grid (Exact Enigma Trend Layout) */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-12 sm:gap-8 max-w-[1440px] mx-auto w-full my-auto">
        {activeCommissions.map((item) => (
          <div
            key={item.id}
            className="flex flex-col items-center text-center group"
          >
            {/* Floating Garment + Glowing Floor Spotlight Plinth (Zero Background) */}
            <div className="relative w-full max-w-[280px] h-[340px] mb-6 flex flex-col items-center justify-end">
              {/* Floating Garment Cutout (Zero Background) */}
              <div className="relative w-full h-[290px] group-hover:-translate-y-3 transition-transform duration-500 filter drop-shadow-[0_25px_40px_rgba(0,0,0,0.95)] drop-shadow-[0_0_25px_rgba(232,208,160,0.18)]">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-contain object-bottom"
                />
              </div>

              {/* Glowing Oval Floor Spotlight Ring (Signature Enigma Plinth) */}
              <div className="w-[180px] h-[16px] rounded-[50%] bg-white/20 border border-white/60 blur-[1px] shadow-[0_0_35px_rgba(255,255,255,0.7)] -mt-2" />
            </div>

            {/* Garment Title */}
            <h3 className="font-sans font-bold text-sm sm:text-base text-white tracking-wider uppercase mb-1 max-w-[280px]">
              {item.name}
            </h3>

            {/* Fabric Mill & Dedicated Bench Craft */}
            <p className="font-serif italic text-xs text-white/60 mb-1">
              {item.fabric}
            </p>
            <p className="font-mono text-xs font-semibold text-[#E8D0A0] mb-3">
              {item.craft}
            </p>

            {/* Fitting Progress Status */}
            <div className="flex items-center justify-center gap-2 mb-6 font-mono text-[11px] text-white/70 bg-white/[0.03] border border-white/10 px-4 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>{item.status}</span>
            </div>

            {/* Action Buttons: VIEW DOSSIER / RESERVE BENCH */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenBookingWithGarment(item.name)}
                className="px-5 py-2 rounded-full border border-white/20 bg-white/5 text-xs font-sans font-medium text-white/80 hover:text-white hover:border-white/40 transition-colors"
              >
                VIEW DOSSIER
              </button>
              <button
                type="button"
                onClick={() => onOpenBookingWithGarment(item.name)}
                className="px-6 py-2 rounded-full bg-[#FAF9F6] text-black text-xs font-sans font-semibold hover:bg-white hover:scale-105 transition-all shadow-md"
              >
                RESERVE BENCH
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Center: Signature Elliptical Button */}
      <div className="relative z-10 flex justify-center mt-12 sm:mt-16">
        <button
          type="button"
          onClick={() => onOpenBookingWithGarment("Bespoke Three-Piece Suit")}
          className="w-[260px] h-[40px] rounded-[50%] border border-white/80 text-white hover:bg-white hover:text-black font-serif italic text-xs uppercase tracking-[0.2em] transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.15)]"
        >
          COMMISSION MASTERWORK
        </button>
      </div>
    </section>
  );
}
