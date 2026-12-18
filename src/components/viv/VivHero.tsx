"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface HeroColumnItem {
  id: number;
  index: string;
  name: string;
  category: string;
  silhouette: string;
  primaryImage: string;
  detailImage: string;
  bgTint: string;
  marginTop: string;
  depthFactor: number;
  heightClass: string;
}

const heroColumns: HeroColumnItem[] = [
  {
    id: 1,
    index: "01",
    name: "Bespoke Double-Breasted",
    category: "Full Floating Canvas",
    silhouette: "Three-Piece Suit",
    primaryImage: "https://expozy.in/wp-content/uploads/2026/05/formal-4.webp",
    detailImage: "/assets/hero/hero_macro_lapel_tie.jpg",
    bgTint: "#EDE8E3",
    marginTop: "mt-0",
    depthFactor: 1.25,
    heightClass: "h-[480px] sm:h-[540px] md:h-[580px]",
  },
  {
    id: 2,
    index: "02",
    name: "Black-Tie Royal Tuxedo",
    category: "Grosgrain Barathea",
    silhouette: "Tuxedo",
    primaryImage: "https://expozy.in/wp-content/uploads/2026/05/formal-6.webp",
    detailImage: "/assets/hero/hero_macro_cuff_watch.jpg",
    bgTint: "#E5E4E0",
    marginTop: "mt-12 sm:mt-24 md:mt-32",
    depthFactor: 0.9,
    heightClass: "h-[450px] sm:h-[500px] md:h-[550px]",
  },
  {
    id: 3,
    index: "03",
    name: "Imperial Royal Couture",
    category: "Hand Zardozi Zari",
    silhouette: "Royal Sherwani",
    primaryImage:
      "https://expozy.in/wp-content/uploads/2026/06/WhatsApp-Image-2026-05-17-at-9.56.47-PM-768x1024.jpg",
    detailImage: "/assets/hero/hero_camel_suit_full.jpg",
    bgTint: "#EAE5DC",
    marginTop: "mt-4 sm:mt-8 md:mt-12",
    depthFactor: 0.6,
    heightClass: "h-[510px] sm:h-[580px] md:h-[630px]",
  },
  {
    id: 4,
    index: "04",
    name: "Master Pattern Cutter",
    category: "48-Point Anatomical Draft",
    silhouette: "Master Cutter",
    primaryImage: "https://expozy.in/wp-content/uploads/2026/05/tailor.webp",
    detailImage: "/assets/hero/card_item_bandhgala.jpg",
    bgTint: "#E3E5E3",
    marginTop: "mt-16 sm:mt-28 md:mt-36",
    depthFactor: 0.95,
    heightClass: "h-[450px] sm:h-[510px] md:h-[560px]",
  },
  {
    id: 5,
    index: "05",
    name: "Curated Mill Archive",
    category: "Scabal & Loro Piana",
    silhouette: "Custom Blazer",
    primaryImage:
      "https://expozy.in/wp-content/uploads/2026/05/DSC01085-1-1-1024x683.webp",
    detailImage: "/assets/hero/card_item_espresso_suit.jpg",
    bgTint: "#E9E7E2",
    marginTop: "mt-2 sm:mt-4 md:mt-6",
    depthFactor: 1.2,
    heightClass: "h-[470px] sm:h-[530px] md:h-[570px]",
  },
];

interface VivHeroProps {
  onSelectSilhouette: (name: string) => void;
}

