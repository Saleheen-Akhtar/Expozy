"use client";

import Image from "next/image";
import { ArrowUpRight, ArrowDown } from "lucide-react";

interface MinimalHeroProps {
  onOpenBooking: () => void;
}

export default function MinimalHero({ onOpenBooking }: MinimalHeroProps) {
  return (
    <section className="relative w-full min-h-[92vh] flex flex-col justify-between pt-32 sm:pt-40 pb-16 px-6 md:px-12 bg-canvas">
      <div className="max-w-7xl mx-auto w-full my-auto">
        {/* Top Eyebrow Tag */}
        <div className="flex items-center gap-3 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-brass"></span>
          <span className="mono-tag text-ink-muted text-[11px]">
            Established 2002 • Shivaji Nagar, Bengaluru
          </span>
        </div>

        {/* Main Editorial Grid: Headline Left + Hero Photographic Focus Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Clear Typography & 3-Second Comprehension */}
          <div className="lg:col-span-7 space-y-8">
            <h1 className="font-serif italic font-normal text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] text-ink leading-[1.05] tracking-tight">
              Crafted for stature. <br />
              <span className="not-italic font-sans font-bold text-ink">
                Tailored for life.
              </span>
            </h1>

            <p className="font-sans text-base sm:text-lg text-ink-muted leading-relaxed max-w-xl">
              Expozy is an authentic bespoke tailoring house in Shivaji Nagar. For over two decades, our master cutters have engineered two-piece and three-piece suits, wedding sherwanis, and black-tie tuxedos cut to 38 body measurements with full floating canvas.
            </p>

            {/* Clear Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onOpenBooking}
                type="button"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-ink hover:bg-ink-soft text-canvas font-mono text-xs uppercase tracking-widest font-semibold transition-all duration-200 active:scale-[0.98] shadow-sm cursor-pointer"
              >
                <span>Reserve a Fitting</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href="#lookbook"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md border border-border-strong hover:border-ink text-ink font-mono text-xs uppercase tracking-widest transition-all duration-200"
              >
                <span>Explore Silhouettes</span>
                <ArrowDown className="w-3.5 h-3.5 text-ink-muted" />
              </a>
            </div>

            {/* Micro Credential Ledger */}
            <div className="pt-8 border-t border-border-subtle grid grid-cols-3 gap-6 max-w-lg">
              <div>
                <p className="font-serif italic text-2xl text-ink font-medium">38</p>
                <p className="mono-tag text-[10px] text-ink-muted mt-0.5">
                  Anatomical Points
                </p>
              </div>
              <div>
                <p className="font-serif italic text-2xl text-ink font-medium">22+</p>
                <p className="mono-tag text-[10px] text-ink-muted mt-0.5">
                  Years of Mastery
                </p>
              </div>
              <div>
                <p className="font-serif italic text-2xl text-ink font-medium">15k+</p>
                <p className="mono-tag text-[10px] text-ink-muted mt-0.5">
                  Groom Silhouettes
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Architecture Showcase */}
          <div className="lg:col-span-5">
            <div className="relative rounded-lg overflow-hidden border border-border-subtle bg-canvas-subtle p-3 shadow-sm">
              <div className="relative aspect-[3/4] w-full rounded overflow-hidden">
                <Image
                  src="/assets/hero/card_item_sherwani.jpg"
                  alt="Expozy Royal Wedding Sherwani with Handcrafted Zardozi"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover filter contrast-[1.05]"
                />
              </div>

              {/* Minimal caption */}
              <div className="p-3 flex items-center justify-between mono-tag text-[10px] text-ink-muted">
                <span>Royal Zardozi Raw Silk</span>
                <span className="text-brass">Shivaji Nagar Atelier</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
