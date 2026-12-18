"use client";

import { useEffect, useState } from "react";

interface Silhouette {
  id: string;
  name: string;
  disciplines: string;
  image: string;
  color: string;
}

const silhouettesList: Silhouette[] = [
  {
    id: "3-piece",
    name: "Three-Piece Suits",
    disciplines: "Full Floating Canvas / Vest & Trouser",
    image: "https://expozy.in/wp-content/uploads/2026/09/2-1-1024x1024.webp",
    color: "#EBE5DF",
  },
  {
    id: "2-piece",
    name: "Two-Piece Suits",
    disciplines: "Super 150s Wool / Notch & Peak Lapel",
    image: "https://expozy.in/wp-content/uploads/2026/09/1-1-1024x1024.webp",
    color: "#D8DFE0",
  },
  {
    id: "tuxedo",
    name: "Custom Tuxedos",
    disciplines: "Black Tie / Silk Faille Lapels & Velvet",
    image: "https://expozy.in/wp-content/uploads/2026/09/3-1-1024x1024.webp",
    color: "#DEDCD7",
  },
  {
    id: "blazer",
    name: "Custom Blazers",
    disciplines: "Floating Canvas / Neapolitan Soft Shoulder",
    image: "https://expozy.in/wp-content/uploads/2026/09/4-1-1024x1024.webp",
    color: "#DFDACF",
  },
  {
    id: "sherwani",
    name: "Royal Sherwanis",
    disciplines: "Mulberry Raw Silk / Hand-Embroidered Zardozi",
    image: "https://expozy.in/wp-content/uploads/2026/09/5-1-1024x1024.webp",
    color: "#EDE3D4",
  },
  {
    id: "bandhgala",
    name: "Regal Bandhgalas",
    disciplines: "Indian Royalty / Heirloom Crest Buttons",
    image: "https://expozy.in/wp-content/uploads/2026/09/6-1-1024x1024.webp",
    color: "#D7DFD8",
  },
  {
    id: "kurta",
    name: "Designer Kurtas",
    disciplines: "Festive Matka Silk & Handloom Cotton",
    image: "https://expozy.in/wp-content/uploads/2026/09/7-1-1024x1024.webp",
    color: "#DFD7CE",
  },
  {
    id: "nehru",
    name: "Nehru Jackets",
    disciplines: "Mandarin Collar / Textured Wool Waistcoats",
    image: "https://expozy.in/wp-content/uploads/2026/09/8-1-1024x1024.webp",
    color: "#D8D3CC",
  },
  {
    id: "shirt",
    name: "Bespoke Shirts",
    disciplines: "Egyptian Giza Cotton / French Cuffs",
    image: "https://expozy.in/wp-content/uploads/2026/09/9-1-1024x1024.webp",
    color: "#D0D7DF",
  },
  {
    id: "trousers",
    name: "Custom Trousers",
    disciplines: "Gurkha & Side Adjusters / Pleated Front",
    image: "https://expozy.in/wp-content/uploads/2026/09/10-1-1024x1024.webp",
    color: "#D5D0C9",
  },
];

interface VivSilhouettesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSilhouette: (name: string) => void;
}

export default function VivSilhouettesDrawer({
  isOpen,
  onClose,
  onSelectSilhouette,
}: VivSilhouettesDrawerProps) {
  const [activeSilhouette, setActiveSilhouette] = useState<Silhouette>(
    silhouettesList[0]
  );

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
      className="fixed inset-0 z-50 text-black flex flex-col justify-between overflow-y-auto transition-colors duration-500 animate-in fade-in duration-300"
      style={{ backgroundColor: activeSilhouette.color }}
    >
      {/* Top Header Row */}
      <div className="w-full px-6 sm:px-12 py-6 flex items-center justify-between border-b border-black/[0.08]">
        <h1 className="font-sans font-bold text-base tracking-tight uppercase">
          Expozy Signature Silhouettes
        </h1>

        <button
          onClick={onClose}
          type="button"
          className="group flex items-center gap-2 font-normal text-sm hover:opacity-60 transition-opacity cursor-pointer"
        >
          <span>Close</span>
          <svg
            fill="none"
            viewBox="0 0 22 22"
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 rotate-45"
          >
            <path d="M11 0v22M22 11H0" stroke="#000" strokeWidth="2" />
          </svg>
        </button>
      </div>

      {/* Main Drawer Body: Split Layout */}
      <div className="w-full max-w-[1400px] mx-auto px-6 sm:px-12 py-10 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Typographic Interactive List */}
        <div className="lg:col-span-7 flex flex-col gap-1 max-h-[70vh] overflow-y-auto pr-2">
          {silhouettesList.map((item, idx) => {
            const isSelected = activeSilhouette.id === item.id;
            return (
              <div
                key={item.id}
                onMouseEnter={() => setActiveSilhouette(item)}
                onClick={() => {
                  onSelectSilhouette(item.name);
                  onClose();
                }}
                className={`group cursor-pointer py-3.5 px-4 transition-all duration-300 flex items-center justify-between border-b border-black/[0.06] ${
                  isSelected
                    ? "bg-black text-white pl-6"
                    : "hover:pl-6 hover:bg-black/5"
                }`}
              >
                <div className="flex items-baseline gap-4">
                  <span
                    className={`font-mono text-xs ${
                      isSelected ? "text-white/50" : "text-black/40"
                    }`}
                  >
                    {idx < 9 ? `0${idx + 1}` : idx + 1}
                  </span>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-sans font-normal tracking-tight">
                      {item.name}
                    </h3>
                    <p
                      className={`text-xs mt-0.5 font-mono ${
                        isSelected ? "text-white/70" : "text-black/50"
                      }`}
                    >
                      {item.disciplines}
                    </p>
                  </div>
                </div>

                <div className="hidden sm:flex items-center gap-2">
                  <span className="text-sm font-light">↗</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Floating Silhouette Preview Card */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="w-full max-w-[420px] bg-white p-3 shadow-lg border border-black/[0.06]">
            <div className="relative w-full aspect-[3/4] bg-[#F2F1EE] overflow-hidden mb-3">
              <img
                src={activeSilhouette.image}
                alt={activeSilhouette.name}
                className="w-full h-full object-cover transition-opacity duration-300"
              />
            </div>

            <div className="flex flex-col pt-1">
              <h4 className="font-sans font-bold text-base text-black">
                {activeSilhouette.name}
              </h4>
              <span className="text-xs font-mono text-black/50 mt-0.5">
                {activeSilhouette.disciplines}
              </span>

              <button
                type="button"
                onClick={() => {
                  onSelectSilhouette(activeSilhouette.name);
                  onClose();
                }}
                className="w-full mt-4 py-3 bg-black text-white text-xs font-sans tracking-wider uppercase font-medium hover:bg-black/85 transition-colors cursor-pointer"
              >
                Commission This Silhouette +
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Status Bar */}
      <div className="w-full px-6 sm:px-12 py-4 border-t border-black/[0.08] flex items-center justify-between text-xs font-mono text-black/50">
        <span>EXPOZY BESPOKE SILHOUETTE DOCKET</span>
        <span>109 NARAYAN PILLAI ST, SHIVAJI NAGAR, BENGALURU</span>
      </div>
    </div>
  );
}
