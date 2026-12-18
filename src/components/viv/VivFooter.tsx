"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface VivFooterProps {
  onOpenBooking: () => void;
  onSelectSilhouette: (name: string) => void;
}

export default function VivFooter({
  onOpenBooking,
  onSelectSilhouette,
}: VivFooterProps) {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const clip1 = document.getElementById("footer-clip-group1-rect");
    const clip2 = document.getElementById("footer-clip-group2-rect");

    if (clip1 && clip2 && footerRef.current) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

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
  }, []);

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="w-full bg-[#111111] text-white pt-24 sm:pt-32 pb-12 px-6 sm:px-12 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* 1. Main Footer Grid: Strapline + 3 Link Columns (ViV Style) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 pb-16 sm:pb-24 border-b border-white/10">
          {/* Expozy Strapline */}
          <div className="lg:col-span-5 text-2xl sm:text-4xl md:text-[42px] font-sans font-light leading-[1.2] tracking-tight text-white/95">
            <p className="mb-1">
              <em className="font-serif italic font-normal text-white">Expozy</em>{" "}
              is{" "}
              <em className="font-serif italic font-normal text-white">
                bespoke tailoring
              </em>
              .
            </p>
            <p className="mb-1">
              <em className="font-serif italic font-normal text-white">Expozy</em>{" "}
              is{" "}
              <em className="font-serif italic font-normal text-white">
                royal couture
              </em>
              .
            </p>
            <p className="mb-1">
              We craft{" "}
              <em className="font-serif italic font-normal text-white">
                distinguished
              </em>{" "}
              silhouettes.
            </p>
            <p>
              Come{" "}
              <em className="font-serif italic font-normal text-white">create</em>{" "}
              with us.
            </p>
          </div>

          {/* Column 1: Services */}
          <div className="lg:col-span-3 flex flex-col gap-2.5 text-sm">
            <span className="font-mono text-xs uppercase text-white/40 tracking-wider mb-2">
              Services
            </span>
            {[
              "Two-Piece Suits",
              "Three-Piece Suits",
              "Custom Tuxedos",
              "Custom Blazers",
              "Royal Sherwanis",
              "Bandhgalas",
              "Kurtas & Pyjamas",
              "Nehru Jackets",
              "Bespoke Shirts & Trousers",
            ].map((garment) => (
              <button
                key={garment}
                type="button"
                onClick={() => onSelectSilhouette(garment)}
                className="text-left text-white/70 hover:text-white transition-colors cursor-pointer text-[13px]"
              >
                {garment}
              </button>
            ))}
          </div>

          {/* Column 2: The 4 Branches */}
          <div className="lg:col-span-2 flex flex-col gap-2.5 text-sm">
            <span className="font-mono text-xs uppercase text-white/40 tracking-wider mb-2">
              Our Branches
            </span>
            <a
              href="#maisons"
              className="text-white/70 hover:text-white transition-colors text-[13px]"
            >
              Expozy Tailored Culture
            </a>
            <a
              href="#maisons"
              className="text-white/70 hover:text-white transition-colors text-[13px]"
            >
              Expozy House of Fabric
            </a>
            <a
              href="#maisons"
              className="text-white/70 hover:text-white transition-colors text-[13px]"
            >
              Expozy Designer Boutique
            </a>
            <a
              href="#maisons"
              className="text-white/70 hover:text-white transition-colors text-[13px]"
            >
              Expozy Creations
            </a>
            <button
              onClick={onOpenBooking}
              type="button"
              className="text-left text-white/70 hover:text-white transition-colors text-[13px] font-medium pt-2"
            >
              Fitting Docket ↗
            </button>
          </div>

          {/* Column 3: Atelier Concierge */}
          <div className="lg:col-span-2 flex flex-col gap-2.5 text-sm">
            <span className="font-mono text-xs uppercase text-white/40 tracking-wider mb-2">
              Atelier Concierge
            </span>
            <p className="text-white/80 text-[13px] leading-relaxed">
              109 Narayan Pillai Street,
              <br />
              Commercial Street Cross, Shivaji Nagar,
              <br />
              Bengaluru 560001
            </p>
            <div className="pt-2 flex flex-col gap-1.5 text-[13px]">
              <a
                href="https://wa.me/919449906840"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:opacity-75 transition-opacity font-mono"
              >
                WhatsApp: +91 94499 06840 ↗
              </a>
              <a
                href="tel:+918025590000"
                className="text-white/70 hover:text-white transition-colors font-mono"
              >
                Tel: +91 80 2559 0000
              </a>
              <span className="text-white/40 text-xs font-mono">
                Mon - Sat: 11:00 - 21:00 IST
              </span>
            </div>
          </div>
        </div>

        {/* 2. Giant EXPOZY Bottom Wordmark (ViV Style with Opposing Mask Reveal) */}
        <div className="pt-12 sm:pt-16 pb-8">
          <svg
            fill="none"
            viewBox="0 0 980 185"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto overflow-visible"
          >
            <defs>
              <clipPath id="footer-clip-group1" clipPathUnits="userSpaceOnUse">
                <rect
                  id="footer-clip-group1-rect"
                  x="980"
                  y="0"
                  width="0"
                  height="185"
                />
              </clipPath>
              <clipPath id="footer-clip-group2" clipPathUnits="userSpaceOnUse">
                <rect
                  id="footer-clip-group2-rect"
                  x="0"
                  y="0"
                  width="0"
                  height="185"
                />
              </clipPath>
            </defs>

            <g clipPath="url(#footer-clip-group1)">
              <text
                x="0"
                y="160"
                fill="#FFFFFF"
                className="font-sans font-black tracking-tight"
                style={{
                  fontSize: "190px",
                  letterSpacing: "-0.05em",
                }}
              >
                EXPOZY
              </text>
            </g>

            <g clipPath="url(#footer-clip-group2)">
              <text
                x="0"
                y="160"
                fill="#FFFFFF"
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

        {/* 3. Bottom Copyright Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-white/40 pt-6 border-t border-white/10">
          <div>© 2026 EXPOZY TAILORED CULTURE. ALL RIGHTS RESERVED.</div>
          <div className="flex items-center gap-6">
            <span>SHIVAJI NAGAR, BENGALURU</span>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="hover:text-white transition-colors"
            >
              BACK TO TOP ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
