"use client";

import { useState } from "react";
import HeroHeader from "./HeroHeader";
import HeroCanvasStage from "./HeroCanvasStage";
import HeroVisionBlock from "./HeroVisionBlock";
import HeroIndexDock from "./HeroIndexDock";
import ConsultationModal from "@/components/modal/ConsultationModal";

export default function HeroSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenBooking = () => setIsModalOpen(true);
  const handleCloseBooking = () => setIsModalOpen(false);

  return (
    <section className="relative w-screen h-screen min-h-[700px] max-h-[1100px] overflow-hidden flex flex-col justify-between bg-ink-pure">
      {/* 1. Atelier Header with Coordinates & Time */}
      <HeroHeader onOpenBooking={handleOpenBooking} />

      {/* 2. Multi-Layer Spatial 3D Canvas Stage (Palace Walls + Vector EXPOZY + Cutout Model) */}
      <HeroCanvasStage />

      {/* 3. Hero Content Center Container */}
      <div className="relative z-30 max-w-7xl w-full mx-auto px-6 md:px-10 pt-28 sm:pt-32 pb-8 flex items-center justify-between pointer-events-none">
        {/* Left Column: Vision & Manifesto */}
        <HeroVisionBlock onOpenBooking={handleOpenBooking} />

        {/* Right Architectural Badge (Atelier North Japanese Brutalist Accent) */}
        <div className="hidden xl:flex flex-col items-end gap-3 text-right pointer-events-auto">
          <div className="p-4 rounded-xl border border-hairline bg-ink/60 backdrop-blur-md max-w-xs">
            <span className="mono-tag text-gold text-[10px] block mb-1">
              [HERITAGE PROTOCOL]
            </span>
            <p className="font-serif italic text-sm text-ivory leading-snug">
              &ldquo;Savile Row structural canvassing infused with royal zardozi embroidery.&rdquo;
            </p>
            <div className="mt-3 pt-2.5 border-t border-hairline/60 flex items-center justify-between mono-tag text-[9px] text-ivory-muted/60">
              <span>EST. 2002</span>
              <span>15,000+ SUITS CRAFTED</span>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Bottom Architectural Index Dock Rail */}
      <HeroIndexDock onOpenBooking={handleOpenBooking} />

      {/* 5. Minimal Ivory Consultation Modal */}
      <ConsultationModal isOpen={isModalOpen} onClose={handleCloseBooking} />
    </section>
  );
}
