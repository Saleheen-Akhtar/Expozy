"use client";

import { MessageSquare, Layers, Palette, Ruler, CheckCircle2, Scissors, Award } from "lucide-react";

const stages = [
  {
    num: "01",
    title: "PRIVATE CONSULTATION",
    subtitle: "LIFESTYLE & OCCASION",
    icon: MessageSquare,
    desc: "A collaborative dialogue at our Shivaji Nagar atelier understanding your posture, personal style goals, and wedding or formal event requirements.",
  },
  {
    num: "02",
    title: "TEXTILE CURATION",
    subtitle: "WORLD CLOTH ARCHIVE",
    icon: Layers,
    desc: "Direct hand-selection from our House of Fabric vault: imported Super 150s-180s merino wools, Italian velvets, and pure Mulberry raw silks.",
  },
  {
    num: "03",
    title: "ARCHITECTURAL DRAFTING",
    subtitle: "BESPOKE BLUEPRINT",
    icon: Palette,
    desc: "Sculpting individual lapel widths, gorge heights, button stances, silk cupro linings, and hand-embroidered personalized crests.",
  },
  {
    num: "04",
    title: "38-POINT ANATOMICAL FIT",
    subtitle: "POSTURAL MAPPING",
    icon: Ruler,
    desc: "Capturing 38 manual metrics to map shoulder slope, chest curvature, arm pitch, and standing stance. We draft a dedicated paper pattern.",
  },
  {
    num: "05",
    title: "THE BASTED TRIAL FITTING",
    subtitle: "THE FLOATING SKELETON",
    icon: CheckCircle2,
    desc: "You try on the unlined floating horsehair canvas skeleton. Sleeve pitch and waist suppression are pinned and re-sculpted in real time.",
  },
  {
    num: "06",
    title: "ARTISANAL PRODUCTION",
    subtitle: "60+ HAND-HOURS",
    icon: Scissors,
    desc: "Hand-padding canvas, sewing silk Milanese boutonnières, setting horn buttons, and hand-embroidery by generational zardozi artisans.",
  },
  {
    num: "07",
    title: "FINAL WARDROBE ARCHIVE",
    subtitle: "LIFETIME REGISTRY",
    icon: Award,
    desc: "Final fitting inspection and registration of your bespoke paper master pattern in our permanent Shivaji Nagar archive for future commissions.",
  },
];

export default function SevenStageProtocol() {
  return (
    <section id="protocol" className="relative py-32 md:py-48 bg-[#0B0A09] text-ivory border-t border-hairline overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        {/* Section Header */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-4 mono-tag text-[10px] text-ivory-muted/70">
            <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
            <span>THE 7-STAGE BESPOKE PROTOCOL</span>
            <span>•</span>
            <span>UNCOMPROMISING PRECISION</span>
          </div>
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-display font-black uppercase tracking-tight text-ivory">
            FROM THREAD TO <span className="font-serif italic font-normal text-gold">Masterpiece</span>
          </h2>
          <p className="font-mono text-xs sm:text-sm text-ivory-muted/80 max-w-xl mt-3 leading-relaxed">
            Unlike ready-made garments glued with chemical synthetic fusing, an Expozy silhouette is engineered across seven verified checkpoints over 22 days.
          </p>
        </div>

        {/* Seven Stage Horizontal / Vertical Flow */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4">
          {stages.map((stage) => {
            const Icon = stage.icon;
            return (
              <div
                key={stage.num}
                className="group relative p-6 rounded-2xl border border-hairline bg-ink-card hover:bg-white/[0.04] hover:border-gold/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-sm text-gold font-bold">
                      {stage.num}
                    </span>
                    <Icon className="w-4 h-4 text-ivory-muted/50 group-hover:text-gold transition-colors" />
                  </div>

                  <span className="mono-tag text-[9px] text-ivory-muted/60 block mb-1.5">
                    {stage.subtitle}
                  </span>

                  <h3 className="font-display font-bold text-sm uppercase tracking-wide text-ivory group-hover:text-gold transition-colors mb-3 leading-snug">
                    {stage.title}
                  </h3>

                  <p className="font-mono text-xs text-ivory-muted/70 leading-relaxed">
                    {stage.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-hairline/60">
                  <span className="mono-tag text-[8px] text-gold/80 flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-gold"></span>
                    <span>VERIFIED STEP</span>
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
