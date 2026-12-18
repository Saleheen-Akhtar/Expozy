"use client";

import { ArrowUpRight } from "lucide-react";

interface HeroVisionBlockProps {
  onOpenBooking: () => void;
}

export default function HeroVisionBlock({ onOpenBooking }: HeroVisionBlockProps) {
  return (
    <div className="relative z-30 max-w-xl text-left pointer-events-auto">
      {/* Micro-Metadata Badge */}
      <div className="inline-flex items-center gap-2.5 px-3 py-1 mb-5 rounded-full border border-hairline-gold bg-ink/70 backdrop-blur-md">
        <span className="w-1.5 h-1.5 rounded-full bg-gold animate-ping"></span>
        <span className="mono-tag text-[10px] text-ivory tracking-widest">
          [MANIFESTO / 01] • EST. 2002
        </span>
      </div>

      {/* Hero Kinetic Headline */}
      <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight uppercase leading-[0.92] mb-5">
        <span className="block text-ivory font-serif italic tracking-normal">
          Tailored
        </span>
        <span className="block text-outline-ivory font-display hover:text-ivory transition-colors cursor-default">
          Culture
        </span>
      </h1>

      {/* Editorial Description as Architectural Plaque */}
      <div className="p-4 rounded-xl border border-hairline bg-ink/60 backdrop-blur-md max-w-md mb-7">
        <p className="text-xs sm:text-[13px] text-ivory-muted leading-relaxed font-mono">
          Never basic. Bespoke 3-piece suits, royal zardozi sherwanis, and velvet bandhgalas.
          Handcrafted over 60+ artisan hours in Shivaji Nagar, Bengaluru.
        </p>
      </div>

      {/* Magnetic Pill CTA with Atelier North Rolling Label */}
      <div className="flex flex-wrap items-center gap-4">
        <button
          onClick={onOpenBooking}
          type="button"
          className="group relative inline-flex items-center gap-4 px-6 py-3.5 rounded-full bg-ivory text-ink hover:bg-gold transition-all duration-300 font-mono text-xs uppercase tracking-widest font-semibold shadow-[0_10px_30px_rgba(0,0,0,0.5)] cursor-pointer"
        >
          <span className="rolling-link">
            <span className="link-label-default">BOOK PRIVATE FITTING</span>
            <span className="link-label-clone !text-ink">RESERVE ATELIER DOCKET</span>
          </span>
          <span className="w-6 h-6 rounded-full bg-ink/10 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
            <ArrowUpRight className="w-4 h-4 text-ink" />
          </span>
        </button>

        <a
          href="#categories"
          className="mono-tag text-ivory-muted/70 hover:text-gold transition-colors flex items-center gap-1.5 py-2 px-3 border border-transparent hover:border-hairline rounded-full"
        >
          <span>EXPLORE SILHOUETTES</span>
          <span>↓</span>
        </a>
      </div>
    </div>
  );
}
