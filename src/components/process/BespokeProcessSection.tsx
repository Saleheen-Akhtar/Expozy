"use client";

import { CheckCircle2, Scissors, Ruler, Layers, Sparkles } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "38-POINT ANATOMICAL MEASUREMENT",
    timeframe: "45 MINUTES",
    icon: Ruler,
    desc: "We analyze shoulder slope, chest drop, spinal curvature, and standing stance. No two human frames are identical; our measurements capture posture in three dimensions.",
  },
  {
    step: "02",
    title: "HAND-DRAFTED PAPER PATTERN",
    timeframe: "STAGE TWO",
    icon: Scissors,
    desc: "Our Master Cutter drafts a dedicated two-dimensional paper pattern exclusively for your body measurements, preserving your bespoke master docket in our archive.",
  },
  {
    step: "03",
    title: "FLOATING HORSEHAIR BASTE",
    timeframe: "STAGE THREE",
    icon: Layers,
    desc: "The jacket skeleton is stitched with loose white basting thread and genuine horsehair canvas. Zero synthetic adhesives. The canvas will naturally contour to your chest warmth over decades.",
  },
  {
    step: "04",
    title: "THE BASTED FITTING TRIAL",
    timeframe: "STAGE FOUR",
    icon: CheckCircle2,
    desc: "You step into the unlined skeleton at our Shivaji Nagar atelier. Sleeve pitch, collar hug, and waist suppression are pinned and re-sculpted in real time.",
  },
  {
    step: "05",
    title: "HAND-FINISHING & ARCHIVE",
    timeframe: "FINAL DELIVERY",
    icon: Sparkles,
    desc: "60+ artisan hours culminating in silk-sewn Milanese boutonnières, horn button setting, hand-pressed contours, and registration into the Expozy Heritage Registry.",
  },
];

export default function BespokeProcessSection() {
  return (
    <section className="relative py-28 md:py-36 bg-[#0E0E0D] border-t border-hairline text-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        {/* Section Header */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-4 mono-tag text-[10px] text-ivory-muted/70">
            <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
            <span>[METHODOLOGY / 03]</span>
            <span>•</span>
            <span>THE 5-STAGE BESPOKE PROTOCOL</span>
          </div>

          <h2 className="text-4xl sm:text-6xl md:text-7xl font-display font-black uppercase tracking-tighter leading-tight text-ivory">
            FROM CLOTH TO <span className="text-serif italic font-normal text-gold">Masterpiece</span>
          </h2>
          <p className="font-mono text-xs text-ivory-muted/70 max-w-xl mt-3 leading-relaxed">
            Unlike ready-made garments glued with chemical fusing, an Expozy garment is an architectural sculpture constructed piece by piece.
          </p>
        </div>

        {/* Step-by-Step Architectural Pipeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="group relative p-6 rounded-2xl border border-hairline bg-white/[0.02] hover:bg-white/[0.05] hover:border-gold/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="mono-tag text-xs text-gold font-bold">[{item.step}]</span>
                    <Icon className="w-4 h-4 text-ivory-muted/50 group-hover:text-gold transition-colors" />
                  </div>

                  <span className="mono-tag text-[9px] text-ivory-muted/50 block mb-2">
                    {item.timeframe}
                  </span>

                  <h3 className="font-display font-bold text-sm uppercase tracking-wide text-ivory group-hover:text-gold transition-colors mb-3 leading-snug">
                    {item.title}
                  </h3>

                  <p className="font-mono text-xs text-ivory-muted/70 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-hairline/60">
                  <span className="mono-tag text-[9px] text-gold/80 flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-gold"></span>
                    <span>VERIFIED CRAFT</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
