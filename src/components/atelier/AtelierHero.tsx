"use client";

import { useEffect, useRef, useState } from "react";

interface SilhouetteLook {
  id: string;
  name: string;
  category: string;
  silhouette: string;
  image: string;
  maison: string;
  fabric: string;
  canvas: string;
  hours: string;
  summary: string;
}

const bespokeArchive: SilhouetteLook[] = [
  {
    id: "01",
    name: "The Bronze Double-Breasted",
    category: "Full Floating Canvas // Formal Suiting",
    silhouette: "Three-Piece Suit",
    image: "https://expozy.in/wp-content/uploads/2026/05/formal-4.webp",
    maison: "Maison 01 — Tailored Culture (109 Narayan Pillai St)",
    fabric: "Scabal Super 150s Worsted Wool",
    canvas: "100% Natural Horsehair Canvas",
    hours: "65 Master Atelier Hours",
    summary:
      "Hand-rolled Milanese lapel buttonhole, high armholes, and floating horsehair chest piece for unmatched lifelong drape.",
  },
  {
    id: "02",
    name: "Black-Tie Royal Tuxedo",
    category: "Mulberry Silk Grosgrain // Eveningwear",
    silhouette: "Tuxedo",
    image: "https://expozy.in/wp-content/uploads/2026/05/formal-6.webp",
    maison: "Maison 03 — Expozy Boutique (Commercial St)",
    fabric: "Dormeuil Ceremonial Barathea Wool",
    canvas: "Full Floating Wool Chest Piece",
    hours: "58 Atelier Hours",
    summary:
      "Architectural peak lapels faced in pure mulberry silk grosgrain with handmade covered buttons and hand-felled silk linings.",
  },
  {
    id: "03",
    name: "Imperial Zardozi Sherwani",
    category: "Antique Gold Bullion // Royal Couture",
    silhouette: "Royal Sherwani",
    image:
      "https://expozy.in/wp-content/uploads/2026/06/WhatsApp-Image-2026-05-17-at-9.56.47-PM-768x1024.jpg",
    maison: "Maison 04 — Expozy Creations (O.T.C. Road)",
    fabric: "Raw Mulberry Matka Silk & Gold Zari",
    canvas: "Reinforced Silk Interlining & Baste",
    hours: "120 Embroidery Hours",
    summary:
      "Heirloom ceremonial couture featuring antique bullion wire zardozi embroidery and royal Rajputana crest buttons.",
  },
  {
    id: "04",
    name: "The Shivaji Nagar Cutting Room",
    category: "24-Year Master Patterning // Savile Row Standard",
    silhouette: "Master Cutter",
    image: "https://expozy.in/wp-content/uploads/2026/05/tailor.webp",
    maison: "Central Cutting House (Est. 2002)",
    fabric: "Individual Paper Pattern Blueprint",
    canvas: "Irish Linen & White Baste Thread",
    hours: "Jamal Bhai & Parvez Master",
    summary:
      "Zero generic blocks. Every client receives an individual paper pattern drafted with tailor shears directly from raw cloth.",
  },
];

interface AtelierHeroProps {
  onSelectSilhouette: (name: string) => void;
  onOpenBooking: () => void;
}

