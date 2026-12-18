"use client";

import { useState } from "react";

interface LayerInfo {
  id: string;
  name: string;
  material: string;
  role: string;
  detail: string;
}

const layers: LayerInfo[] = [
  {
    id: "01",
    name: "The Superfine Wool Shell",
    material: "Scabal Super 150s / Dormeuil Barathea",
    role: "Outer Armor & Drape",
    detail:
      "High-twist worsted wool spun in England and Italy. Naturally wrinkle-resistant and breathable, absorbing moisture while holding an immaculate crease in Bengaluru's tropical climate.",
  },
  {
    id: "02",
    name: "The Floating Horsehair Canvas",
    material: "Natural Mongolian Horsehair & Camel Wool",
    role: "Internal Architecture (Zero Glue)",
    detail:
      "A free-floating canvas suspended between the cloth and lining. Stitched loosely with floating baste thread, allowing the fabric to breathe and mold permanently to your anatomical chest shape.",
  },
  {
    id: "03",
    name: "Hand Pad-Stitched Lapel Roll",
    material: "Pure Silk Tailoring Thread",
    role: "Three-Dimensional Lapel Poise",
    detail:
      "Over 400 micro V-stitches executed by hand under the lapel. Unlike stiff machine-pressed creased lapels, pad-stitching creates a rolling, fluid lapel that rolls gracefully across the chest.",
  },
  {
    id: "04",
    name: "Hand-Felled Mulberry Silk Lining",
    material: "100% Bemberg Cupro & Mulberry Silk",
    role: "Frictionless Interior Comfort",
    detail:
      "Breathable, anti-static silk lining hand-felled at the armholes, shoulder seams, and bottom hem to allow complete range of motion without pulling or tugging at the shirt.",
  },
];

