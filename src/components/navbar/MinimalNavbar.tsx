"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

interface MinimalNavbarProps {
  onOpenBooking: () => void;
}

export default function MinimalNavbar({ onOpenBooking }: MinimalNavbarProps) {
  const [timeIST, setTimeIST] = useState("12:00 IST");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatted = now.toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      setTimeIST(`${formatted} IST`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    const onScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      clearInterval(interval);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-canvas/90 backdrop-blur-md border-b border-border-subtle py-4 shadow-sm"
          : "bg-canvas/80 backdrop-blur-sm border-b border-border-subtle/60 py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand Lockup */}
        <a href="#" className="flex items-baseline gap-3 group">
          <span className="font-serif italic text-2xl md:text-3xl font-normal text-ink tracking-tight group-hover:text-brass transition-colors">
            Expozy
          </span>
          <span className="mono-tag text-ink-muted text-[10px] hidden sm:inline-block">
            Bespoke Atelier • Est. 2002
          </span>
        </a>

        {/* Center: Location Coordinates & Live IST */}
        <div className="hidden lg:flex items-center gap-6 mono-tag text-ink-muted text-[11px]">
          <span>Shivaji Nagar, Bengaluru</span>
          <span className="text-border-strong">•</span>
          <span>12.9822° N, 77.6083° E</span>
          <span className="text-border-strong">•</span>
          <span className="text-ink font-medium">{timeIST}</span>
        </div>

        {/* Right Navigation & Fitting Action */}
        <div className="flex items-center gap-6 md:gap-8">
          <nav className="hidden md:flex items-center gap-6 text-xs uppercase tracking-widest font-mono text-ink-muted">
            <a href="#maisons" className="hover:text-ink transition-colors">
              The Maisons
            </a>
            <a href="#lookbook" className="hover:text-ink transition-colors">
              Lookbook
            </a>
            <a href="#process" className="hover:text-ink transition-colors">
              Process
            </a>
            <a href="#atelier" className="hover:text-ink transition-colors">
              Atelier
            </a>
          </nav>

          <button
            onClick={onOpenBooking}
            type="button"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-ink hover:bg-ink-soft text-canvas text-xs font-mono uppercase tracking-wider transition-all duration-200 active:scale-[0.98] cursor-pointer"
          >
            <span>Book Fitting</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
