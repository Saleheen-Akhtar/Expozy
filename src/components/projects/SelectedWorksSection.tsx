"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

interface SelectedWorksSectionProps {
  onOpenBooking: () => void;
}

const projects = [
  {
    number: "01",
    title: "Super 150s Espresso 3-Piece",
    silhouette: "Bespoke Suit",
    fabric: "100% Merino Wool, 260gsm",
    details: "Wide peak lapel, double jetted ticket pocket, hand-sewn Milanese buttonhole, horn buttons.",
    image: "/assets/hero/hanger_item_espresso.png",
    cardBg: "/assets/hero/card_item_espresso_suit.jpg",
    specs: ["Full Floating Canvas", "Natural Horn Buttons", "Working Surgeon Cuffs"],
  },
  {
    number: "02",
    title: "Royal Zardozi Raw Silk Sherwani",
    silhouette: "Wedding Couture",
    fabric: "Hand-loomed Raw Silk & Gold Bullion",
    details: "Generational Mughal zardozi motifs embroidered by hand over 90 artisan hours. Velvet royal sash.",
    image: "/assets/hero/hanger_item_sherwani.png",
    cardBg: "/assets/hero/card_item_sherwani.jpg",
    specs: ["Hand-Embroidered Zardozi", "Antique Gold Wire", "Regal Draped Shawl"],
  },
  {
    number: "03",
    title: "Midnight Black Velvet Tuxedo",
    silhouette: "Eveningwear",
    fabric: "Italian Cotton Velvet & Silk Satin",
    details: "Sculpted shawl lapel in pure silk satin, one-button closure, satin-striped grosgrain trousers.",
    image: "/assets/hero/hanger_item_tuxedo.png",
    cardBg: "/assets/hero/card_item_tuxedo.jpg",
    specs: ["Silk Faille Shawl", "Satin Jetted Pockets", "Custom Silk Lining"],
  },
  {
    number: "04",
    title: "Heritage Emerald Bandhgala",
    silhouette: "Noble Formal",
    fabric: "Super 140s Wool & Silk Blend",
    details: "High architectural mandarin collar, custom engraved brass crest buttons, tailored jodhpur cut.",
    image: "/assets/hero/hanger_item_emerald.png",
    cardBg: "/assets/hero/card_item_emerald_suit.jpg",
    specs: ["Sculpted High Collar", "Heirloom Brass Buttons", "Hand-basted Chest"],
  },
  {
    number: "05",
    title: "Deep Navy Double-Breasted Suit",
    silhouette: "Executive Bespoke",
    fabric: "Dormeuil British Wool Flannel",
    details: "6x2 button stance, roped shoulder construction, structured silhouette designed for executive stature.",
    image: "/assets/hero/hanger_item_navy.png",
    cardBg: "/assets/hero/card_item_navy_suit.jpg",
    specs: ["6x2 Double Breasted", "Roped Pagoda Shoulders", "Bespoke Canvas"],
  },
];

export default function SelectedWorksSection({ onOpenBooking }: SelectedWorksSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section id="works" className="relative py-28 md:py-36 bg-[#080807] border-t border-hairline text-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        {/* Section Header inspired by Atelier North SELECTED WORKS */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20 pb-8 border-b border-hairline">
          <div>
            <div className="flex items-center gap-3 mb-4 mono-tag text-[10px] text-ivory-muted/70">
              <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
              <span>[PROJECTS / 02]</span>
              <span>•</span>
              <span>LOOKBOOK & ARCHIVE</span>
            </div>

            <h2 className="text-5xl sm:text-7xl md:text-8xl font-display font-black uppercase tracking-tighter leading-none select-none">
              <span className="block text-ivory">SELECTED</span>
              <span className="block text-outline-ivory hover:text-ivory transition-colors duration-500">
                WORKS
              </span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="font-mono text-xs text-ivory-muted/80 leading-relaxed">
              Every garment below began as a blank roll of British or Italian cloth and 38 manual measurements. Hover or tap to inspect the architecture of our bespoke silhouettes.
            </p>
          </div>
        </div>

        {/* Architectural Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((proj, idx) => (
            <div
              key={proj.number}
              onMouseEnter={() => setActiveIdx(idx)}
              className="group relative rounded-2xl border border-hairline bg-white/[0.02] hover:bg-white/[0.04] hover:border-gold/40 transition-all duration-500 flex flex-col justify-between overflow-hidden"
            >
              {/* Image Frame */}
              <div className="relative w-full h-80 bg-ink-soft overflow-hidden p-6 flex items-center justify-center">
                {/* Background Texture Card */}
                <div className="absolute inset-0 opacity-20 group-hover:opacity-35 transition-opacity duration-700">
                  <Image
                    src={proj.cardBg}
                    alt={proj.title}
                    fill
                    className="object-cover filter grayscale contrast-125 group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                {/* Garment Cutout */}
                <div className="relative z-10 w-full h-full flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-2">
                  <Image
                    src={proj.image}
                    alt={proj.title}
                    fill
                    className="object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.85)]"
                  />
                </div>

                {/* Floating Top Tag */}
                <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
                  <span className="mono-tag text-[10px] px-2.5 py-1 rounded-full bg-ink/80 backdrop-blur-md border border-hairline text-gold">
                    /{proj.number}
                  </span>
                  <span className="mono-tag text-[9px] px-2.5 py-1 rounded-full bg-ink/60 backdrop-blur-md border border-white/5 text-ivory-muted">
                    {proj.silhouette}
                  </span>
                </div>
              </div>

              {/* Card Details Body */}
              <div className="p-6 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="font-display font-bold text-lg uppercase tracking-wide text-ivory group-hover:text-gold transition-colors mb-1.5">
                    {proj.title}
                  </h3>
                  <p className="font-mono text-xs text-gold/90 mb-3">{proj.fabric}</p>
                  <p className="font-mono text-xs text-ivory-muted/70 leading-relaxed mb-6">
                    {proj.details}
                  </p>
                </div>

                {/* Specs & Booking Action */}
                <div>
                  <div className="pt-4 border-t border-hairline/60 flex flex-wrap gap-2 mb-6">
                    {proj.specs.map((sp, i) => (
                      <span
                        key={i}
                        className="mono-tag text-[9px] px-2 py-0.5 rounded border border-white/10 text-ivory-muted/60"
                      >
                        {sp}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={onOpenBooking}
                    type="button"
                    className="w-full py-2.5 px-4 rounded-xl border border-hairline bg-white/[0.03] hover:bg-gold hover:text-ink hover:border-gold text-ivory mono-tag text-xs font-semibold flex items-center justify-center gap-2 transition-all duration-300"
                  >
                    <span>COMMISSION THIS SILHOUETTE</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
