"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function HeroCanvasStage() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);

    let animationFrameId: number;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      targetX = e.clientX / innerWidth - 0.5;
      targetY = e.clientY / innerHeight - 0.5;
    };

    const handleMouseLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const updateParallax = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      setOffset({ x: currentX, y: currentY });
      animationFrameId = requestAnimationFrame(updateParallax);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave);
    animationFrameId = requestAnimationFrame(updateParallax);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Multi-layer 3D parallax shifts (Antigravity spatial physics)
  const bgX = offset.x * 8;
  const bgY = offset.y * 5;

  const wordX = offset.x * -16;
  const wordY = offset.y * -9;

  const modelX = offset.x * -28;
  const modelY = offset.y * -15;

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden select-none pointer-events-none">
      {/* LAYER 1: Background Walls (Palace Atelier) */}
      <div
        className="absolute inset-0 w-full h-full transform will-change-transform transition-opacity duration-1000"
        style={{
          transform: `scale(1.06) translate3d(${bgX}px, ${bgY}px, 0)`,
          opacity: isLoaded ? 1 : 0,
        }}
      >
        <Image
          src="/assets/hero/hero_royal_walls_bg.jpg"
          alt="Royal Palace Atelier Background"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center filter brightness-[0.96] contrast-[1.02]"
        />
        {/* Subtle Warm Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-pure via-transparent to-ink/50 opacity-75" />
      </div>

      {/* LAYER 1.5: Live Vector Typography "EXPOZY" */}
      <div
        className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-[55%] z-10 w-full max-w-[1680px] px-4 flex items-center justify-center will-change-transform"
        style={{
          transform: `translate3d(calc(-50% + ${wordX}px), calc(-55% + ${wordY}px), 0)`,
        }}
      >
        <svg
          viewBox="0 0 1600 340"
          className={`w-[96%] h-auto overflow-visible transition-all duration-1000 ease-out ${
            isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
          style={{ transitionDelay: "150ms" }}
        >
          <text
            x="800"
            y="260"
            className="font-serif font-semibold tracking-[0.14em] text-center"
            textAnchor="middle"
            fill="#F6EFE5"
            style={{
              fontSize: "290px",
              fontFamily: "var(--font-serif), 'Cormorant Garamond', serif",
              filter: "drop-shadow(0 20px 50px rgba(0, 0, 0, 0.75))",
            }}
          >
            EXPOZY
          </text>
        </svg>
      </div>

      {/* LAYER 2: Model & Draped Cloth Cutout Layer (Full 16:9 Canvas Cover Match) */}
      <div
        className="absolute inset-0 w-full h-full z-20 flex items-center justify-center will-change-transform"
        style={{
          transform: `translate3d(${modelX}px, ${modelY}px, 0)`,
        }}
      >
        <div
          className={`relative w-full h-full transition-all duration-1000 ease-out ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
          style={{ transitionDelay: "250ms" }}
        >
          <Image
            src="/assets/hero/hero_royal_model_cutout.png"
            alt="Royal Groom Model Cutout"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
          />
        </div>
      </div>

      {/* Ambient Lighting Accent */}
      <div className="absolute inset-0 z-25 pointer-events-none bg-[radial-gradient(circle_at_50%_40%,rgba(212,175,55,0.06)_0%,transparent_65%)]" />
    </div>
  );
}
