"use client";

import { useState } from "react";

interface MaisonItem {
  number: string;
  name: string;
  specialty: string;
  description: string;
  image: string;
  address: string;
  landmark: string;
  garment: string;
  established: string;
}

const maisonItems: MaisonItem[] = [
  {
    number: "01",
    name: "Expozy Tailored Culture",
    specialty: "Bespoke 2-Piece & 3-Piece Suiting",
    description:
      "Our flagship suiting atelier dedicated exclusively to floating full-canvas tailoring, business attire, and formal dinner jackets.",
    image: "https://expozy.in/wp-content/uploads/2026/09/2-1-1024x1024.webp",
    address: "109 Narayan Pillai Street",
    landmark: "Shivaji Nagar, Bengaluru",
    garment: "Three-Piece Suit",
    established: "EST. 2002",
  },
  {
    number: "02",
    name: "Expozy House of Fabric",
    specialty: "European Wool Library & Royal Silks",
    description:
      "Over 4,000 rolls of imported worsteds, cashmeres, Irish linens, and pure mulberry silks curated for custom commission.",
    image: "https://expozy.in/wp-content/uploads/2026/05/DSC01085-1-1-1024x683.webp",
    address: "Commercial Street Cross",
    landmark: "Shivaji Nagar, Bengaluru",
    garment: "Custom Blazer",
    established: "EST. 2008",
  },
  {
    number: "03",
    name: "Expozy Designer Boutique",
    specialty: "Royal Sherwanis & Bridal Couture",
    description:
      "Imperial wedding wear, antique bullion zardozi embroidery, royal Rajputana bandhgalas, and bespoke bridal ensembles.",
    image: "https://expozy.in/wp-content/uploads/2026/06/WhatsApp-Image-2026-05-17-at-9.56.47-PM-768x1024.jpg",
    address: "O.T.C. Road",
    landmark: "Shivaji Nagar, Bengaluru",
    garment: "Royal Sherwani",
    established: "EST. 2012",
  },
  {
    number: "04",
    name: "Expozy Creations",
    specialty: "Artisanal Separates & Festive Wear",
    description:
      "Nehru jackets, tailored trousers, hand-embroidered festive kurtas, and luxury everyday bespoke separates.",
    image: "https://expozy.in/wp-content/uploads/2026/09/8-1-1024x1024.webp",
    address: "Main Guard Cross Road",
    landmark: "Shivaji Nagar, Bengaluru",
    garment: "Custom Blazer",
    established: "EST. 2016",
  },
];

interface VivDisciplinesProps {
  onOpenBookingWithGarment: (garment: string) => void;
}

export default function VivDisciplines({
  onOpenBookingWithGarment,
}: VivDisciplinesProps) {
  const [activeMaison, setActiveMaison] = useState<number>(0);

  return (
    <section
      id="maisons"
      className="w-full bg-white text-black py-24 sm:py-32 px-6 sm:px-12 border-t border-black/[0.04]"
    >
      <div className="max-w-[1600px] mx-auto">
        {/* Section Header (Minimal ViV Headline + Coordinates) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-16 sm:mb-20 pb-6 border-b border-black/[0.08]">
          <div>
            <span className="font-mono text-[11px] tracking-[0.2em] text-black/50 uppercase block mb-2">
              THE SHIVAJI NAGAR COMPASS // 04 HOUSES
            </span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-sans font-bold tracking-tight">
              The Maisons &amp; Disciplines
            </h2>
          </div>

          <div className="text-left md:text-right max-w-[320px]">
            <p className="text-xs sm:text-sm text-black/60 font-sans leading-relaxed">
              Four specialized houses across Shivaji Nagar, Bengaluru, each dedicated to a distinct tailoring discipline.
            </p>
          </div>
        </div>

        {/* Asymmetric 4-Maison Editorial Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {maisonItems.map((item, idx) => {
            const isHovered = activeMaison === idx;

            return (
              <article
                key={idx}
                onMouseEnter={() => setActiveMaison(idx)}
                onClick={() => onOpenBookingWithGarment(item.garment)}
                className="group cursor-pointer flex flex-col justify-between p-6 sm:p-7 bg-[#FAF9F6] border border-black/[0.06] hover:border-black/30 transition-all duration-500 hover:shadow-lg"
              >
                {/* Top Meta */}
                <div>
                  <div className="flex items-center justify-between pb-4 mb-5 border-b border-black/[0.08]">
                    <span className="font-mono text-xs font-semibold text-black/40 group-hover:text-black transition-colors">
                      MAISON {item.number}
                    </span>
                    <span className="font-mono text-[10px] text-black/40 tracking-wider">
                      {item.established}
                    </span>
                  </div>

                  {/* Image Container with Subtle Zoom */}
                  <div className="relative w-full aspect-[4/5] overflow-hidden bg-neutral-200 mb-6">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors" />
                  </div>

                  {/* Title & Specialty */}
                  <h3 className="font-sans font-bold text-lg sm:text-xl tracking-tight text-black group-hover:opacity-70 transition-opacity">
                    {item.name}
                  </h3>
                  <p className="font-mono text-xs text-black/60 uppercase tracking-wider mt-1 mb-3">
                    {item.specialty}
                  </p>
                  <p className="text-xs text-black/60 font-sans leading-relaxed line-clamp-3">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Address & Action */}
                <div className="pt-6 mt-6 border-t border-black/[0.08] flex items-end justify-between">
                  <div>
                    <span className="block text-[11px] font-mono text-black/80 font-medium">
                      {item.address}
                    </span>
                    <span className="block text-[10px] font-mono text-black/40">
                      {item.landmark}
                    </span>
                  </div>

                  <span className="font-mono text-xs text-black transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
                    ↗
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}