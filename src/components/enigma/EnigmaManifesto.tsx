"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface EnigmaManifestoProps {
  onOpenBooking: () => void;
}

export default function EnigmaManifesto({ onOpenBooking }: EnigmaManifestoProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const totalShift = () => track.scrollWidth - window.innerWidth;

      gsap.to(track, {
        x: () => -totalShift(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${totalShift()}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => setScrollProgress(self.progress),
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-black text-[#FAF9F6] select-none"
    >
      {/* Horizontal Sliding Track */}
      <div
        ref={trackRef}
        className="flex h-full will-change-transform"
        style={{ width: "300vw" }}
      >
        {/* ================= PANEL 1: THE ATELIER MANIFESTO ================= */}
        <div className="relative w-screen h-screen flex-shrink-0 flex items-center justify-center p-8 sm:p-16 overflow-hidden">
          {/* Celestial Arc Decor */}
          <div className="absolute inset-0 pointer-events-none opacity-20">
            <Image
              src="/assets/enigma/hero-arc.svg"
              alt=""
              fill
              className="object-contain"
            />
          </div>

          {/* Authentic Tailoring Cutout Left: Master Double-Breasted Suit (Zero Background) */}
          <div className="absolute left-2 sm:left-10 bottom-8 sm:bottom-12 w-[34vw] max-w-[360px] aspect-[3/4] pointer-events-none select-none z-10 flex flex-col items-center">
            <div className="relative w-full h-full filter drop-shadow-[0_25px_50px_rgba(0,0,0,0.9)] drop-shadow-[0_0_25px_rgba(232,208,160,0.15)] hover:scale-105 transition-transform duration-700">
              <Image
                src="/assets/hero/hero_cutout_gentleman.png"
                alt="Bespoke Double-Breasted Commission"
                fill
                className="object-contain object-bottom"
                priority
              />
            </div>
            <span className="mt-1 font-mono text-[9px] uppercase tracking-widest text-[#E8D0A0]/90 bg-black/70 px-3 py-1 rounded-full border border-white/10 backdrop-blur-md">
              Maison 01 // Tailored Culture
            </span>
          </div>

          {/* Authentic Tailoring Cutout Top Right: Black-Tie Tuxedo (Zero Background) */}
          <div className="absolute right-2 sm:right-14 top-6 sm:top-12 w-[30vw] max-w-[330px] aspect-[3/4] pointer-events-none select-none z-10 flex flex-col items-center">
            <div className="relative w-full h-full filter drop-shadow-[0_25px_50px_rgba(0,0,0,0.9)] drop-shadow-[0_0_25px_rgba(255,255,255,0.1)] hover:scale-105 transition-transform duration-700">
              <Image
                src="/assets/hero/hero_cutout_tuxedo.png"
                alt="Black-Tie Tuxedo Commission"
                fill
                className="object-contain object-top"
                priority
              />
            </div>
            <span className="mt-1 font-mono text-[9px] uppercase tracking-widest text-[#E8D0A0]/90 bg-black/70 px-3 py-1 rounded-full border border-white/10 backdrop-blur-md">
              Hand-Rolled Shawl Lapel
            </span>
          </div>

          {/* Panel 1 Center Editorial Content */}
          <div className="relative z-10 flex flex-col items-center text-center max-w-[700px] mx-auto px-4">
            <p className="font-sans text-xs sm:text-sm text-white/80 font-medium mb-3">
              We do not manufacture garments. We sculpt poise.<br />
              <span className="font-serif italic text-white/90">
                “Every commission begins with an individual paper blueprint, hand-drafted to flatter your frame.”
              </span>
            </p>

            <h2 className="font-serif italic font-extralight text-5xl sm:text-7xl md:text-8xl uppercase tracking-[-0.03em] text-[#FAF9F6] mb-8">
              THE ATELIER MANIFESTO
            </h2>

            <button
              type="button"
              onClick={onOpenBooking}
              className="w-[240px] h-[40px] rounded-[50%] border border-white/80 text-white hover:bg-white hover:text-black font-serif italic text-xs uppercase tracking-[0.2em] transition-all duration-300 mb-8 shadow-lg"
            >
              EXPLORE THE HERITAGE
            </button>

            <p className="font-sans text-xs sm:text-sm text-white/60 max-w-[480px] leading-relaxed">
              Operating across four dedicated houses in Shivaji Nagar since 2002. Every commission is hand-padded with floating Mongolian horsehair canvas and zero fused glue.
            </p>
          </div>
        </div>

        {/* ================= PANEL 2: THE 48-POINT BLUEPRINT ================= */}
        <div className="relative w-screen h-screen flex-shrink-0 flex items-center justify-center p-8 sm:p-16 overflow-hidden">
          {/* Celestial Grid Lines */}
          <div className="absolute inset-0 pointer-events-none opacity-20">
            <Image
              src="/assets/enigma/contact-lines.svg"
              alt=""
              fill
              className="object-cover"
            />
          </div>

          {/* Classical Cupid Sculpture */}
          <div className="absolute left-8 sm:left-20 top-20 w-[24vw] max-w-[280px] aspect-square pointer-events-none opacity-60">
            <Image
              src="/assets/enigma/find-price-cupid.webp"
              alt=""
              fill
              className="object-contain"
            />
          </div>

          {/* Panel 2 Content */}
          <div className="relative z-10 flex flex-col items-center text-center max-w-[850px] mx-auto px-4">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#E8D0A0] mb-3">
              SAVILE ROW PROTOCOL // ZERO FUSED GLUE
            </span>

            <h2 className="font-serif italic font-extralight text-5xl sm:text-7xl md:text-8xl uppercase tracking-[-0.03em] text-[#FAF9F6] mb-6">
              THE 48-POINT BLUEPRINT
            </h2>

            <p className="font-sans text-xs sm:text-sm text-white/70 max-w-[620px] leading-relaxed mb-10">
              98% of off-the-rack suits use synthetic adhesive that stiffens and bubbles under steam.
              At Expozy, master cutters Jamal Bhai and Parvez Master record 48 anatomical coordinates, drafting an individual paper blueprint that breathes and molds permanently to your posture.
            </p>

            {/* 3 Metric Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10 mb-10 w-full max-w-[680px]">
              <div className="p-4 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-md">
                <span className="block font-serif italic text-3xl text-[#E8D0A0]">48</span>
                <span className="font-mono text-[10px] uppercase text-white/50 tracking-wider">
                  Anatomical Coordinates
                </span>
              </div>
              <div className="p-4 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-md">
                <span className="block font-serif italic text-3xl text-[#E8D0A0]">100%</span>
                <span className="font-mono text-[10px] uppercase text-white/50 tracking-wider">
                  Floating Horsehair Canvas
                </span>
              </div>
              <div className="p-4 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-md">
                <span className="block font-serif italic text-3xl text-[#E8D0A0]">60+</span>
                <span className="font-mono text-[10px] uppercase text-white/50 tracking-wider">
                  Master Bench Hours
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenBooking}
              className="w-[240px] h-[40px] rounded-[50%] border border-white/80 text-white hover:bg-white hover:text-black font-serif italic text-xs uppercase tracking-[0.2em] transition-all duration-300 shadow-lg"
            >
              REQUEST BLUEPRINT
            </button>
          </div>
        </div>

        {/* ================= PANEL 3: THE 4 MAISONS ================= */}
        <div className="relative w-screen h-screen flex-shrink-0 flex items-center justify-center p-8 sm:p-16 overflow-hidden">
          <div className="relative z-10 flex flex-col items-center text-center max-w-[1100px] mx-auto w-full px-4">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#E8D0A0] mb-3">
              THE SHIVAJI NAGAR COMPASS // 04 HOUSES
            </span>

            <h2 className="font-serif italic font-extralight text-5xl sm:text-7xl md:text-8xl uppercase tracking-[-0.03em] text-[#FAF9F6] mb-8">
              THE FOUR MAISONS
            </h2>

            {/* 4 Houses Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full mb-10 text-left">
              {[
                {
                  num: "01",
                  name: "Tailored Culture",
                  spec: "Bespoke Suiting & Black-Tie Tuxedos",
                  loc: "109 Narayan Pillai St",
                },
                {
                  num: "02",
                  name: "House of Fabric",
                  spec: "4,000+ European Bolts (Scabal, Dormeuil)",
                  loc: "Commercial Street Cross",
                },
                {
                  num: "03",
                  name: "Designer Boutique",
                  spec: "Royal Zardozi Bridal Sherwanis",
                  loc: "O.T.C. Road",
                },
                {
                  num: "04",
                  name: "Creations",
                  spec: "Artisanal Separates & Express Delivery",
                  loc: "Main Guard Cross Rd",
                },
              ].map((m) => (
                <div
                  key={m.num}
                  className="p-5 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-md flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono text-xs text-[#E8D0A0] font-bold block mb-2">
                      MAISON [{m.num}]
                    </span>
                    <h4 className="font-serif italic text-lg text-white mb-1">
                      {m.name}
                    </h4>
                    <p className="font-sans text-xs text-white/60 mb-4">
                      {m.spec}
                    </p>
                  </div>
                  <span className="font-mono text-[10px] uppercase text-white/40">
                    {m.loc}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={onOpenBooking}
              className="w-[240px] h-[40px] rounded-[50%] border border-white/80 text-white hover:bg-white hover:text-black font-serif italic text-xs uppercase tracking-[0.2em] transition-all duration-300 shadow-lg"
            >
              VISIT THE MAISONS
            </button>
          </div>
        </div>
      </div>

      {/* Progress Bar Indicator at bottom */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-48 h-1 bg-white/10 rounded-full overflow-hidden pointer-events-none z-20">
        <div
          className="h-full bg-[#E8D0A0] transition-all duration-75"
          style={{ width: `${Math.max(10, scrollProgress * 100)}%` }}
        />
      </div>
    </section>
  );
}
