"use client";

import { useEffect, useState } from "react";

interface AtelierHeaderProps {
  onOpenBooking: () => void;
}

export default function AtelierHeader({ onOpenBooking }: AtelierHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [bengaluruTime, setBengaluruTime] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    const updateTime = () => {
      try {
        const now = new Date();
        const ist = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(now);
        setBengaluruTime(`${ist} IST`);
      } catch {
        setBengaluruTime("BANGALORE");
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 30000);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(interval);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-4 sm:px-8 pointer-events-none ${
          scrolled ? "pt-3 sm:pt-4" : "pt-6 sm:pt-8"
        }`}
      >
        <div className="max-w-[1440px] mx-auto flex items-center justify-between pointer-events-auto">
          {/* Brand Seal */}
          <a
            href="#"
            className="group flex items-center gap-3 bg-black/40 backdrop-blur-xl border border-white/[0.08] px-4 py-2 rounded-full shadow-2xl hover:border-white/20 transition-all duration-300"
          >
            <div className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center font-serif text-xs font-bold">
              E
            </div>
            <div className="flex flex-col">
              <span className="font-sans font-bold text-xs tracking-wider text-white group-hover:text-[#E8D0A0] transition-colors">
                EXPOZY
              </span>
              <span className="font-mono text-[9px] text-white/40 tracking-widest uppercase">
                EST. 2002 // BLR
              </span>
            </div>
          </a>

          {/* Center Links Pill */}
          <nav className="hidden md:flex items-center gap-1 bg-black/40 backdrop-blur-xl border border-white/[0.08] px-2 py-1.5 rounded-full shadow-2xl">
            {[
              { label: "The Craft", href: "#craft" },
              { label: "Floating Canvas", href: "#anatomy" },
              { label: "4 Maisons", href: "#maisons" },
              { label: "The Ritual", href: "#ritual" },
              { label: "Patron Ledger", href: "#ledger" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-4 py-1.5 text-xs font-sans font-medium text-white/70 hover:text-white hover:bg-white/[0.06] rounded-full transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right IST Clock + Reserve Pill */}
          <div className="flex items-center gap-2.5">
            <div className="hidden lg:flex items-center gap-2 bg-black/40 backdrop-blur-xl border border-white/[0.08] px-3.5 py-2 rounded-full shadow-2xl">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E8D0A0] animate-pulse" />
              <span className="font-mono text-[10px] text-white/50 tracking-widest uppercase">
                {bengaluruTime || "12.9822° N"}
              </span>
            </div>

            <button
              type="button"
              onClick={onOpenBooking}
              className="group relative inline-flex items-center gap-2.5 bg-white text-black pl-4 pr-1.5 py-1.5 rounded-full shadow-xl hover:bg-[#E8D0A0] transition-all duration-300"
            >
              <span className="font-sans text-xs font-semibold tracking-tight">
                Reserve Fitting
              </span>
              <span className="w-6 h-6 rounded-full bg-black/10 flex items-center justify-center text-xs transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300">
                ↗
              </span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden w-10 h-10 rounded-full bg-black/60 backdrop-blur-xl border border-white/[0.1] flex flex-col items-center justify-center gap-1 text-white shadow-xl"
              aria-label="Toggle Navigation"
            >
              <span
                className={`w-4 h-[1.5px] bg-white transition-transform duration-300 ${
                  mobileMenuOpen ? "rotate-45 translate-y-[2.5px]" : ""
                }`}
              />
              <span
                className={`w-4 h-[1.5px] bg-white transition-transform duration-300 ${
                  mobileMenuOpen ? "-rotate-45 -translate-y-[2.5px]" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* Mobile Fullscreen Glass Overlay */}
        {mobileMenuOpen && (
          <div className="md:hidden pointer-events-auto fixed inset-0 top-[70px] bg-black/95 backdrop-blur-2xl z-40 p-6 flex flex-col justify-between border-t border-white/10 animate-in fade-in duration-300">
            <div className="flex flex-col gap-5 pt-6">
              <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest">
                ATELIER DIRECTORY
              </span>
              {[
                { label: "The Craft", href: "#craft" },
                { label: "Floating Canvas Anatomy", href: "#anatomy" },
                { label: "The 4 Shivaji Nagar Maisons", href: "#maisons" },
                { label: "The 6-Stage Bespoke Ritual", href: "#ritual" },
                { label: "Patron Ledger & Reviews", href: "#ledger" },
                { label: "Bespoke Fitting Docket", href: "#booking" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-sans text-2xl font-semibold text-white tracking-tight hover:text-[#E8D0A0] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="pt-6 border-t border-white/10 flex flex-col gap-3">
              <div className="font-mono text-xs text-white/50">
                109 Narayan Pillai Street, Shivaji Nagar, Bengaluru
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full bg-white text-black py-3.5 rounded-full text-center font-sans font-semibold text-sm hover:bg-[#E8D0A0] transition-colors"
              >
                Reserve Fitting Docket
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}