"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

interface HeroIndexDockProps {
  onOpenBooking: () => void;
}

const dockItems = [
  {
    index: "01",
    tag: "SUITS",
    title: "BESPOKE 3-PIECE",
    fabric: "Super 150s Merino Wool",
    image: "/assets/hero/hanger_item_espresso.png",
    accent: "#D4AF37",
  },
  {
    index: "02",
    tag: "COUTURE",
    title: "ROYAL SHERWANIS",
    fabric: "Hand-carved Zardozi & Raw Silk",
    image: "/assets/hero/hanger_item_sherwani.png",
    accent: "#C29B38",
  },
  {
    index: "03",
    tag: "EVENING",
    title: "TUXEDOS & BANDHGALAS",
    fabric: "Black Tie Italian Velvet",
    image: "/assets/hero/hanger_item_tuxedo.png",
    accent: "#8B95A5",
  },
  {
    index: "04",
    tag: "ATELIER",
    title: "PRIVATE APPOINTMENT",
    fabric: "Shivaji Nagar Fitting Room",
    image: "/assets/hero/card_item_accessories.jpg",
    accent: "#D4AF37",
    isAction: true,
  },
];

export default function HeroIndexDock({ onOpenBooking }: HeroIndexDockProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <div className="relative z-30 w-full border-t border-hairline bg-ink/80 backdrop-blur-xl pointer-events-auto">
      {/* Top micro-bar: Scroll indicator & status */}
      <div className="hidden sm:flex items-center justify-between px-6 md:px-10 py-2 border-b border-hairline/60 mono-tag text-[10px] text-ivory-muted/60">
        <div className="flex items-center gap-3">
          <span className="text-gold">[ARCHITECTURAL INDEX]</span>
          <span>•</span>
          <span>4 KEY SILHOUETTES AVAILABLE FOR IMMEDIATE CONSULTATION</span>
        </div>
        <div className="flex items-center gap-2">
          <span>INTERACTIVE RAIL</span>
          <span>[+]</span>
        </div>
      </div>

      {/* 4-Column Grid inspired by Atelier North */}
      <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-hairline">
        {dockItems.map((item, idx) => (
          <div
            key={item.index}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            onClick={() => {
              if (item.isAction) onOpenBooking();
            }}
            className={`group relative p-4 md:p-6 cursor-pointer transition-all duration-300 ${
              hoveredIdx === idx
                ? "bg-white/[0.04]"
                : "bg-transparent hover:bg-white/[0.02]"
            }`}
          >
            {/* Header Micro-metadata */}
            <div className="flex items-center justify-between mb-2">
              <span className="mono-tag text-[10px] text-ivory-muted/70 group-hover:text-gold transition-colors">
                [{item.index} / {item.tag}]
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-ivory-muted/50 group-hover:text-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
            </div>

            {/* Title */}
            <h3 className="font-display font-semibold text-xs md:text-sm text-ivory tracking-wider uppercase mb-1">
              {item.title}
            </h3>

            {/* Fabric Subtext */}
            <p className="font-mono text-[10px] text-ivory-muted/60 truncate">
              {item.fabric}
            </p>

            {/* Floating Image Preview on Hover (Atelier North Signature) */}
            <div
              className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-4 pointer-events-none transition-all duration-500 ease-out z-50 ${
                hoveredIdx === idx
                  ? "opacity-100 translate-y-0 scale-100"
                  : "opacity-0 translate-y-3 scale-95"
              }`}
            >
              <div className="w-44 p-2.5 rounded-xl border border-hairline-gold bg-ink-pure/95 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] text-center">
                <div className="relative w-full h-32 rounded-lg overflow-hidden mb-2 bg-ink/60 border border-white/5">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-contain p-2"
                  />
                </div>
                <p className="mono-tag text-[9px] text-gold">{item.tag}</p>
                <p className="font-serif italic text-xs text-ivory mt-0.5">{item.fabric}</p>
              </div>
            </div>

            {/* Bottom active indicator line */}
            <div
              className={`absolute bottom-0 left-0 h-[2px] bg-gold transition-all duration-300 ${
                hoveredIdx === idx ? "w-full" : "w-0"
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
