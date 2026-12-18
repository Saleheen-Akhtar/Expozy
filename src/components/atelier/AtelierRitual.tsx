"use client";

import { useState } from "react";

interface RitualStage {
  step: string;
  name: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  benchHours: string;
  image: string;
}

const stages: RitualStage[] = [
  {
    step: "01",
    name: "DIAGNOSIS",
    title: "Lifestyle & Posture Consultation",
    subtitle: "Shivaji Nagar Flagship Atelier // The Style Profile",
    description:
      "Every bespoke commission begins with a personal conversation over tea at our 109 Narayan Pillai Street atelier. We diagnose your standing posture, shoulder slope, sitting habits, and climate needs to engineer a flattering foundational frame.",
    deliverables: [
      "Client lifestyle & event profile",
      "Shoulder slope & spinal curvature assessment",
      "Silhouette architecture recommendation",
    ],
    benchHours: "1 Atelier Hour",
    image: "/assets/hero/hero_camel_suit_full.jpg",
  },
  {
    step: "02",
    name: "CURATION",
    title: "Mill Drape & Bolt Selection",
    subtitle: "Over 4,000 Cataloged Bolts at House of Fabric",
    description:
      "We drape raw bolts over your shoulder under natural light. Choose from Scabal Super 150s, Dormeuil ceremonial barathea, Loro Piana Tasmanian wools, Irish linens, and mulberry silks, paired with genuine horn or mother-of-pearl buttons.",
    deliverables: [
      "Hand-feel & seasonal weight testing",
      "Bespoke Bemberg cupro silk lining selection",
      "Button & lapel geometry calibration",
    ],
    benchHours: "2 Atelier Hours",
    image: "https://expozy.in/wp-content/uploads/2026/05/DSC01085-1-1-1024x683.webp",
  },
  {
    step: "03",
    name: "MEASUREMENT",
    title: "The 48-Point Anatomical Draft",
    subtitle: "Zero Generic Sizing Blocks // Individual Paper Blueprint",
    description:
      "Master cutters Jamal Bhai and Parvez Master record 48 exact anatomical coordinates. Using chalk and tailor's shears, an individual paper blueprint is hand-drafted directly from scratch to match your unique anatomical posture.",
    deliverables: [
      "48 precise anatomical measurements",
      "Individual hand-drafted paper blueprint",
      "Permanent client archive pattern kept for life",
    ],
    benchHours: "6 Bench Hours",
    image: "https://expozy.in/wp-content/uploads/2026/05/tailor.webp",
  },
  {
    step: "04",
    name: "THE BASTE",
    title: "The Baste Fitting & Skeleton Trial",
    subtitle: "The Signature Baste Fitting // White Thread Trial",
    description:
      "Before cutting your final cloth, a temporary prototype jacket is stitched using raw horsehair canvas and white basting thread. You step in to test the chest swell, collar hug, and sleeve balance, allowing millimeter adjustments.",
    deliverables: [
      "Natural horsehair canvas trial",
      "Collar hug & back balance sculpting",
      "Trouser break & waist rise calibration",
    ],
    benchHours: "10 Bench Hours",
    image: "/assets/hero/card_item_espresso_suit.jpg",
  },
  {
    step: "05",
    name: "BENCH TAILORING",
    title: "Master Bench Hand-Stitching",
    subtitle: "Over 60 Hours of Bench Craft in Shivaji Nagar",
    description:
      "The final garment is assembled using traditional pad-stitching on the lapels, hand-felled silk linings, and functional surgeon cuffs with hand-stitched Milanese buttonholes that take two hours per buttonhole alone.",
    deliverables: [
      "Hand pad-stitched rolling lapel",
      "Floating horsehair chest piece (zero glue)",
      "Hand-worked Milanese keyhole buttonholes",
    ],
    benchHours: "45 Bench Hours",
    image: "https://expozy.in/wp-content/uploads/2026/05/formal-4.webp",
  },
  {
    step: "06",
    name: "POISE CHECK",
    title: "Final Poise Inspection & Delivery",
    subtitle: "Signature Garment Bag & Cedar Hanger // Express Same-Day",
    description:
      "During the final fitting, we verify flawless lines while you walk, sit, and move. Your completed bespoke garment is delivered in our signature breathable garment docket with custom cedar hanger. Same-day delivery available for urgent celebrations.",
    deliverables: [
      "Final 360-degree poise inspection",
      "Signature breathable travel garment bag",
      "Lifetime fit warranty & alterations guarantee",
    ],
    benchHours: "Final Delivery",
    image: "https://expozy.in/wp-content/uploads/2026/05/formal-6.webp",
  },
];