export default function VivHero({ onSelectSilhouette }: VivHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  // Mouse pan state with momentum lerping
  const panState = useRef({
    currentX: 0,
    targetX: 0,
    maxX: 0,
    mouseClientX: 0,
    mouseClientY: 0,
    rafId: 0,
  });

  // 1. Dual ClipPath Wordmark Reveal Animation
  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.1 });

    const clip1 = document.getElementById("hero-clip-group1-rect");
    const clip2 = document.getElementById("hero-clip-group2-rect");

    if (clip1 && clip2) {
      tl.fromTo(
        clip1,
        { attr: { x: 980, width: 0 } },
        { attr: { x: 0, width: 980 }, duration: 1.6, ease: "power3.inOut" },
        0
      );
      tl.fromTo(
        clip2,
        { attr: { width: 0 } },
        { attr: { width: 980 }, duration: 1.6, ease: "power3.inOut" },
        0
      );
    }

    if (taglineRef.current) {
      tl.fromTo(
        taglineRef.current,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
        1.1
      );
    }

    return () => {
      tl.kill();
    };
  }, []);

  // 2. Interactive Mouse Panning & Spatial Parallax
  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const calculateBounds = () => {
      const cWidth = container.clientWidth;
      const tWidth = track.scrollWidth;
      panState.current.maxX = Math.max(0, tWidth - cWidth);
    };

    calculateBounds();
    window.addEventListener("resize", calculateBounds);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      panState.current.targetX = -panState.current.maxX * progress;
      panState.current.mouseClientX = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
      panState.current.mouseClientY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!e.touches[0]) return;
      const rect = container.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (e.touches[0].clientX - rect.left) / rect.width));
      panState.current.targetX = -panState.current.maxX * progress;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    // Smooth continuous lerp loop
    const lerpLoop = () => {
      const { targetX, mouseClientX, mouseClientY } = panState.current;
      panState.current.currentX += (targetX - panState.current.currentX) * 0.08;

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${panState.current.currentX}px, 0, 0)`;
      }

      // Subtle individual column spatial depth tilt based on cursor
      heroColumns.forEach((col) => {
        const colEl = document.querySelector(`.viv-column-${col.id}`) as HTMLElement;
        if (colEl) {
          const shiftY = mouseClientY * 8 * col.depthFactor;
          const shiftX = mouseClientX * 6 * col.depthFactor;
          colEl.style.transform = `translate3d(${shiftX}px, ${shiftY}px, 0)`;
        }
      });

      panState.current.rafId = requestAnimationFrame(lerpLoop);
    };

    panState.current.rafId = requestAnimationFrame(lerpLoop);

    return () => {
      window.removeEventListener("resize", calculateBounds);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      cancelAnimationFrame(panState.current.rafId);
    };
  }, []);

  return (
    <section className="relative w-full pt-20 sm:pt-24 pb-20 overflow-hidden bg-white select-none">
      {/* 1. Grand Typographic Header (Clean ViV Composition) */}
      <div className="w-full flex items-start justify-between gap-6 sm:gap-12 px-6 sm:px-12 max-w-[1800px] mx-auto mb-8 sm:mb-12">
        {/* Masked EXPOZY Wordmark */}
        <div className="w-full max-w-[820px] shrink-0">
          <svg
            viewBox="0 0 980 185"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto overflow-visible"
          >
            <defs>
              <clipPath id="hero-clip-group1" clipPathUnits="userSpaceOnUse">
                <rect id="hero-clip-group1-rect" x="980" y="0" width="0" height="185" />
              </clipPath>
              <clipPath id="hero-clip-group2" clipPathUnits="userSpaceOnUse">
                <rect id="hero-clip-group2-rect" x="0" y="0" width="0" height="185" />
              </clipPath>
            </defs>

            {/* Stencil Right Group */}
            <g clipPath="url(#hero-clip-group1)">
              <text
                x="0"
                y="160"
                fill="#000000"
                className="font-sans font-black tracking-tight"
                style={{
                  fontSize: "190px",
                  letterSpacing: "-0.05em",
                }}
              >
                EXPOZY
              </text>
            </g>

            {/* Stencil Left Group */}
            <g clipPath="url(#hero-clip-group2)">
              <text
                x="0"
                y="160"
                fill="#000000"
                className="font-sans font-black tracking-tight"
                style={{
                  fontSize: "190px",
                  letterSpacing: "-0.05em",
                }}
              >
                EXPOZY
              </text>
            </g>
          </svg>
        </div>

        {/* Minimalist Side Metadata from expozy.in */}
        <div className="hidden sm:flex flex-col items-end text-right pt-3 max-w-[320px]">
          <p
            ref={taglineRef}
            className="text-xs sm:text-[13px] font-sans tracking-tight text-black leading-snug"
          >
            Crafting distinction through fabrics — where heritage meets haute couture.
          </p>
          <div className="mt-3 flex items-center gap-2.5 text-[10px] font-mono tracking-widest text-black/50 uppercase">
            <span>Shivaji Nagar</span>
            <span>/</span>
            <span>Est. 2002</span>
            <span>/</span>
            <span>Bangalore</span>
          </div>
        </div>
      </div>

      {/* 2. Pure Editorial Runway Track (5 Staggered Skyline Columns) */}
      <div
        ref={containerRef}
        className="w-full relative overflow-hidden cursor-grab active:cursor-grabbing px-4 sm:px-8"
      >
        <div
          ref={trackRef}
          className="flex gap-4 sm:gap-6 md:gap-8 px-2 sm:px-4 w-max will-change-transform items-start"
        >
          {heroColumns.map((col) => {
            const isHovered = hoveredId === col.id;
            const hasAnyHover = hoveredId !== null;

            return (
              <div
                key={col.id}
                onMouseEnter={() => setHoveredId(col.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => onSelectSilhouette(col.silhouette)}
                className={`viv-column-${col.id} group relative flex flex-col w-[260px] sm:w-[310px] md:w-[360px] lg:w-[380px] shrink-0 ${col.marginTop} transition-all duration-500 cursor-pointer ${
                  hasAnyHover && !isHovered ? "opacity-35 scale-[0.98]" : "opacity-100 scale-100"
                }`}
              >
                {/* Image Frame with Editorial Framing */}
                <div
                  className={`relative w-full ${col.heightClass} overflow-hidden transition-all duration-700 ease-out`}
                  style={{ backgroundColor: col.bgTint }}
                >
                  {/* Primary Editorial Image */}
                  <img
                    src={col.primaryImage}
                    alt={col.name}
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
                      isHovered ? "scale-105 opacity-0" : "scale-100 opacity-100"
                    }`}
                    loading={col.id <= 2 ? "eager" : "lazy"}
                  />

                  {/* Secondary Craft Detail Image (Revealed Silky Smooth on Hover) */}
                  <img
                    src={col.detailImage}
                    alt={`${col.name} Detail`}
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
                      isHovered ? "scale-100 opacity-100" : "scale-110 opacity-0"
                    }`}
                    loading="lazy"
                  />

                  {/* Subtle Clean Index Badge in Top Left */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="font-mono text-[10px] tracking-widest text-black/60 bg-white/80 backdrop-blur-sm px-2 py-0.5">
                      {col.index}
                    </span>
                  </div>

                  {/* Minimalist Hover Inquire Pill in Bottom Right */}
                  <div
                    className={`absolute bottom-4 right-4 z-10 transition-all duration-300 ${
                      isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5 bg-black text-white text-[10px] font-mono tracking-widest uppercase px-3 py-1.5 shadow-md">
                      <span>Reserve Fitting</span>
                      <span>→</span>
                    </span>
                  </div>
                </div>

                {/* Editorial Typography Caption Underneath (Clean ViV Baseline) */}
                <div className="pt-3 pb-2 flex flex-col border-b border-transparent group-hover:border-black/10 transition-colors">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-sm sm:text-[15px] font-sans font-medium text-black tracking-tight group-hover:opacity-70 transition-opacity">
                      {col.name}
                    </h3>
                    <span className="text-[10px] font-mono text-black/40 tracking-wider">
                      [{col.index}]
                    </span>
                  </div>

                  <p className="text-[11px] font-mono text-black/50 uppercase tracking-wider mt-0.5">
                    {col.category}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Understated Bottom Editorial Indicator */}
      <div className="w-full px-6 sm:px-12 max-w-[1800px] mx-auto mt-6 sm:mt-8 pt-4 border-t border-black/5 flex items-center justify-between text-[10px] font-mono text-black/40 uppercase tracking-widest">
        <div className="flex items-center gap-4">
          <span>05 Bespoke Commissions</span>
          <span className="hidden sm:inline">/</span>
          <span className="hidden sm:inline">Glide to Explore Runway</span>
        </div>
        <div>
          <span>Click Any Look to Reserve</span>
        </div>
      </div>
    </section>
  );
}