"use client";

import { useEffect } from "react";
import Image from "next/image";

interface EnigmaMenuModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenBooking: () => void;
}

const menuItems = [
  {
    title: "BESPOKE SUITING & TUXEDOS",
    icon: "/assets/enigma/icon-chest.png",
    target: "silhouettes",
    caption: "Floating Canvas Two-Piece & Double-Breasted",
  },
  {
    title: "ROYAL BRIDAL COUTURE",
    icon: "/assets/enigma/icon-shoes.png",
    target: "commissions",
    caption: "Hand-Embroidered Zardozi Sherwanis",
  },
  {
    title: "THE 4 MAISONS",
    icon: "/assets/enigma/icon-gavel.png",
    target: "manifesto",
    caption: "Narayan Pillai, Commercial St & O.T.C. Rd",
  },
  {
    title: "FLOATING CANVAS BLUEPRINT",
    icon: "/assets/enigma/icon-eye.png",
    target: "manifesto",
    caption: "48 Anatomical Coordinates // Zero Fused Glue",
  },
  {
    title: "THE 4,000 BOLT ARCHIVE",
    icon: "/assets/enigma/icon-hand.png",
    target: "vault",
    caption: "Scabal, Dormeuil & Loro Piana Cloth",
  },
  {
    title: "PATRON ARCHIVE & DOSSIERS",
    icon: "/assets/enigma/icon-butterfly.png",
    target: "reborn",
    caption: "Verbatim Reflections from Global Patrons",
  },
];

export default function EnigmaMenuModal({
  isOpen,
  onClose,
  onNavigateSection,
  onOpenBooking,
}: EnigmaMenuModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col justify-between p-6 sm:p-12 bg-black/95 backdrop-blur-2xl transition-all duration-700 animate-in fade-in"
      role="dialog"
      aria-modal="true"
    >
      {/* Background Cloud Ambience */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-25 select-none">
        <Image
          src="/assets/enigma/hero-clouds.webp"
          alt=""
          fill
          className="object-cover scale-125 filter blur-sm contrast-125"
          priority
        />
        <div className="absolute inset-0 bg-radial from-amber-950/20 via-black/80 to-black" />
      </div>

      {/* Top Header Row */}
      <div className="relative z-10 flex items-center justify-between w-full max-w-[1440px] mx-auto text-xs font-serif italic text-white/70">
        <span className="tracking-widest uppercase font-mono text-[10px] text-[#E8D0A0]">
          EXPOZY // TAILORED CULTURE // EST. 2002
        </span>
        <button
          onClick={() => {
            onClose();
            onOpenBooking();
          }}
          className="text-white hover:text-[#E8D0A0] transition-colors font-serif italic text-sm"
        >
          Reserve Private Fitting ↗
        </button>
      </div>

      {/* Center Nav List */}
      <nav className="relative z-10 my-auto text-center py-6">
        <ul className="flex flex-col gap-2.5 sm:gap-4">
          {menuItems.map((item, idx) => (
            <li key={idx} className="group">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateSection(item.target);
                }}
                className="flex flex-col items-center justify-center py-1 mx-auto"
              >
                <span className="text-2xl sm:text-4xl md:text-5xl font-serif italic uppercase text-[#FAF9F6] tracking-tight group-hover:text-[#E8D0A0] transition-all duration-300">
                  {item.title}
                </span>
                <span className="font-mono text-[10px] sm:text-[11px] text-white/40 uppercase tracking-widest mt-0.5 group-hover:text-white/70 transition-colors">
                  {item.caption}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Bottom Row */}
      <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6 w-full max-w-[1440px] mx-auto pt-6 border-t border-white/10 text-xs font-mono text-white/50">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>109 NARAYAN PILLAI ST, SHIVAJI NAGAR, BENGALURU 560001</span>
        </div>

        {/* Center Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white hover:border-white hover:bg-white hover:text-black transition-all duration-300"
        >
          <span className="text-lg leading-none">✕</span>
        </button>

        {/* Socials / Direct Lines */}
        <div className="flex items-center gap-5 text-white/70">
          <a
            href="https://wa.me/919449906840"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            WhatsApp Direct ↗
          </a>
          <span>•</span>
          <a
            href="tel:+918025590000"
            className="hover:text-white transition-colors"
          >
            +91 80 2559 0000
          </a>
          <span>•</span>
          <span>Mon - Sat: 11:00 - 21:00 IST</span>
        </div>
      </div>
    </div>
  );
}