export default function AtelierAnatomy() {
  const [activeLayer, setActiveLayer] = useState<number>(1);

  return (
    <section
      id="anatomy"
      className="relative w-full py-28 sm:py-40 px-4 sm:px-8 text-white"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Eyebrow & Section Headline */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 sm:mb-20 pb-6 border-b border-white/10">
          <div>
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.25em] text-[#E8D0A0] uppercase block mb-2">
              THE INVISIBLE ARCHITECTURE // SAVILE ROW PRINCIPLE
            </span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-sans font-bold tracking-tight text-white">
              Why Floating Canvas Matters.
            </h2>
          </div>

          <div className="text-left md:text-right max-w-[380px]">
            <p className="text-xs sm:text-sm text-white/60 font-sans leading-relaxed">
              98% of ready-to-wear suits use synthetic glue that bubbles under steam.
              At Expozy, our internal skeleton is stitched by hand from natural horsehair.
            </p>
          </div>
        </div>

        {/* Double-Bezel Anatomy Interactive Showcase */}
        <div className="p-2 sm:p-3 rounded-[2rem] bg-white/[0.02] backdrop-blur-2xl border border-white/[0.08] shadow-2xl mb-16">
          <div className="rounded-[calc(2rem-0.75rem)] bg-black/40 border border-white/[0.06] p-6 sm:p-10 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
              {/* Left: Layer Selector (5 Cols) */}
              <div className="lg:col-span-5 flex flex-col gap-3">
                <span className="font-mono text-[10px] uppercase tracking-widest text-white/40 mb-2">
                  DISSECT THE 4 SUITING LAYERS //
                </span>
                {layers.map((layer, idx) => {
                  const isSelected = activeLayer === idx;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setActiveLayer(idx)}
                      className={`text-left p-4 sm:p-5 rounded-2xl transition-all duration-300 flex items-start justify-between border ${
                        isSelected
                          ? "bg-white text-black border-white shadow-xl"
                          : "bg-white/[0.03] text-white border-white/[0.08] hover:border-white/20 hover:bg-white/[0.06]"
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className={`font-mono text-[11px] font-semibold ${
                              isSelected ? "text-black/60" : "text-[#E8D0A0]"
                            }`}
                          >
                            [{layer.id}]
                          </span>
                          <h3 className="font-sans font-bold text-sm sm:text-base tracking-tight">
                            {layer.name}
                          </h3>
                        </div>
                        <span
                          className={`font-mono text-[10px] uppercase tracking-wider block ${
                            isSelected ? "text-black/70" : "text-white/50"
                          }`}
                        >
                          {layer.material}
                        </span>
                      </div>

                      <span
                        className={`font-mono text-xs ${
                          isSelected ? "text-black font-bold" : "text-white/30"
                        }`}
                      >
                        {isSelected ? "●" : "○"}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right: Active Layer Inspection Card (7 Cols) */}
              <div className="lg:col-span-7 bg-white/[0.04] border border-white/10 rounded-2xl p-6 sm:p-10 shadow-inner flex flex-col justify-between min-h-[380px]">
                <div>
                  <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
                    <span className="font-mono text-xs font-semibold text-[#E8D0A0] uppercase bg-white/[0.06] px-3 py-1 rounded-full border border-white/10">
                      LAYER [{layers[activeLayer].id}] ARCHITECTURE
                    </span>
                    <span className="font-mono text-xs text-white/50 uppercase tracking-widest">
                      {layers[activeLayer].role}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-sans font-bold tracking-tight text-white mb-2">
                    {layers[activeLayer].name}
                  </h3>

                  <p className="font-mono text-xs text-[#E8D0A0] uppercase tracking-widest mb-6">
                    MATERIAL // {layers[activeLayer].material}
                  </p>

                  <p className="text-sm sm:text-base text-white/75 font-sans leading-relaxed">
                    {layers[activeLayer].detail}
                  </p>
                </div>

                <div className="pt-6 mt-8 border-t border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#E8D0A0] animate-pulse" />
                    <span className="font-mono text-[11px] text-white/60 uppercase tracking-wider">
                      100% Genuine Floating Construction (Est. 2002)
                    </span>
                  </div>

                  <span className="font-mono text-xs text-white/40 uppercase">
                    Shivaji Nagar Atelier
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Contrast Table in Dark Glass */}
        <div className="bg-white/[0.02] backdrop-blur-2xl border border-white/[0.08] rounded-2xl p-6 sm:p-10 overflow-x-auto shadow-2xl">
          <span className="font-mono text-[10px] tracking-widest text-[#E8D0A0] uppercase block mb-4">
            BENCHMARK COMPARISON //
          </span>

          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-white/15 text-xs font-mono uppercase text-white/50 tracking-wider">
                <th className="pb-3 w-1/3">CRAFT DISCIPLINE</th>
                <th className="pb-3 w-1/3 text-white font-bold">
                  EXPOZY BESPOKE ATELIER
                </th>
                <th className="pb-3 w-1/3 text-white/40">COMMERCIAL SUITS (MALL / OFF-THE-RACK)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-xs sm:text-sm font-sans">
              <tr>
                <td className="py-4 font-semibold text-white">Chest Canvas Anatomy</td>
                <td className="py-4 text-[#E8D0A0] font-medium">
                  100% Floating Horsehair &amp; Wool Canvas (Zero Glue)
                </td>
                <td className="py-4 text-white/40">Synthetic Polyamide Interlining (Glued / Fused)</td>
              </tr>
              <tr>
                <td className="py-4 font-semibold text-white">Fit &amp; Pattern Source</td>
                <td className="py-4 text-[#E8D0A0] font-medium">
                  48 Anatomical Measure Points on Individual Paper Draft
                </td>
                <td className="py-4 text-white/40">Standardized Stock S/M/L Sizing Blocks</td>
              </tr>
              <tr>
                <td className="py-4 font-semibold text-white">Lapel Architecture</td>
                <td className="py-4 text-[#E8D0A0] font-medium">
                  Hand Pad-Stitched with Milanese Buttonhole Roll
                </td>
                <td className="py-4 text-white/40">Machine Heat-Pressed Flat Crease</td>
              </tr>
              <tr>
                <td className="py-4 font-semibold text-white">Longevity Over Time</td>
                <td className="py-4 text-[#E8D0A0] font-medium">
                  Molds to Your Body with Age; Dry-Clean Safe for Decades
                </td>
                <td className="py-4 text-white/40">Bubbles, Delaminates &amp; Stiffens after 3-5 Dry Cleans</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}