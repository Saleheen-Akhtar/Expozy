"use client";

import Image from "next/image";
import { ArrowUpRight, Compass, ShieldCheck, Sparkles, Layers } from "lucide-react";

interface GaplessMaisonsBentoProps {
  onOpenBooking: () => void;
}

export default function GaplessMaisonsBento({ onOpenBooking }: GaplessMaisonsBentoProps) {
  return (
    <section id="maisons" className="relative py-32 md:py-48 bg-[#0B0A09] text-ivory border-t border-hairline overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20 pb-8 border-b border-hairline">
          <div>
            <div className="flex items-center gap-3 mb-4 mono-tag text-[10px] text-ivory-muted/70">
              <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
              <span>THE FOUR MAISONS</span>
              <span>•</span>
              <span>SHIVAJI NAGAR GUILD</span>
            </div>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-display font-black uppercase tracking-tight text-ivory">
              ARCHITECTURAL <span className="font-serif italic font-normal text-gold">Branches</span>
            </h2>
          </div>
          <p className="font-mono text-xs sm:text-sm text-ivory-muted/80 max-w-md leading-relaxed">
            Four specialized ateliers operating in unison across Shivaji Nagar to engineer every nuance of western tailoring and Indian ceremonial couture.
          </p>
        </div>

        {/* Gapless Mathematically Interlocking Bento Grid (12 Columns, dense layout) */}
        <div className="grid grid-cols-12 grid-flow-dense gap-6 auto-rows-[280px]">

          {/* Card 1: Expozy Tailored Culture Flagship (Span 7 cols, 2 rows) */}
          <div className="col-span-12 lg:col-span-7 row-span-2 group relative rounded-3xl border border-hairline bg-ink-card overflow-hidden p-8 flex flex-col justify-between hover:border-gold/50 transition-all duration-500">
            {/* Background Image with Hover Physics */}
            <div className="absolute inset-0 z-0 overflow-hidden">
              <Image
                src="/assets/hero/card_item_espresso_suit.jpg"
                alt="Expozy Tailored Culture Flagship"
                fill
                className="object-cover filter brightness-[0.4] contrast-125 group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-pure via-ink-pure/50 to-transparent" />
            </div>

            {/* Top Micro-Header */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ink/70 backdrop-blur-md border border-hairline-gold">
                <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
                <span className="mono-tag text-[10px] text-gold">FLAGSHIP MENSWEAR</span>
              </div>
              <span className="mono-tag text-[10px] text-ivory-muted/70">
                109 NARAYAN PILLAI ST
              </span>
            </div>

            {/* Bottom Content */}
            <div className="relative z-10 pt-16">
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-display font-black uppercase tracking-tight text-ivory mb-3">
                Expozy Tailored Culture
              </h3>
              <p className="font-mono text-xs sm:text-sm text-ivory-muted max-w-lg leading-relaxed mb-6">
                The apex of western bespoke suiting. Specializing in two-piece and three-piece custom suits, velvet dinner jackets, black-tie tuxedos, and tailored trousers hand-basted with full floating canvas.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={onOpenBooking}
                  type="button"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ivory text-ink hover:bg-gold transition-colors font-mono text-xs uppercase tracking-wider font-bold cursor-pointer"
                >
                  <span>BOOK FLAGSHIP FITTING</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <span className="mono-tag text-[10px] text-ivory-muted/60">
                  EST. 2002 • 15,000+ SILHOUETTES
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Expozy House of Fabric (Span 5 cols, 1 row) */}
          <div className="col-span-12 sm:col-span-6 lg:col-span-5 row-span-1 group relative rounded-3xl border border-hairline bg-ink-card overflow-hidden p-6 sm:p-8 flex flex-col justify-between hover:border-gold/40 transition-all duration-500">
            <div className="absolute inset-0 z-0 overflow-hidden">
              <Image
                src="/assets/hero/hero_macro_lapel_tie.jpg"
                alt="Expozy House of Fabric"
                fill
                className="object-cover filter brightness-[0.35] contrast-125 group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-pure via-ink-pure/40 to-transparent" />
            </div>

            <div className="relative z-10 flex items-center justify-between">
              <span className="mono-tag text-[10px] text-gold">TEXTILE VAULT</span>
              <Layers className="w-4 h-4 text-ivory-muted/60 group-hover:text-gold transition-colors" />
            </div>

            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl font-display font-bold uppercase tracking-tight text-ivory mb-1">
                House of Fabric
              </h3>
              <p className="font-mono text-xs text-ivory-muted leading-relaxed">
                Direct curation of British Super 150s-180s merino wools, Italian cashmeres, pure Benarasi brocades, and hand-woven silks for royal wedding sherwanis.
              </p>
            </div>
          </div>

          {/* Card 3: 38-Point Anatomical Precision Fit (Span 5 cols, 1 row) */}
          <div className="col-span-12 sm:col-span-6 lg:col-span-5 row-span-1 group relative rounded-3xl border border-hairline bg-ink-card overflow-hidden p-6 sm:p-8 flex flex-col justify-between hover:border-gold/40 transition-all duration-500">
            <div className="relative z-10 flex items-center justify-between">
              <span className="mono-tag text-[10px] text-gold">THE MASTER CUT</span>
              <Compass className="w-4 h-4 text-ivory-muted/60 group-hover:text-gold transition-colors" />
            </div>

            <div className="relative z-10">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-3xl sm:text-4xl font-display font-black text-ivory">
                  38 POINTS
                </span>
                <span className="mono-tag text-[10px] text-gold">ANATOMICAL METRICS</span>
              </div>
              <p className="font-mono text-xs text-ivory-muted leading-relaxed">
                Accounting for shoulder pitch, natural slope, chest drop, and postural asymmetry. Every jacket is hand-drafted on raw paper before cloth is cut.
              </p>
            </div>
          </div>

          {/* Card 4: Expozy Designer Boutique (Span 6 cols, 1 row) */}
          <div className="col-span-12 sm:col-span-6 lg:col-span-6 row-span-1 group relative rounded-3xl border border-hairline bg-ink-card overflow-hidden p-6 sm:p-8 flex flex-col justify-between hover:border-gold/40 transition-all duration-500">
            <div className="absolute inset-0 z-0 overflow-hidden">
              <Image
                src="/assets/hero/card_item_accessories.jpg"
                alt="Expozy Designer Boutique"
                fill
                className="object-cover filter brightness-[0.35] contrast-125 group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-pure via-ink-pure/50 to-transparent" />
            </div>

            <div className="relative z-10 flex items-center justify-between">
              <span className="mono-tag text-[10px] text-gold">WOMEN'S COUTURE</span>
              <span className="mono-tag text-[10px] text-ivory-muted/70">
                BALAJI COMPLEX, SHOP 9
              </span>
            </div>

            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl font-display font-bold uppercase tracking-tight text-ivory mb-1">
                Designer Boutique
              </h3>
              <p className="font-mono text-xs text-ivory-muted leading-relaxed">
                Dedicated bridal studio crafting bespoke Pakistani suits, handcrafted embroidered kurtis, luxury co-ord sets, and festive evening silhouettes.
              </p>
            </div>
          </div>

          {/* Card 5: Expozy Creations (Span 6 cols, 1 row) */}
          <div className="col-span-12 sm:col-span-6 lg:col-span-6 row-span-1 group relative rounded-3xl border border-hairline bg-ink-card overflow-hidden p-6 sm:p-8 flex flex-col justify-between hover:border-gold/40 transition-all duration-500">
            <div className="relative z-10 flex items-center justify-between">
              <span className="mono-tag text-[10px] text-gold">HERITAGE STITCHING</span>
              <span className="mono-tag text-[10px] text-ivory-muted/70">
                MACKAN RD, SHIVAJI NAGAR
              </span>
            </div>

            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl font-display font-bold uppercase tracking-tight text-ivory mb-1">
                Expozy Creations
              </h3>
              <p className="font-mono text-xs text-ivory-muted leading-relaxed">
                Generational tailoring workshop handling intricate ethnic wedding attire, custom royal achkans, Nehru jackets, and precision alterations with master artisans.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
