"use client";

import { ArrowUpRight } from "lucide-react";

interface AboutSectionProps {
  onOpenBooking: () => void;
}

const services = [
  {
    num: "01",
    name: "BESPOKE SUITING",
    category: "SAVILE ROW INTEGRITY",
    desc: "Full floating horsehair canvas construction cut from British & Italian Super 130s-180s wools. Zero synthetic fusing for a jacket that moulds to your posture.",
    details: ["Full Floating Canvas", "Hand-Rolled Lapels", "Real Horn Buttons"],
  },
  {
    num: "02",
    name: "ROYAL COUTURE",
    category: "INDIAN HERITAGE",
    desc: "Heirloom wedding sherwanis and achkans intricately embroidered by generational zardozi artisans with pure metallic bullion wire and micro-motifs.",
    details: ["Handcrafted Zardozi", "Pure Raw Silk & Brocade", "Draped Silk Shawls"],
  },
  {
    num: "03",
    name: "EVENINGWEAR & TUXEDOS",
    category: "BLACK TIE GALA",
    desc: "Flawless red-carpet dinner jackets in deep midnight barathea wool and Italian velvet, lined with cupro silk and accented with silk grosgrain or satin.",
    details: ["Silk Faille Shawl Lapel", "Silk-Trimmed Jetted Pockets", "Custom Cummerbunds"],
  },
  {
    num: "04",
    name: "HERITAGE BANDHGALAS",
    category: "NOBLE SILHOUETTES",
    desc: "The pinnacle of royal formal elegance. Sculpted high mandarin collar, five-button closure, and anatomical chest curvature tailored for commanding poise.",
    details: ["Sculpted High Collar", "Heirloom Brass Monogram Buttons", "Bespoke Jodhpuri Cut"],
  },
];

export default function AboutSection({ onOpenBooking }: AboutSectionProps) {
  return (
    <section id="about" className="relative py-28 md:py-36 bg-[#0E0E0D] border-t border-hairline text-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        
        {/* Kinetic Header inspired by Atelier North WHO WE ARE */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-4 mono-tag text-[10px] text-ivory-muted/70">
            <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
            <span>[ABOUT / 01]</span>
            <span>•</span>
            <span>THE PHILOSOPHY OF EXPOZY</span>
          </div>

          <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-black uppercase tracking-tighter leading-[0.88] select-none">
            <span className="block text-ivory">WHO</span>
            <span className="block text-outline-ivory hover:text-ivory transition-colors duration-500">
              WE ARE
            </span>
          </h2>
        </div>

        {/* Lead Manifesto & Split Architectural Info (Atelier North Japanese Brutalist style) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pb-20 border-b border-hairline items-start">
          {/* Left Intro Text */}
          <div className="lg:col-span-6 space-y-6">
            <p className="font-serif italic text-2xl sm:text-3xl text-ivory leading-snug">
              &ldquo;We don’t stitch cloth off a standardized rack. We engineer a bespoke second skin for men of stature.&rdquo;
            </p>
            <p className="font-mono text-xs sm:text-sm text-ivory-muted/80 leading-relaxed max-w-lg">
              Founded in 2002 in Shivaji Nagar, Bengaluru, Expozy Tailored Culture bridges Savile Row sartorial tailoring with the regal opulence of Indian royal couture. Over 22 years, our master cutters have drafted patterns for over 15,000 groom and business silhouettes.
            </p>
            <div>
              <button
                onClick={onOpenBooking}
                type="button"
                className="group inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-hairline-gold hover:border-gold hover:bg-gold hover:text-ink text-ivory mono-tag text-xs transition-all duration-300"
              >
                <span>BOOK ATELIER VISIT</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>

          {/* Right Split Stat Blocks (Atelier North Style) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-6 rounded-2xl border border-hairline bg-white/[0.02] flex flex-col justify-between h-44">
              <span className="mono-tag text-[10px] text-ivory-muted/60">LOCATION PROTOCOL</span>
              <div>
                <p className="font-mono text-xs text-ivory-muted">Based in</p>
                <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-ivory">
                  BENGALURU
                </h3>
                <p className="font-mono text-[10px] text-gold mt-1">Shivaji Nagar Atelier</p>
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-hairline bg-white/[0.02] flex flex-col justify-between h-44">
              <span className="mono-tag text-[10px] text-ivory-muted/60">HERITAGE TIMESTAMP</span>
              <div>
                <p className="font-mono text-xs text-ivory-muted">Founded in</p>
                <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-ivory">
                  2002
                </h3>
                <p className="font-mono text-[10px] text-gold mt-1">22+ Years of Mastery</p>
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-hairline bg-white/[0.02] flex flex-col justify-between h-44">
              <span className="mono-tag text-[10px] text-ivory-muted/60">PRECISION METRICS</span>
              <div>
                <p className="font-mono text-xs text-ivory-muted">Captured</p>
                <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-ivory">
                  38 POINTS
                </h3>
                <p className="font-mono text-[10px] text-gold mt-1">Anatomical Body Measurements</p>
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-hairline bg-white/[0.02] flex flex-col justify-between h-44">
              <span className="mono-tag text-[10px] text-ivory-muted/60">LEGACY RECORD</span>
              <div>
                <p className="font-mono text-xs text-ivory-muted">Crafted</p>
                <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-ivory">
                  15,000+
                </h3>
                <p className="font-mono text-[10px] text-gold mt-1">Groom & Bespoke Silhouettes</p>
              </div>
            </div>
          </div>
        </div>

        {/* Services / Silhouettes Architectural Grid */}
        <div className="pt-20">
          <div className="flex items-center justify-between mb-10 pb-4 border-b border-hairline">
            <span className="mono-tag text-[11px] text-gold tracking-widest">[ATELIER DISCIPLINES]</span>
            <span className="mono-tag text-[11px] text-ivory-muted/60">DISCIPLINES // 01 — 04</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((svc) => (
              <div
                key={svc.num}
                className="group relative p-6 rounded-2xl border border-hairline bg-white/[0.02] hover:bg-white/[0.05] hover:border-gold/40 transition-all duration-500 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="mono-tag text-[11px] text-gold">/{svc.num}</span>
                    <span className="mono-tag text-[9px] text-ivory-muted/50 tracking-wider uppercase">
                      {svc.category}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg uppercase tracking-wide text-ivory group-hover:text-gold transition-colors mb-3">
                    {svc.name}
                  </h3>

                  <p className="font-mono text-xs text-ivory-muted/70 leading-relaxed mb-6">
                    {svc.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-hairline/60 space-y-1.5">
                  {svc.details.map((detail, idx) => (
                    <div key={idx} className="flex items-center gap-2 font-mono text-[10px] text-ivory-muted/60">
                      <span className="w-1 h-1 rounded-full bg-gold/70"></span>
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
