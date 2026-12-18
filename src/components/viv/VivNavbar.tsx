"use client";

import { useEffect, useState } from "react";

interface VivNavbarProps {
  onOpenBooking: () => void;
  onToggleSilhouettes: () => void;
  isSilhouettesOpen: boolean;
}

export default function VivNavbar({
  onOpenBooking,
  onToggleSilhouettes,
  isSilhouettesOpen,
}: VivNavbarProps) {
  const [showMiniLogo, setShowMiniLogo] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Reveal mini logo when user scrolls past hero logo
      setShowMiniLogo(window.scrollY > 220);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-sm transition-all duration-300 border-b border-black/[0.04]">
      <div className="w-full px-5 sm:px-8 py-4 sm:py-5 flex items-center justify-between text-black text-sm font-sans tracking-tight">
        {/* Left: + Silhouettes (ViV Style) */}
        <div className="flex items-center gap-6">
          <button
            onClick={onToggleSilhouettes}
            type="button"
            className="group flex items-center gap-2 font-normal hover:opacity-60 transition-opacity cursor-pointer select-none text-[15px]"
          >
            <svg
              fill="none"
              viewBox="0 0 22 22"
              xmlns="http://www.w3.org/2000/svg"
              className={`w-4 h-4 transition-transform duration-300 ${
                isSilhouettesOpen ? "rotate-45" : "rotate-0"
              }`}
            >
              <path d="M11 0v22M22 11H0" stroke="#000" strokeWidth="2" />
            </svg>
            <span>Silhouettes</span>
          </button>
        </div>

        {/* Center: Mini Logo (Slides Down on Scroll, Exact ViV Style) */}
        <div
          className={`transition-all duration-500 transform ${
            showMiniLogo
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-4 pointer-events-none"
          }`}
        >
          <a
            href="#"
            className="block font-black text-xl tracking-tighter uppercase font-sans"
          >
            EXPOZY
          </a>
        </div>

        {/* Right: Navigation Links & Fitting Docket + */}
        <div className="flex items-center gap-6 sm:gap-10">
          <nav className="hidden md:flex items-center gap-4 text-[14px] text-black">
            <a href="#about" className="hover:opacity-60 transition-opacity">
              Atelier
            </a>
            <span className="text-black/30">/</span>
            <a href="#maisons" className="hover:opacity-60 transition-opacity">
              The Maisons
            </a>
            <span className="text-black/30">/</span>
            <a href="#contact" className="hover:opacity-60 transition-opacity">
              Contact
            </a>
          </nav>

          <button
            onClick={onOpenBooking}
            type="button"
            className="flex items-center gap-2 font-normal hover:opacity-60 transition-opacity cursor-pointer select-none text-[15px]"
          >
            <span>Fitting Docket</span>
            <svg
              fill="none"
              viewBox="0 0 22 22"
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4"
            >
              <path d="M11 0v22M22 11H0" stroke="#000" strokeWidth="2" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