export default function AtelierHero({
  onSelectSilhouette,
  onOpenBooking,
}: AtelierHeroProps) {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const activeLook = bespokeArchive[activeIdx];

  const stageCardRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  // 3D Tilt Parallax on Mouse Move
  useEffect(() => {
    const card = stageCardRef.current;
    if (!card) return;

    let targetRotX = 0;
    let targetRotY = 0;
    let currentRotX = 0;
    let currentRotY = 0;
    let rafId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const y = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

      targetRotY = Math.max(-8, Math.min(8, x * 8));
      targetRotX = Math.max(-8, Math.min(8, -y * 8));
    };

    const handleMouseLeave = () => {
      targetRotX = 0;
      targetRotY = 0;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    card.addEventListener("mouseleave", handleMouseLeave);

    const loop = () => {
      currentRotX += (targetRotX - currentRotX) * 0.08;
      currentRotY += (targetRotY - currentRotY) * 0.08;

      if (stageCardRef.current) {
        stageCardRef.current.style.transform = `perspective(1000px) rotateX(${currentRotX}deg) rotateY(${currentRotY}deg)`;
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="craft"
      className="relative w-full min-h-screen pt-36 sm:pt-44 pb-24 px-4 sm:px-8 flex flex-col justify-between overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto w-full relative z-10">
        {/* Top Quiet Eyebrow */}
        <div className="flex items-center gap-3 mb-8 sm:mb-10">
          <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.25em] text-[#E8D0A0] uppercase bg-white/[0.04] border border-white/[0.08] px-3.5 py-1.5 rounded-full backdrop-blur-md">
            EST. 2002 // SHIVAJI NAGAR, BANGALORE
          </span>
          <span className="w-8 h-[1px] bg-white/15 hidden sm:inline-block" />
          <span className="font-mono text-[10px] tracking-widest text-white/40 uppercase hidden sm:inline-block">
            ROYAL COUTURE &amp; BESPOKE ATELIER
          </span>
        </div>

        {/* Monumental Editorial Headline (Clean, Powerful, Uncluttered) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 sm:mb-20">
          <div className="lg:col-span-8">
            <h1
              ref={titleRef}
              className="text-4xl sm:text-6xl md:text-7xl lg:text-[86px] font-sans font-bold tracking-tight text-white leading-[0.92] uppercase"
            >
              Architects of <br />
              <span className="font-serif italic font-normal text-[#E8D0A0]">
                The Bespoke
              </span>{" "}
              Silhouette.
            </h1>
          </div>

          <div className="lg:col-span-4 lg:pb-2">
            <p className="font-sans text-sm sm:text-base text-white/70 leading-relaxed max-w-[420px]">
              Operating across four specialized houses in Shivaji Nagar since 2002.
              Every commission is hand-tailored with 100% floating horsehair canvas,
              48 anatomical coordinates, and zero fused glue.
            </p>
          </div>
        </div>

        {/* Quiet Silhouette Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-8 sm:mb-12">
          {bespokeArchive.map((item, idx) => {
            const isSelected = activeIdx === idx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`group px-4 py-2 rounded-full text-xs font-sans font-medium transition-all duration-300 shrink-0 ${
                  isSelected
                    ? "bg-white text-black shadow-lg"
                    : "bg-white/[0.04] text-white/60 hover:text-white border border-white/[0.08] hover:border-white/20 backdrop-blur-md"
                }`}
              >
                <span className="font-mono text-[10px] opacity-50 mr-1.5">
                  [{item.id}]
                </span>
                <span>{item.name}</span>
              </button>
            );
          })}
        </div>

        {/* 3D Tilt Spatial Stage Card */}
        <div
          ref={stageCardRef}
          className="relative w-full rounded-[2rem] bg-white/[0.03] backdrop-blur-2xl border border-white/[0.08] p-6 sm:p-10 md:p-12 shadow-[0_30px_100px_rgba(0,0,0,0.8)] transition-transform duration-200 ease-out will-change-transform"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-14 items-center">
            {/* Left: Craft Details */}
            <div className="lg:col-span-7 flex flex-col justify-between order-2 lg:order-1">
              <div>
                <div className="flex items-center gap-3 pb-3 mb-4 border-b border-white/10">
                  <span className="font-mono text-xs text-[#E8D0A0] uppercase tracking-wider">
                    COMMISSION [{activeLook.id}]
                  </span>
                  <span className="font-mono text-xs text-white/40 uppercase tracking-wider truncate">
                    {activeLook.maison}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight text-white mb-2">
                  {activeLook.name}
                </h2>
                <p className="font-mono text-xs text-white/50 uppercase tracking-widest mb-6">
                  {activeLook.category}
                </p>

                <p className="font-sans text-sm sm:text-base text-white/75 leading-relaxed mb-8 max-w-[580px]">
                  {activeLook.summary}
                </p>
              </div>

              {/* 3 Technical Dockets */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-6 border-y border-white/10 mb-8">
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-widest text-white/40">
                    ANATOMICAL CANVASSING
                  </span>
                  <span className="font-sans font-medium text-xs sm:text-sm text-white mt-1 block">
                    {activeLook.canvas}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-widest text-white/40">
                    CURATED MILL
                  </span>
                  <span className="font-sans font-medium text-xs sm:text-sm text-white mt-1 block">
                    {activeLook.fabric}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-widest text-white/40">
                    BENCH DEDICATION
                  </span>
                  <span className="font-sans font-medium text-xs sm:text-sm text-white mt-1 block">
                    {activeLook.hours}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onSelectSilhouette(activeLook.silhouette)}
                  className="group inline-flex items-center gap-3 bg-white text-black pl-6 pr-2 py-2 rounded-full font-sans font-semibold text-xs sm:text-sm shadow-xl hover:bg-[#E8D0A0] transition-all duration-300"
                >
                  <span>Commission This Silhouette</span>
                  <span className="w-8 h-8 rounded-full bg-black/10 flex items-center justify-center transform group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform duration-300">
                    ↗
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="px-5 py-3 rounded-full border border-white/15 text-xs font-sans font-medium text-white hover:border-white/40 hover:bg-white/[0.04] transition-colors"
                >
                  Book Private Fitting
                </button>
              </div>
            </div>

            {/* Right: Full-Bleed Master Photograph with Ambient Vignette */}
            <div className="lg:col-span-5 order-1 lg:order-2">
              <div className="relative aspect-[3/4] sm:aspect-[4/5] rounded-[1.5rem] overflow-hidden bg-neutral-900 border border-white/10 shadow-2xl group">
                <img
                  src={activeLook.image}
                  alt={activeLook.name}
                  className="w-full h-full object-cover filter brightness-[1.02] contrast-[1.03] transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3.5 py-1 rounded-full font-mono text-[10px] text-[#E8D0A0] uppercase tracking-wider border border-white/10">
                  {activeLook.category.split("//")[0].trim()}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Ambient Footnote Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-12 mt-12 border-t border-white/10">
          <div className="flex items-baseline gap-3">
            <span className="font-sans font-bold text-3xl sm:text-4xl text-white">
              24
            </span>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-white/50 block">
                YEARS BENCH HERITAGE
              </span>
              <p className="text-xs text-white/60 font-sans mt-0.5">
                Master cutters serving Bangalore &amp; overseas patrons since 2002.
              </p>
            </div>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="font-sans font-bold text-3xl sm:text-4xl text-white">
              04
            </span>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-white/50 block">
                SPECIALIZED MAISONS
              </span>
              <p className="text-xs text-white/60 font-sans mt-0.5">
                Suiting, fabric archive, bridal boutique &amp; separates on O.T.C. Road.
              </p>
            </div>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="font-sans font-bold text-3xl sm:text-4xl text-white">
              10k+
            </span>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-white/50 block">
                INDIVIDUAL COMMISSIONS
              </span>
              <p className="text-xs text-white/60 font-sans mt-0.5">
                Every garment drafted with 48 individual anatomical coordinates.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}