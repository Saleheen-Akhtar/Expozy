"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

interface HeroHeaderProps {
  onOpenBooking: () => void;
}

export default function HeroHeader({ onOpenBooking }: HeroHeaderProps) {
  const [currentTime, setCurrentTime] = useState<string>("12:00 IST");
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      setCurrentTime(`${timeStr} IST`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      clearInterval(interval);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
        scrolled
          ? "bg-ink/80 backdrop-blur-md border-b border-hairline py-3.5"
          : "bg-gradient-to-b from-ink/90 via-ink/40 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
        {/* Brand Lockup */}
        <div className="flex items-center gap-4">
          <a href="#" className="flex items-center gap-3 group">
            <span className="font-serif italic text-2xl md:text-3xl font-bold tracking-wider text-ivory group-hover:text-gold transition-colors">
              Expozy
            </span>
            <span className="hidden sm:inline-block h-3.5 w-[1px] bg-white/20"></span>
            <span className="mono-tag text-ivory-muted hidden sm:inline-block tracking-widest text-[10px]">
              TAILORED CULTURE
            </span>
          </a>
        </div>

        {/* Center: Atelier Metadata Coordinates (Atelier North Style) */}
        <div className="hidden lg:flex items-center gap-6 mono-tag text-ivory-muted/70 text-[11px]">
          <div className="flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>SHIVAJI NAGAR, BLR</span>
          </div>
          <span>•</span>
          <span>12.9822° N, 77.6083° E</span>
          <span>•</span>
          <span className="text-ivory font-medium">{currentTime}</span>
        </div>

        {/* Right Navigation & Booking Trigger */}
        <div className="flex items-center gap-6">
          <nav className="hidden md:flex items-center gap-7 text-xs uppercase tracking-widest font-mono text-ivory/80">
            <a
              href="#suits"
              className="group relative overflow-hidden h-6 inline-flex items-center cursor-pointer"
            >
              <span className="inline-block transition-transform duration-300 ease-out group-hover:-translate-y-full text-ivory/90 leading-6">
                [01] SUITS
              </span>
              <span className="absolute top-full left-0 inline-block text-gold transition-transform duration-300 ease-out group-hover:-translate-y-full font-medium leading-6">
                [01] SUITS
              </span>
            </a>

            <a
              href="#couture"
              className="group relative overflow-hidden h-6 inline-flex items-center cursor-pointer"
            >
              <span className="inline-block transition-transform duration-300 ease-out group-hover:-translate-y-full text-ivory/90 leading-6">
                [02] COUTURE
              </span>
              <span className="absolute top-full left-0 inline-block text-gold transition-transform duration-300 ease-out group-hover:-translate-y-full font-medium leading-6">
                [02] COUTURE
              </span>
            </a>

            <a
              href="#atelier"
              className="group relative overflow-hidden h-6 inline-flex items-center cursor-pointer"
            >
              <span className="inline-block transition-transform duration-300 ease-out group-hover:-translate-y-full text-ivory/90 leading-6">
                [03] ATELIER
              </span>
              <span className="absolute top-full left-0 inline-block text-gold transition-transform duration-300 ease-out group-hover:-translate-y-full font-medium leading-6">
                [03] ATELIER
              </span>
            </a>
          </nav>

          {/* Action Trigger */}
          <button
            onClick={onOpenBooking}
            type="button"
            className="group relative inline-flex items-center gap-2.5 px-4 py-2 border border-hairline-gold bg-ink/50 hover:bg-gold hover:text-ink hover:border-gold text-ivory rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-300 shadow-sm cursor-pointer"
          >
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-gold group-hover:bg-ink transition-colors"></span>
            <span>FITTING DOCKET</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
