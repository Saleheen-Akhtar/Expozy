"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

interface LuxuryNavbarProps {
  onOpenBooking: () => void;
}

export default function LuxuryNavbar({ onOpenBooking }: LuxuryNavbarProps) {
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
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      clearInterval(interval);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-ink-pure/90 backdrop-blur-xl border-b border-hairline py-3.5"
          : "bg-gradient-to-b from-ink-pure/95 via-ink-pure/60 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
        {/* Brand Master Lockup */}
        <a href="#" className="flex items-center gap-3.5 group">
          <span className="font-serif italic text-2xl md:text-3xl font-bold tracking-wider text-ivory group-hover:text-gold transition-colors duration-300">
            Expozy
          </span>
          <span className="hidden sm:inline-block h-4 w-[1px] bg-white/20"></span>
          <span className="mono-tag text-ivory-muted/80 tracking-ultra hidden sm:inline-block text-[10px]">
            EST. 2002 • BESPOKE ATELIER
          </span>
        </a>

        {/* Center: Live Coordinates & Bangalore IST Time */}
        <div className="hidden xl:flex items-center gap-5 mono-tag text-ivory-muted/70 text-[11px]">
          <div className="flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>SHIVAJI NAGAR, BENGALURU</span>
          </div>
          <span>•</span>
          <span>12.9822° N, 77.6083° E</span>
          <span>•</span>
          <span className="text-ivory font-mono font-medium">{timeIST}</span>
        </div>

        {/* Right Navigation & Fitting Docket Trigger */}
        <div className="flex items-center gap-6">
          <nav className="hidden md:flex items-center gap-6 text-xs uppercase tracking-widest font-mono text-ivory/80">
            <a
              href="#maisons"
              className="group relative overflow-hidden h-6 inline-flex items-center cursor-pointer"
            >
              <span className="inline-block transition-transform duration-300 ease-out group-hover:-translate-y-full text-ivory/90 leading-6">
                THE MAISONS
              </span>
              <span className="absolute top-full left-0 inline-block text-gold transition-transform duration-300 ease-out group-hover:-translate-y-full font-medium leading-6">
                THE MAISONS
              </span>
            </a>

            <a
              href="#lookbook"
              className="group relative overflow-hidden h-6 inline-flex items-center cursor-pointer"
            >
              <span className="inline-block transition-transform duration-300 ease-out group-hover:-translate-y-full text-ivory/90 leading-6">
                LOOKBOOK
              </span>
              <span className="absolute top-full left-0 inline-block text-gold transition-transform duration-300 ease-out group-hover:-translate-y-full font-medium leading-6">
                LOOKBOOK
              </span>
            </a>

            <a
              href="#protocol"
              className="group relative overflow-hidden h-6 inline-flex items-center cursor-pointer"
            >
              <span className="inline-block transition-transform duration-300 ease-out group-hover:-translate-y-full text-ivory/90 leading-6">
                PROTOCOL
              </span>
              <span className="absolute top-full left-0 inline-block text-gold transition-transform duration-300 ease-out group-hover:-translate-y-full font-medium leading-6">
                PROTOCOL
              </span>
            </a>

            <a
              href="#contact"
              className="group relative overflow-hidden h-6 inline-flex items-center cursor-pointer"
            >
              <span className="inline-block transition-transform duration-300 ease-out group-hover:-translate-y-full text-ivory/90 leading-6">
                CONCIERGE
              </span>
              <span className="absolute top-full left-0 inline-block text-gold transition-transform duration-300 ease-out group-hover:-translate-y-full font-medium leading-6">
                CONCIERGE
              </span>
            </a>
          </nav>

          <button
            onClick={onOpenBooking}
            type="button"
            className="group relative inline-flex items-center gap-2.5 px-4 sm:px-5 py-2 sm:py-2.5 border border-hairline-gold bg-ink/70 hover:bg-gold hover:text-ink hover:border-gold text-ivory rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-300 shadow-sm cursor-pointer"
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
