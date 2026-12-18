"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

interface MinimalMaisonsProps {
  onOpenBooking: () => void;
}

const maisons = [
  {
    name: "Expozy Tailored Culture",
    role: "Flagship Bespoke Menswear",
    address: "109, Narayan Pillai Street, Shivaji Nagar",
    desc: "The home of western bespoke tailoring. Specializing in two-piece and three-piece custom suits, velvet dinner jackets, black-tie tuxedos, and hand-cut trousers with full floating horsehair canvas.",
    image: "/assets/hero/card_item_espresso_suit.jpg",
    tag: "Western Suiting",
  },
  {
    name: "Expozy House of Fabric",
    role: "Curated Textile Vault",
    address: "Bharati Nagar, Shivaji Nagar",
    desc: "Direct mill imports of British and Italian Super 150s-180s merino wools, cashmeres, pure Irish linens, alongside hand-loomed Mulberry raw silks and Benarasi brocades.",
    image: "/assets/hero/hero_macro_lapel_tie.jpg",
    tag: "Imported Textiles",
  },
  {
    name: "Expozy Designer Boutique",
    role: "Women's Couture & Bridal",
    address: "Shop 9, Balaji Complex, 214 Narayan Pillai St",
    desc: "A dedicated women's salon crafting designer Pakistani suits, bridal lehengas, hand-embroidered kurtis, and bespoke ethnic co-ord sets tailored to exact measurements.",
    image: "/assets/hero/card_item_accessories.jpg",
    tag: "Bridal & Ethnic",
  },
  {
    name: "Expozy Creations",
    role: "Master Stitching Workshop",
    address: "Mackan Road, Bharati Nagar",
    desc: "Our master craft workshop. Generational artisans execute intricate hand-embroidery, royal sherwanis, bandhgalas, and precision alterations under master cutter supervision.",
    image: "/assets/hero/card_item_bandhgala.jpg",
    tag: "Royal Couture",
  },
];

export default function MinimalMaisons({ onOpenBooking }: MinimalMaisonsProps) {
  return (
    <section id="maisons" className="py-24 sm:py-32 px-6 md:px-12 bg-canvas border-t border-border-subtle">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-8 border-b border-border-subtle">
          <div>
            <span className="mono-tag text-ink-muted text-[11px] block mb-2">
              The Four Maisons
            </span>
            <h2 className="font-serif italic font-normal text-4xl sm:text-5xl text-ink">
              Our Bangalore Ateliers
            </h2>
          </div>
          <p className="font-sans text-sm text-ink-muted max-w-md leading-relaxed">
            Four specialized spaces operating in Shivaji Nagar to craft every dimension of western bespoke tailoring, curated textiles, and Indian ceremonial wear.
          </p>
        </div>

        {/* 4 Clean Editorial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {maisons.map((item, idx) => (
            <div
              key={idx}
              className="group rounded-lg border border-border-subtle hover:border-border-strong bg-canvas-card p-6 flex flex-col justify-between transition-all duration-300"
            >
              <div>
                <div className="relative aspect-[16/10] w-full rounded overflow-hidden mb-6 bg-canvas-subtle">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 600px"
                    className="object-cover filter contrast-[1.03] group-hover:scale-102 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="mono-tag text-[10px] px-2.5 py-1 rounded bg-canvas/90 backdrop-blur-sm text-ink border border-border-subtle font-medium">
                      {item.tag}
                    </span>
                  </div>
                </div>

                <div className="flex items-baseline justify-between mb-2">
                  <h3 className="font-serif text-2xl font-normal italic text-ink">
                    {item.name}
                  </h3>
                  <span className="mono-tag text-[10px] text-brass">
                    {item.role}
                  </span>
                </div>

                <p className="mono-tag text-[10px] text-ink-muted mb-3">
                  {item.address}
                </p>

                <p className="font-sans text-xs sm:text-sm text-ink-muted leading-relaxed mb-6">
                  {item.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-border-subtle flex items-center justify-between">
                <button
                  onClick={onOpenBooking}
                  type="button"
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-ink hover:text-brass transition-colors cursor-pointer"
                >
                  <span>Book Consultation</span>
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
