"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ArrowDown } from "lucide-react";

interface AwwwardsHeroProps {
  onOpenBooking: () => void;
}

export default function AwwwardsHero({ onOpenBooking }: AwwwardsHeroProps) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 80);

    let animationFrameId: number;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX / window.innerWidth - 0.5;
      targetY = e.clientY / window.innerHeight - 0.5;
    };

    const handleMouseLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const updateParallax = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      setOffset({ x: currentX, y: currentY });
      animationFrameId = requestAnimationFrame(updateParallax);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave);
    animationFrameId = requestAnimationFrame(updateParallax);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const bgX = offset.x * 10;
  const bgY = offset.y * 6;
  const wordX = offset.x * -18;
  const wordY = offset.y * -10;
  const modelX = offset.x * -32;
  const modelY = offset.y * -16;

  return (
    <section className="relative w-full min-h-[94vh] lg:min-h-screen flex flex-col justify-between overflow-hidden bg-ink-pure pt-28 pb-10">
      {/* 2.5D Multi-Layer Spatial Backdrop Engine */}
      <div className="absolute inset-0 w-full h-full overflow-hidden select-none pointer-events-none">
        {/* Layer 1: Palace Atelier Architectural Walls */}
        <div
          className="absolute inset-0 w-full h-full will-change-transform transition-opacity duration-1000"
          style={{
            transform: `scale(1.06) translate3d(${bgX}px, ${bgY}px, 0)`,
            opacity: isLoaded ? 1 : 0,
          }}
        >
          <Image
            src="/assets/hero/hero_royal_walls_bg.jpg"
            alt="Royal Palace Atelier Background"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center filter brightness-[0.88] contrast-[1.05]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-pure via-ink-pure/45 to-ink-pure/75" />
        </div>

        {/* Layer 1.5: Live Vector Typography "EXPOZY" */}
        <div
          className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 z-10 w-full max-w-[1600px] px-4 flex items-center justify-center will-change-transform"
          style={{
            transform: `translate3d(calc(-50% + ${wordX}px), calc(-50% + ${wordY}px), 0)`,
          }}
        >
          <svg
            viewBox="0 0 1600 320"
            className={`w-[94%] h-auto overflow-visible transition-all duration-1000 ease-out opacity-40 ${
              isLoaded ? "scale-100" : "scale-95"
            }`}
          >
            <text
              x="800"
              y="245"
              className="font-serif font-semibold tracking-[0.14em]"
              textAnchor="middle"
              fill="#F6EFE5"
              style={{
                fontSize: "270px",
                fontFamily: "var(--font-serif), 'Cormorant Garamond', serif",
                filter: "drop-shadow(0 20px 45px rgba(0, 0, 0, 0.85))",
              }}
            >
              EXPOZY
            </text>
          </svg>
        </div>

        {/* Layer 2: Model in Royal Zardozi Sherwani Cutout */}
        <div
          className="absolute inset-0 w-full h-full z-20 flex items-center justify-center will-change-transform"
          style={{
            transform: `translate3d(${modelX}px, ${modelY}px, 0)`,
          }}
        >
          <div
            className={`relative w-full h-full transition-all duration-1000 ease-out ${
              isLoaded ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src="/assets/hero/hero_royal_model_cutout.png"
              alt="Expozy Bespoke Royal Cutout"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center drop-shadow-[0_25px_50px_rgba(0,0,0,0.65)]"
            />
          </div>
        </div>

        {/* Ambient Radial Illumination */}
        <div className="absolute inset-0 z-25 pointer-events-none bg-[radial-gradient(circle_at_50%_35%,rgba(212,175,55,0.08)_0%,transparent_65%)]" />
      </div>

      {/* Foreground Hero Narrative: Strict 2-Line Iron Rule with Ultra-Wide Container */}
      <div className="relative z-30 max-w-6xl w-full mx-auto px-6 md:px-10 my-auto text-left pointer-events-auto">
        <div className="max-w-2xl">
          {/* Massive 2-Line Headline with Inline Typography Image */}
          <h1 className="w-full text-ivory font-display font-black uppercase tracking-tight leading-[0.92] text-5xl sm:text-6xl md:text-7xl lg:text-8xl select-none mb-6">
            <span className="inline-flex items-center flex-wrap gap-x-3">
              <span className="font-serif italic font-normal tracking-normal text-ivory">
                Tailored
              </span>
              {/* Inline Typography Image Pill (Component Arsenal Rule) */}
              <span
                className="inline-block w-20 sm:w-24 h-9 sm:h-11 rounded-full align-middle bg-cover bg-center border border-hairline-gold shadow-lg filter contrast-125 mx-1"
                style={{
                  backgroundImage: 'url(/assets/hero/hero_macro_lapel_tie.jpg)',
                }}
                title="Hand-basted Lapel Canvas"
              />
            </span>
            <span className="block text-outline-ivory hover:text-ivory transition-colors duration-500 cursor-default">
              Culture
            </span>
          </h1>

          {/* High-Impact Editorial Summary Plaque */}
          <div className="p-4 rounded-xl border border-hairline bg-ink-pure/60 backdrop-blur-md max-w-lg mb-8 shadow-xl">
            <p className="font-mono text-xs sm:text-[13px] text-ivory-muted leading-relaxed">
              Never bought off the rack. Handcrafted Savile Row 3-piece suiting, royal zardozi wedding sherwanis, and velvet bandhgalas cut to 38 anatomical points in Shivaji Nagar, Bengaluru since 2002.
            </p>
          </div>

          {/* Exactly Two High-Contrast CTAs */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={onOpenBooking}
              type="button"
              className="group relative inline-flex items-center gap-3.5 px-7 py-4 rounded-full bg-ivory text-ink hover:bg-gold hover:text-ink font-mono text-xs uppercase tracking-widest font-bold shadow-[0_12px_35px_rgba(0,0,0,0.6)] transition-all duration-300 cursor-pointer"
            >
              <span>RESERVE ATELIER FITTING</span>
              <ArrowUpRight className="w-4 h-4 text-ink transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>

            <a
              href="#maisons"
              className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full border border-hairline hover:border-gold hover:bg-white/[0.04] text-ivory font-mono text-xs uppercase tracking-widest transition-all duration-300"
            >
              <span>DISCOVER THE MAISONS</span>
              <ArrowDown className="w-4 h-4 text-gold" />
            </a>
          </div>
        </div>
      </div>

      {/* Architectural Bottom Docket Indicator */}
      <div className="relative z-30 max-w-7xl w-full mx-auto px-6 md:px-10 mt-auto pt-8 border-t border-hairline flex flex-col sm:flex-row items-center justify-between gap-4 mono-tag text-[10px] text-ivory-muted/60 pointer-events-auto">
        <div className="flex items-center gap-4">
          <span className="text-gold">EXPOZY ATELIER // BANGALORE</span>
          <span>•</span>
          <span>4 MAISONS • 22+ YEARS MASTERY</span>
        </div>
        <div className="flex items-center gap-3">
          <a href="#lookbook" className="hover:text-gold transition-colors">
            LOOKBOOK ARCHIVE [↓]
          </a>
          <span>•</span>
          <a href="#protocol" className="hover:text-gold transition-colors">
            7-STAGE PROTOCOL [→]
          </a>
        </div>
      </div>
    </section>
  );
}
