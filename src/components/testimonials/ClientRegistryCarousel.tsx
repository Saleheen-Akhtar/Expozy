"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";

const testimonials = [
  {
    client: "Dr. Farhan Ahmed",
    title: "Wedding Groom — Palace Grounds",
    garment: "Royal Zardozi Raw Silk Sherwani & Velvet Stole",
    quote:
      "When you walk into Expozy's atelier in Shivaji Nagar, you realize this isn't retail shopping; it's an architectural fitting. My wedding sherwani had over 90 hours of hand zardozi bullion embroidery. The fit across the shoulders and chest was absolute perfection.",
    date: "December 2025",
    location: "Bengaluru",
    avatar: "/assets/hero/card_item_sherwani.jpg",
  },
  {
    client: "Vikramaditya Rao",
    title: "Private Equity Director",
    garment: "Midnight Navy 6x2 Double-Breasted Suit",
    quote:
      "I've had suits made on Savile Row and in Milan. What Expozy crafts with full floating horsehair canvas at their Tailored Culture flagship stands toe-to-toe with London standards. The natural drape and breathability are unmatched.",
    date: "January 2026",
    location: "UB City, Bangalore",
    avatar: "/assets/hero/card_item_navy_suit.jpg",
  },
  {
    client: "Rohan Kulkarni",
    title: "Groom & Tech Founder",
    garment: "Heritage Emerald Bandhgala & Bespoke Trousers",
    quote:
      "The basted trial fitting gave me complete confidence. Being able to try on the floating skeleton before final stitches ensured the high mandarin collar hugged my neck without choking. The hand-engraved brass buttons are heirloom grade.",
    date: "November 2025",
    location: "Indiranagar, Bangalore",
    avatar: "/assets/hero/card_item_emerald_suit.jpg",
  },
];

export default function ClientRegistryCarousel() {
  const [currentIdx, setCurrentIdx] = useState(0);

  const prev = () => {
    setCurrentIdx((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrentIdx((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const active = testimonials[currentIdx];

  return (
    <section className="relative py-32 md:py-48 bg-[#080807] text-ivory border-t border-hairline overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20 pb-8 border-b border-hairline">
          <div>
            <div className="flex items-center gap-3 mb-4 mono-tag text-[10px] text-ivory-muted/70">
              <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
              <span>CLIENT ARCHIVE // TESTIMONIALS</span>
              <span>•</span>
              <span>15,000+ COMMISSIONS</span>
            </div>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-display font-black uppercase tracking-tight text-ivory">
              THE PATRON <span className="font-serif italic font-normal text-gold">Registry</span>
            </h2>
          </div>

          {/* Minimalist Arrow Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={prev}
              aria-label="Previous Testimonial"
              className="w-12 h-12 rounded-full border border-hairline hover:border-gold hover:text-gold flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={next}
              aria-label="Next Testimonial"
              className="w-12 h-12 rounded-full border border-hairline hover:border-gold hover:text-gold flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Carousel Slide Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center p-8 sm:p-12 rounded-3xl border border-hairline bg-ink-card shadow-2xl">
          {/* Avatar and Garment Spec */}
          <div className="lg:col-span-4 flex flex-col items-center sm:items-start gap-6">
            <div className="relative w-36 h-48 sm:w-48 sm:h-64 rounded-2xl overflow-hidden border border-hairline-gold shadow-lg bg-ink-soft">
              <Image
                src={active.avatar}
                alt={active.client}
                fill
                className="object-cover filter contrast-125"
              />
            </div>
            <div>
              <h3 className="font-display font-bold text-2xl uppercase tracking-wide text-ivory">
                {active.client}
              </h3>
              <p className="font-mono text-xs text-gold mt-1">{active.title}</p>
              <p className="mono-tag text-[10px] text-ivory-muted/60 mt-1">
                {active.location} • {active.date}
              </p>
            </div>
          </div>

          {/* Minimalist Typography Quote */}
          <div className="lg:col-span-8 space-y-6">
            <Quote className="w-10 h-10 text-gold/30" />
            <p className="font-serif italic text-2xl sm:text-3xl md:text-4xl text-ivory leading-relaxed">
              &ldquo;{active.quote}&rdquo;
            </p>
            <div className="pt-6 border-t border-hairline/60">
              <span className="mono-tag text-xs text-gold/80 block">
                COMMISSIONED SILHOUETTE:
              </span>
              <p className="font-mono text-sm text-ivory-muted mt-1">{active.garment}</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
