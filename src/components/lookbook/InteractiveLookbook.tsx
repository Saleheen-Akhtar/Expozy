"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Scissors, Layers, CheckCircle2 } from "lucide-react";

interface InteractiveLookbookProps {
  onOpenBookingWithGarment: (garment: string) => void;
}

const lookbookItems = [
  {
    code: "EXP-01",
    name: "Espresso Super 150s 3-Piece",
    category: "Bespoke 3-Piece Suit",
    fabric: "100% Merino Wool, 260 GSM (Biella, Italy)",
    cut: "Full floating horsehair canvas, wide peak lapel, double-jetted ticket pocket, natural horn buttons.",
    image: "/assets/hero/hanger_item_espresso.png",
    bgCard: "/assets/hero/card_item_espresso_suit.jpg",
    specs: ["Full Floating Canvas", "Milanese Buttonhole", "Surgeon Cuffs"],
  },
  {
    code: "EXP-02",
    name: "Royal Zardozi Raw Silk Sherwani",
    category: "Royal Zardozi Sherwani",
    fabric: "Hand-loomed Mulberry Raw Silk & Gold Bullion",
    cut: "Generational Mughal zardozi motifs hand-embroidered over 90 artisan hours. Draped royal velvet sash.",
    image: "/assets/hero/hanger_item_sherwani.png",
    bgCard: "/assets/hero/card_item_sherwani.jpg",
    specs: ["Pure Gold Bullion Wire", "Antique Floral Motifs", "Custom Velvet Stole"],
  },
  {
    code: "EXP-03",
    name: "Midnight Black Velvet Tuxedo",
    category: "Velvet Tuxedo",
    fabric: "Italian Cotton Velvet & Duchesse Silk Satin",
    cut: "Sculpted shawl collar in satin, single mother-of-pearl button, jetted pockets, grosgrain-striped trousers.",
    image: "/assets/hero/hanger_item_tuxedo.png",
    bgCard: "/assets/hero/card_item_tuxedo.jpg",
    specs: ["Silk Faille Shawl", "Satin Jetted Pockets", "Cupro Bemberg Lining"],
  },
  {
    code: "EXP-04",
    name: "Heritage Emerald Bandhgala",
    category: "Heritage Bandhgala",
    fabric: "Super 140s Wool & Mulberry Silk",
    cut: "High architectural mandarin collar, custom engraved brass crest buttons, tailored jodhpur taper.",
    image: "/assets/hero/hanger_item_emerald.png",
    bgCard: "/assets/hero/card_item_emerald_suit.jpg",
    specs: ["Architectural Collar", "Brass Crest Buttons", "Hand-Basted Chest"],
  },
  {
    code: "EXP-05",
    name: "Midnight Navy Double-Breasted",
    category: "Bespoke 3-Piece Suit",
    fabric: "Dormeuil British Flannel Wool",
    cut: "6x2 commanding button stance, pagoda roped shoulders, dramatic peak lapels, deep double vents.",
    image: "/assets/hero/hanger_item_navy.png",
    bgCard: "/assets/hero/card_item_navy_suit.jpg",
    specs: ["6x2 Stance", "Pagoda Roped Shoulders", "Bespoke Flannel Canvas"],
  },
];

export default function InteractiveLookbook({
  onOpenBookingWithGarment,
}: InteractiveLookbookProps) {
  const [activeItem, setActiveItem] = useState(0);

  return (
    <section id="lookbook" className="relative py-32 md:py-48 bg-[#080807] text-ivory border-t border-hairline overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20 pb-8 border-b border-hairline">
          <div>
            <div className="flex items-center gap-3 mb-4 mono-tag text-[10px] text-ivory-muted/70">
              <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
              <span>THE PERPETUAL ARCHIVE</span>
              <span>•</span>
              <span>CURATED SILHOUETTES</span>
            </div>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-display font-black uppercase tracking-tight text-ivory">
              BESPOKE <span className="font-serif italic font-normal text-gold">Lookbook</span>
            </h2>
          </div>
          <p className="font-mono text-xs sm:text-sm text-ivory-muted/80 max-w-md leading-relaxed">
            Every garment begins as raw imported cloth and 38 manual measurements. Hover and inspect the structural architecture of our signature silhouettes.
          </p>
        </div>

        {/* Grid of 5 Signature Masterpieces with Hover Physics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {lookbookItems.map((item, idx) => (
            <div
              key={item.code}
              onMouseEnter={() => setActiveItem(idx)}
              className="group relative rounded-3xl border border-hairline bg-ink-card overflow-hidden flex flex-col justify-between hover:border-gold/50 transition-all duration-500 shadow-xl"
            >
              {/* Image Frame */}
              <div className="relative w-full h-84 sm:h-96 bg-[#131211] p-6 flex items-center justify-center overflow-hidden">
                {/* Background Texture with Scale Hover Physics */}
                <div className="absolute inset-0 opacity-20 group-hover:opacity-35 transition-opacity duration-700">
                  <Image
                    src={item.bgCard}
                    alt={item.name}
                    fill
                    className="object-cover filter grayscale contrast-125 group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-card via-transparent to-transparent" />
                </div>

                {/* Floating Cutout Garment */}
                <div className="relative z-10 w-full h-full flex items-center justify-center transition-transform duration-500 ease-out group-hover:scale-110 group-hover:-translate-y-2">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-contain drop-shadow-[0_25px_40px_rgba(0,0,0,0.9)]"
                  />
                </div>

                {/* Top Corner Code Badge */}
                <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
                  <span className="mono-tag text-[10px] px-3 py-1 rounded-full bg-ink/80 backdrop-blur-md border border-hairline-gold text-gold font-bold">
                    {item.code}
                  </span>
                  <span className="mono-tag text-[9px] px-2.5 py-1 rounded-full bg-ink/60 backdrop-blur-md border border-white/10 text-ivory-muted">
                    {item.category}
                  </span>
                </div>
              </div>

              {/* Card Details Body */}
              <div className="p-7 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="font-display font-bold text-xl uppercase tracking-wide text-ivory group-hover:text-gold transition-colors mb-2">
                    {item.name}
                  </h3>
                  <p className="font-mono text-xs text-gold/90 mb-3">{item.fabric}</p>
                  <p className="font-mono text-xs text-ivory-muted/70 leading-relaxed mb-6">
                    {item.cut}
                  </p>
                </div>

                <div>
                  {/* Specs Tags */}
                  <div className="pt-4 border-t border-hairline/60 flex flex-wrap gap-2 mb-6">
                    {item.specs.map((sp, i) => (
                      <span
                        key={i}
                        className="mono-tag text-[9px] px-2.5 py-0.5 rounded border border-white/10 text-ivory-muted/70"
                      >
                        {sp}
                      </span>
                    ))}
                  </div>

                  {/* High Contrast Commission Action */}
                  <button
                    onClick={() => onOpenBookingWithGarment(item.category)}
                    type="button"
                    className="w-full py-3 px-5 rounded-xl border border-hairline bg-white/[0.04] hover:bg-gold hover:text-ink hover:border-gold text-ivory mono-tag text-xs font-bold flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer shadow-sm"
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
