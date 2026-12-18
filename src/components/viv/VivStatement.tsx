"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const metrics = [
  {
    index: "01",
    label: "ESTABLISHED",
    value: "2002",
    detail: "24 years of master bench tailoring in Shivaji Nagar.",
    note: "Bangalore Atelier",
  },
  {
    index: "02",
    label: "CANVAS ANATOMY",
    value: "100% Floating",
    detail: "Natural horsehair & wool chest pieces. Zero glued interlining.",
    note: "Savile Row Standard",
  },
  {
    index: "03",
    label: "MEASUREMENT DOCKET",
    value: "48 Points",
    detail: "Anatomical posture, shoulder slope, and wrist drop calibration.",
    note: "Individual Draft",
  },
  {
    index: "04",
    label: "THE MAISONS",
    value: "4 Houses",
    detail: "Tailored Culture, House of Fabric, Boutique, and Creations.",
    note: "O.T.C. Road & Commercial St",
  },
];

export default function VivStatement() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const [hoveredMetric, setHoveredMetric] = useState<number | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (textRef.current && containerRef.current) {
      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }
  }, []);

  return (
    <section
      id="about"
      ref={containerRef}
      className="w-full bg-white text-black py-24 sm:py-36 px-6 sm:px-12 border-t border-black/[0.04]"
    >
      <div className="max-w-[1600px] mx-auto">
        {/* Section Label */}
        <div className="mb-10 sm:mb-12 flex items-center justify-between pb-4 border-b border-black/[0.08]">
          <span className="font-mono text-[11px] tracking-[0.2em] text-black/50 uppercase">
            ATELIER MANIFESTO // PHILOSOPHY
          </span>
          <span className="font-mono text-[11px] text-black/40 uppercase tracking-widest">
            BENGALURU, INDIA
          </span>
        </div>

        {/* ViV Signature Indented Editorial Statement */}
        <div className="w-full mb-20 sm:mb-28">
          <p
            ref={textRef}
            className="text-2xl sm:text-4xl md:text-5xl lg:text-[54px] font-sans font-normal leading-[1.2] tracking-tight max-w-[1300px] pl-0 md:pl-12 lg:pl-20"
          >
            <em className="font-serif italic font-normal">Expozy</em> is an{" "}
            <em className="font-serif italic font-normal">
              independent bespoke tailoring house
            </em>{" "}
            and{" "}
            <em className="font-serif italic font-normal">royal couture atelier</em>{" "}
            established in Shivaji Nagar, Bangalore in 2002. Operating across
            four dedicated maisons on O.T.C. Road, we engineer floating full-canvas
            suiting, zardozi bridal sherwanis, and heirloom ceremonial attire.
          </p>
        </div>

        {/* Minimal Directory Meta Grid (4 Interactive Bespoke Dockets) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-12 border-t border-black/[0.08]">
          {metrics.map((m, idx) => {
            const isHovered = hoveredMetric === idx;
            return (
              <div
                key={idx}
                onMouseEnter={() => setHoveredMetric(idx)}
                onMouseLeave={() => setHoveredMetric(null)}
                className={`p-6 bg-[#FAF9F6] border border-black/[0.06] transition-all duration-300 ${
                  isHovered ? "border-black/30 shadow-sm translate-y-[-2px]" : ""
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[11px] text-black/40">
                    [{m.index}]
                  </span>
                  <span className="font-mono text-[10px] text-black/50 uppercase tracking-wider">
                    {m.note}
                  </span>
                </div>

                <span className="block font-mono text-[10px] text-black/50 tracking-widest uppercase mb-1">
                  {m.label}
                </span>

                <div className="font-sans font-bold text-2xl sm:text-3xl text-black tracking-tight mb-2">
                  {m.value}
                </div>

                <p className="text-xs text-black/65 font-sans leading-relaxed">
                  {m.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}