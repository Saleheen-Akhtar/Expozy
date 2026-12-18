"use client";

import { useState } from "react";

interface StepItem {
  number: string;
  stageName: string;
  title: string;
  tagline: string;
  description: string;
  specs: string[];
  image: string;
}

const steps: StepItem[] = [
  {
    number: "01",
    stageName: "CONSULTATION",
    title: "Personalized Atelier Consultation",
    tagline: "Shivaji Nagar Flagship // Lifestyle & Posture Diagnosis",
    description:
      "Our bespoke commission begins with a comprehensive style interview. We analyze your posture, shoulder inclination, occasion requirements, and personal aesthetic to curate the foundational silhouette.",
    specs: ["Client Style Profiling", "Occasion Architecture", "Silhouette Selection"],
    image: "/assets/hero/hero_camel_suit_full.jpg",
  },
  {
    number: "02",
    stageName: "FABRIC CURATION",
    title: "Exclusive Mill Selection",
    tagline: "Over 4,000 European & Indian Heritage Bolts",
    description:
      "Explore rare worsted wools from Scabal Super 150s, Dormeuil ceremonial barathea, Loro Piana cashmeres, Irish linens, and hand-spun mulberry silks. We guide weight, breathability, and drape for Bengaluru's climate.",
    specs: ["Scabal & Dormeuil Mills", "Pure Mulberry Silks", "Breathable Tropical Worsteds"],
    image: "https://expozy.in/wp-content/uploads/2026/05/DSC01085-1-1-1024x683.webp",
  },
  {
    number: "03",
    stageName: "CUSTOMIZATION",
    title: "Architectural Design Calibration",
    tagline: "Every Millimeter Tailored to Your Signature",
    description:
      "Select lapel geometry (notch, peak, or curved shawl), gorge height, button stance, Milanese hand-rolled buttonholes, genuine horn or mother-of-pearl buttons, and personalized monograms.",
    specs: ["Milanese Lapel Buttonhole", "Surgeon's Working Cuffs", "Barchetta Chest Pocket"],
    image: "/assets/hero/hero_macro_lapel_tie.jpg",
  },
  {
    number: "04",
    stageName: "MEASUREMENT",
    title: "48-Point Anatomical Draft",
    tagline: "Zero Stock Patterns // Individual Paper Blueprint",
    description:
      "Master tailors Jamal Bhai and Parvez Master record 48 anatomical coordinates. We account for asymmetrical shoulder drop, spinal alignment, and arm pitch to draft a unique paper pattern by hand.",
    specs: ["48 Anatomical Coordinates", "Individual Hand Paper Draft", "Chalk Blueprint Cut"],
    image: "https://expozy.in/wp-content/uploads/2026/05/tailor.webp",
  },
  {
    number: "05",
    stageName: "BASTE FITTING",
    title: "The Baste Fitting & Trial",
    tagline: "The Skeleton Fitting // White Basting Thread",
    description:
      "Before cutting your final cloth, a prototype skeleton is assembled with white basting thread and raw floating horsehair canvas. You try on the frame to sculpt shoulder balance and collar hug.",
    specs: ["Floating Horsehair Canvas", "White Basting Thread", "Millimeter Collar Adjustment"],
    image: "/assets/hero/card_item_espresso_suit.jpg",
  },
  {
    number: "06",
    stageName: "CRAFTSMANSHIP",
    title: "Master Hand-Stitching",
    tagline: "Over 60 Hours of Bench Tailoring in Shivaji Nagar",
    description:
      "Your final garment is assembled using traditional pad-stitching on lapels, floating chest pieces with zero glued interlining, and hand-felled silk linings for a garment that moulds to your body over time.",
    specs: ["Zero Glued Interlining", "Hand Pad-Stitched Lapels", "Full Floating Chest Canvas"],
    image: "https://expozy.in/wp-content/uploads/2026/05/formal-4.webp",
  },
  {
    number: "07",
    stageName: "DELIVERY",
    title: "Final Fitting & Delivery Docket",
    tagline: "Heirloom Garment Docket // Same-Day Available",
    description:
      "The final poise check ensures immaculate drape. Delivered in our signature breathable garment bag with cedar hanger. Express same-day delivery available for urgent celebrations.",
    specs: ["Signature Atelier Garment Bag", "Bespoke Cedar Hanger", "Express Same-Day Option"],
    image: "https://expozy.in/wp-content/uploads/2026/05/formal-6.webp",
  },
];