export default function AtelierRitual() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const currentStage = stages[activeStep];

  return (
    <section
      id="ritual"
      className="relative w-full py-28 sm:py-40 px-4 sm:px-8 text-white"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 sm:mb-20 pb-6 border-b border-white/10">
          <div>
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.25em] text-[#E8D0A0] uppercase block mb-2">
              THE 6-STAGE BESPOKE RITUAL // SAVILE ROW PROTOCOL
            </span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-sans font-bold tracking-tight text-white">
              The Journey from Bolt to Body.
            </h2>
          </div>

          <div className="text-left md:text-right max-w-[380px]">
            <p className="text-xs sm:text-sm text-white/60 font-sans leading-relaxed">
              Every bespoke garment undergoes a six-stage ritual of diagnostics,
              individual paper patterning, baste skeleton trial, and bench tailoring.
            </p>
          </div>
        </div>

        {/* 6-Stage Interactive Tab Selector */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-10">
          {stages.map((stage, idx) => {
            const isSelected = activeStep === idx;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`group px-4 py-2.5 rounded-full text-xs font-sans transition-all duration-300 shrink-0 ${
                  isSelected
                    ? "bg-[#E8D0A0] text-black font-semibold shadow-lg"
                    : "bg-white/[0.03] text-white/60 hover:text-white border border-white/10 hover:border-white/20 backdrop-blur-md"
                }`}
              >
                <span className="font-mono text-[10px] opacity-60 mr-1.5">
                  [{stage.step}]
                </span>
                <span>{stage.name}</span>
              </button>
            );
          })}
        </div>

        {/* Double-Bezel Stage Master Card */}
        <div className="p-2 sm:p-3 rounded-[2rem] bg-white/[0.02] backdrop-blur-2xl ring-1 ring-white/[0.08] border border-white/[0.08] shadow-2xl">
          <div className="rounded-[calc(2rem-0.75rem)] bg-black/40 border border-white/[0.06] p-6 sm:p-10 md:p-12 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
              {/* Left Column: Stage Text (7 Cols) */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                    <span className="font-mono text-xs font-bold text-[#E8D0A0] uppercase tracking-wider bg-white/[0.05] px-3 py-1 rounded-full border border-white/10">
                      PHASE {currentStage.step} OF 06
                    </span>
                    <span className="font-mono text-xs text-white/40 uppercase tracking-widest">
                      {currentStage.benchHours}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight text-white mb-2">
                    {currentStage.title}
                  </h3>

                  <p className="font-mono text-xs text-[#E8D0A0]/70 uppercase tracking-widest mb-6">
                    {currentStage.subtitle}
                  </p>

                  <p className="text-sm sm:text-base text-white/70 font-sans leading-relaxed mb-8 max-w-[620px]">
                    {currentStage.description}
                  </p>
                </div>

                {/* Deliverables Grid */}
                <div className="py-6 border-y border-white/10 mb-8">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-white/40 block mb-3">
                    STAGE CRAFT DELIVERABLES:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {currentStage.deliverables.map((item, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-2">
                        <span className="font-mono text-[11px] text-[#E8D0A0]">
                          0{dIdx + 1}.
                        </span>
                        <span className="font-sans text-xs font-medium text-white/90">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Prev / Next Stage Navigation */}
                <div className="flex items-center justify-between gap-4">
                  <button
                    type="button"
                    disabled={activeStep === 0}
                    onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
                    className="px-5 py-2.5 rounded-full border border-white/20 text-xs font-mono uppercase tracking-wider text-white/70 hover:text-white hover:border-white disabled:opacity-20 transition-colors"
                  >
                    ← Previous Phase
                  </button>

                  <button
                    type="button"
                    disabled={activeStep === stages.length - 1}
                    onClick={() =>
                      setActiveStep((prev) => Math.min(stages.length - 1, prev + 1))
                    }
                    className="inline-flex items-center gap-2 bg-[#E8D0A0] text-black px-6 py-2.5 rounded-full text-xs font-mono font-semibold uppercase tracking-wider hover:bg-[#d9be88] disabled:opacity-20 transition-colors"
                  >
                    <span>Next Phase</span>
                    <span>→</span>
                  </button>
                </div>
              </div>

              {/* Right Column: Stage Workshop Photograph (5 Cols) */}
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/5] rounded-[1.5rem] overflow-hidden bg-neutral-950 border border-white/10 shadow-2xl group">
                  <img
                    src={currentStage.image}
                    alt={currentStage.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md px-3 py-1 rounded-full font-mono text-[10px] font-semibold text-[#E8D0A0] uppercase tracking-widest border border-white/10">
                    STAGE [{currentStage.step}]
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
