"use client";

import Image from "next/image";

interface EnigmaHeroProps {
  onOpenBooking: () => void;
}

export default function EnigmaHero({ onOpenBooking }: EnigmaHeroProps) {
  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black text-[#FAF9F6] px-4 pt-24 pb-16 select-none"
    >
      {/* Background Decor & Atmospheric Gradient */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {/* Warm Terracotta / Amber Atmospheric Radiant Gradient */}
        <div
          className="absolute inset-0 w-full h-full opacity-80"
          style={{
            background:
              "radial-gradient(ellipse at 50% 100%, rgb(173, 102, 70) 0%, rgb(97, 57, 44) 38%, rgb(0, 0, 0) 78%)",
          }}
        />

        {/* Sacred Celestial Hairline Grid Lines */}
        <div className="absolute inset-0 w-full h-full opacity-20">
          <Image
            src="/assets/enigma/contact-lines.svg"
            alt=""
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Grand Celestial Elliptical Arc */}
        <div className="absolute top-0 left-0 right-0 h-full w-full opacity-35">
          <Image
            src="/assets/enigma/hero-arc.svg"
            alt=""
            fill
            className="object-contain object-top"
            priority
          />
        </div>

        {/* Painterly Renaissance Cloud Vortex Portal Ring */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85vw] max-w-[850px] aspect-[4/3] pointer-events-none opacity-90 animate-pulse duration-[8000ms]">
          <Image
            src="/assets/enigma/hero-clouds.webp"
            alt=""
            fill
            className="object-contain filter contrast-110 drop-shadow-[0_20px_60px_rgba(173,102,70,0.3)]"
            priority
          />
        </div>
      </div>

      {/* Hero Central Editorial Typographic Stack */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-[1000px] mx-auto">
        {/* Authentic Atelier Eyebrow */}
        <div className="mb-4">
          <span className="font-mono text-[10px] sm:text-xs tracking-[0.3em] uppercase text-[#E8D0A0]/90">
            EST. 2002 // SHIVAJI NAGAR // BENGALURU
          </span>
        </div>

        {/* Monumental High-Contrast Italic Serif Headline */}
        <h1 className="font-serif italic font-extralight text-5xl sm:text-7xl md:text-8xl lg:text-[100px] uppercase tracking-[-0.04em] leading-[0.92] text-[#FAF9F6] mb-6 drop-shadow-md">
          ARCHITECTS OF<br />
          THE BESPOKE SILHOUETTE
        </h1>

        {/* Authentic Tailoring Subtitle */}
        <p className="font-sans font-normal text-xs sm:text-sm uppercase tracking-[0.2em] text-white/80 mb-10 max-w-[620px] leading-relaxed">
          100% FLOATING HORSEHAIR CANVAS // SAVILE ROW TAILORING PROTOCOL
        </p>

        {/* The Signature Enigma Wireframe Elliptical Pill Button */}
        <button
          type="button"
          onClick={onOpenBooking}
          className="group relative inline-flex items-center justify-center w-[260px] h-[42px] rounded-[50%] border border-[#FAF9F6]/80 text-[#FAF9F6] hover:bg-[#FAF9F6] hover:text-black font-serif italic text-xs uppercase tracking-[0.2em] transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_30px_rgba(255,255,255,0.35)]"
        >
          <span>RESERVE BESPOKE FITTING</span>
        </button>
      </div>
    </section>
  );
}