export default function VivProcess() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const current = steps[activeStep];

  return (
    <section
      id="process"
      className="w-full bg-[#FAF9F6] text-black py-24 sm:py-32 px-6 sm:px-12 border-t border-black/[0.04]"
    >
      <div className="max-w-[1600px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-16 sm:mb-20 pb-6 border-b border-black/[0.08]">
          <div>
            <span className="font-mono text-[11px] tracking-[0.2em] text-black/50 uppercase block mb-2">
              THE SAVILE ROW STANDARD // 07 PHASES
            </span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-sans font-bold tracking-tight">
              The 7-Stage Bespoke Journey
            </h2>
          </div>

          <div className="text-left md:text-right max-w-[340px]">
            <p className="text-xs sm:text-sm text-black/60 font-sans leading-relaxed">
              From anatomical measurement to floating horsehair canvas completion in our Shivaji Nagar cutting house.
            </p>
          </div>
        </div>

        {/* Interactive 7-Step Navigation Pill Strip */}
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar pb-4 mb-8 sm:mb-12 border-b border-black/[0.06]">
          {steps.map((step, idx) => {
            const isActive = activeStep === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`group px-3 sm:px-4 py-2 text-left shrink-0 transition-all duration-300 ${
                  isActive
                    ? "bg-black text-white"
                    : "bg-white text-black/60 hover:text-black hover:bg-black/5 border border-black/10"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold opacity-70">
                    {step.number}
                  </span>
                  <span className="font-sans text-xs font-medium tracking-tight">
                    {step.stageName}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Master Active Stage Showcase (Asymmetric Split Screen) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-stretch bg-white border border-black/[0.08] p-6 sm:p-10 md:p-12 shadow-sm">
          {/* Left Text & Anatomy Info (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 pb-3 mb-4 border-b border-black/[0.08]">
                <span className="font-mono text-xs font-bold text-black bg-black/5 px-2 py-0.5">
                  STAGE {current.number} OF 07
                </span>
                <span className="font-mono text-xs text-black/50 uppercase tracking-widest">
                  {current.tagline}
                </span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-sans font-bold tracking-tight text-black mb-4">
                {current.title}
              </h3>

              <p className="text-sm sm:text-base text-black/70 font-sans leading-relaxed mb-8 max-w-[620px]">
                {current.description}
              </p>
            </div>

            {/* Stage Technical Specs */}
            <div>
              <span className="font-mono text-[10px] tracking-widest uppercase text-black/40 block mb-3">
                CRAFT DELIVERABLES FOR THIS STAGE:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-black/[0.08]">
                {current.specs.map((spec, sIdx) => (
                  <div key={sIdx} className="flex items-start gap-2">
                    <span className="font-mono text-xs text-black/40">0{sIdx + 1}.</span>
                    <span className="font-sans text-xs font-medium text-black">
                      {spec}
                    </span>
                  </div>
                ))}
              </div>

              {/* Prev / Next Stage Controls */}
              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-black/[0.08]">
                <button
                  type="button"
                  disabled={activeStep === 0}
                  onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
                  className="font-mono text-xs uppercase tracking-wider px-4 py-2 border border-black/15 disabled:opacity-30 hover:bg-black hover:text-white transition-colors"
                >
                  ← Previous Stage
                </button>
                <button
                  type="button"
                  disabled={activeStep === steps.length - 1}
                  onClick={() =>
                    setActiveStep((prev) => Math.min(steps.length - 1, prev + 1))
                  }
                  className="font-mono text-xs uppercase tracking-wider px-4 py-2 bg-black text-white hover:bg-neutral-800 disabled:opacity-30 transition-colors"
                >
                  Next Stage →
                </button>
              </div>
            </div>
          </div>

          {/* Right Stage Imagery (5 Cols) */}
          <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto min-h-[320px] overflow-hidden bg-neutral-100">
            <img
              src={current.image}
              alt={current.title}
              className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
            />
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-black shadow-sm">
              PHASE {current.number}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}