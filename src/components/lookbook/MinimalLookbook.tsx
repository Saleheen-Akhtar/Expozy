"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

interface MinimalLookbookProps {
  onOpenBookingWithGarment: (garment: string) => void;
}

const garments = [
  {
    code: "EXP-01",
    name: "Espresso Super 150s 3-Piece",
    silhouette: "Bespoke 3-Piece Suit",
    fabric: "100% Merino Wool, 260 GSM (Biella, Italy)",
    cut: "Full floating horsehair canvas, wide peak lapel, double-jetted ticket pocket, hand-sewn Milanese buttonhole, natural horn buttons.",
    image: "/assets/hero/hanger_item_espresso.png",
    specs: ["Full Floating Canvas", "Milanese Lapel", "Working Surgeon Cuffs"],
  },
  {
    code: "EXP-02",
    name: "Royal Zardozi Raw Silk Sherwani",
    silhouette: "Royal Zardozi Sherwani",
    fabric: "Hand-loomed Mulberry Raw Silk & Gold Bullion Wire",
    cut: "Generational Mughal zardozi motifs hand-embroidered across 90 artisan hours. Finished with an embroidered royal velvet sash.",
    image: "/assets/hero/hanger_item_sherwani.png",
    specs: ["Handcrafted Bullion Wire", "Antique Floral Motifs", "Velvet Stole"],
  },
  {
    code: "EXP-03",
    name: "Midnight Black Velvet Tuxedo",
    silhouette: "Velvet Tuxedo",
    fabric: "Italian Cotton Velvet & Duchesse Silk Satin",
    cut: "Sculpted shawl collar in satin, single mother-of-pearl button, jetted pockets, cupro lining, grosgrain-striped trousers.",
    image: "/assets/hero/hanger_item_tuxedo.png",
    specs: ["Silk Faille Shawl", "Satin Jetted Pockets", "Cupro Bemberg Lining"],
  },
  {
    code: "EXP-04",
    name: "Heritage Emerald Bandhgala",
    silhouette: "Heritage Bandhgala",
    fabric: "Super 140s Wool & Mulberry Silk Blend",
    cut: "High architectural mandarin collar, custom engraved brass crest buttons, hand-basted chest, tailored jodhpur taper.",
    image: "/assets/hero/hanger_item_emerald.png",
    specs: ["Architectural Collar", "Brass Crest Buttons", "Hand-Basted Chest"],
  },
  {
    code: "EXP-05",
    name: "Midnight Navy Double-Breasted",
    silhouette: "Bespoke 3-Piece Suit",
    fabric: "Dormeuil British Flannel Wool",
    cut: "6x2 commanding button stance, pagoda roped shoulders, dramatic peak lapels, deep double vents, full canvas.",
    image: "/assets/hero/hanger_item_navy.png",
    specs: ["6x2 Stance", "Pagoda Roped Shoulders", "Bespoke Flannel Canvas"],
  },
];

export default function MinimalLookbook({
  onOpenBookingWithGarment,
}: MinimalLookbookProps) {
  return (
    <section id="lookbook" className="py-24 sm:py-32 px-6 md:px-12 bg-canvas-subtle border-t border-border-subtle">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-8 border-b border-border-subtle">
          <div>
            <span className="mono-tag text-ink-muted text-[11px] block mb-2">
              Signature Collection
            </span>
            <h2 className="font-serif italic font-normal text-4xl sm:text-5xl text-ink">
              Bespoke Lookbook
            </h2>
          </div>
          <p className="font-sans text-sm text-ink-muted max-w-md leading-relaxed">
            Every garment begins with a blank roll of imported cloth and 38 manual measurements. Here is a curated selection of our bespoke silhouettes.
          </p>
        </div>

        {/* Garment Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {garments.map((item) => (
            <div
              key={item.code}
              className="rounded-lg border border-border-subtle hover:border-border-strong bg-canvas-card p-6 flex flex-col justify-between transition-all duration-300 shadow-sm"
            >
              <div>
                {/* Clean cutout frame */}
                <div className="relative aspect-[3/4] w-full rounded bg-canvas-subtle p-6 flex items-center justify-center mb-6 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-contain p-4 filter contrast-[1.05]"
                  />
                  <span className="absolute top-3 left-3 mono-tag text-[10px] px-2.5 py-1 rounded bg-canvas text-ink border border-border-subtle font-medium">
                    {item.code}
                  </span>
                </div>

                <div className="mb-2">
                  <span className="mono-tag text-[10px] text-brass block mb-1">
                    {item.silhouette}
                  </span>
                  <h3 className="font-serif italic text-2xl text-ink font-normal">
                    {item.name}
                  </h3>
                </div>

                <p className="font-mono text-xs text-ink-muted mb-2">
                  {item.fabric}
                </p>

                <p className="font-sans text-xs sm:text-sm text-ink-muted leading-relaxed mb-6">
                  {item.cut}
                </p>
              </div>

              <div>
                <div className="pt-4 border-t border-border-subtle flex flex-wrap gap-1.5 mb-5">
                  {item.specs.map((sp, i) => (
                    <span
                      key={i}
                      className="mono-tag text-[9px] px-2 py-0.5 rounded border border-border-subtle bg-canvas-subtle text-ink-muted"
                    >
                      {sp}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => onOpenBookingWithGarment(item.silhouette)}
                  type="button"
                  className="w-full py-2.5 px-4 rounded-md border border-border-strong hover:border-ink hover:bg-ink hover:text-canvas text-ink font-mono text-xs uppercase tracking-wider font-medium flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer"
                >
                  <span>Inquire Silhouette</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
