"use client";

import { useState } from "react";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  commission: string;
  year: string;
  highlight: string;
}

const testimonials: Testimonial[] = [
  {
    quote:
      "Jamal Bhai and Parvez Master are true masters of the craft. Their extensive experience in customized suits truly shines through in every piece they construct. Whether it's a three-piece business suit or a wedding ensemble, their attention to shoulder slope and drape ensures absolute perfection.",
    author: "Business Patron Since 2022",
    role: "Corporate Executive",
    commission: "Bespoke 3-Piece Suiting & Custom Shirts",
    year: "COMMISSION 2022",
    highlight: "Jamal Bhai & Parvez Master",
  },
  {
    quote:
      "Since 2017, Expozy has been our family's trusted bespoke house. When I urgently needed a tailored suit while abroad, Feroz Bhai didn't hesitate. We connected over a video consultation, guided measurements millimeter-by-millimeter, and 3 weeks later the suit arrived in the US fitting like an absolute dream.",
    author: "International Patron",
    role: "Global Client (UK & US)",
    commission: "Virtual Video Consultation & Overseas Delivery",
    year: "COMMISSION 2017",
    highlight: "Global Video Fitting",
  },
  {
    quote:
      "I chose Expozy for my wedding reception suit. Both the baste trial and final fitting went smoothly. The final result was exactly how I envisioned: flawless collar hug, high armholes, and perfect trouser break. Faisal provided exceptional advice on pocket square styling and accessories.",
    author: "Groom Patron",
    role: "Wedding Commission",
    commission: "Full Floating Canvas Tuxedo & Accessories",
    year: "COMMISSION 2024",
    highlight: "Wedding Reception Ensemble",
  },
  {
    quote:
      "I have been visiting Expozy for over 5 years. Feroz uncle, the owner, is exceptionally warm and welcoming, and the tailoring team genuinely understands what silhouette flatters your build. My three-piece suit was razor-sharp and makes you stand tall in any room.",
    author: "Patron of 5 Years",
    role: "Bengaluru Patron",
    commission: "Festive Kurtas, Silk Waistcoats & 3-Piece Suit",
    year: "COMMISSION 2021",
    highlight: "5-Year Heritage Client",
  },
  {
    quote:
      "Mr. Feroz Khan went above and beyond to ensure my bespoke suit was cut, fitted, and delivered within a single day for an urgent event. It is genuinely rare to discover such a fusion of traditional bench craft, rapid execution, and courteous hospitality in Bangalore.",
    author: "Express Client",
    role: "Urgent Commission",
    commission: "Express Same-Day Hand-Tailored Suit",
    year: "COMMISSION 2024",
    highlight: "Same-Day Delivery",
  },
];

export default function VivTestimonials() {
  const [activeTestimonial, setActiveTestimonial] = useState<number>(0);

  return (
    <section className="w-full bg-white text-black py-24 sm:py-32 px-6 sm:px-12 border-t border-black/[0.04]">
      <div className="max-w-[1600px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-16 sm:mb-20 pb-6 border-b border-black/[0.08]">
          <div>
            <span className="font-mono text-[11px] tracking-[0.2em] text-black/50 uppercase block mb-2">
              VERIFIED PATRON REGISTRY // ARCHIVE
            </span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-sans font-bold tracking-tight">
              Client Reflections &amp; Reviews
            </h2>
          </div>

          <div className="text-left md:text-right max-w-[340px]">
            <p className="text-xs sm:text-sm text-black/60 font-sans leading-relaxed">
              Verbatim reflections from patrons across Bengaluru and around the world, commissioned at our Shivaji Nagar ateliers.
            </p>
          </div>
        </div>

        {/* Featured Editorial Quote + Ledger Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Active Featured Quote (7 Cols) */}
          <div className="lg:col-span-7 bg-[#FAF9F6] border border-black/[0.08] p-8 sm:p-12 md:p-14 flex flex-col justify-between min-h-[420px]">
            <div>
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-black/[0.08]">
                <span className="font-mono text-xs font-semibold text-black uppercase tracking-wider">
                  {testimonials[activeTestimonial].year}
                </span>
                <span className="font-mono text-[11px] text-black/50 uppercase bg-black/5 px-2 py-0.5">
                  {testimonials[activeTestimonial].highlight}
                </span>
              </div>

              <blockquote className="font-serif italic text-xl sm:text-2xl md:text-3xl font-light text-black leading-snug">
                “{testimonials[activeTestimonial].quote}”
              </blockquote>
            </div>

            <div className="pt-8 mt-8 border-t border-black/[0.08] flex items-baseline justify-between">
              <div>
                <h3 className="font-sans font-bold text-base sm:text-lg text-black">
                  {testimonials[activeTestimonial].author}
                </h3>
                <p className="font-sans text-xs text-black/60 mt-0.5">
                  {testimonials[activeTestimonial].role}
                </p>
              </div>

              <span className="font-mono text-xs text-black/50 uppercase tracking-widest text-right">
                {testimonials[activeTestimonial].commission}
              </span>
            </div>
          </div>

          {/* Right: Interactive Registry List (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col border-t border-black/[0.08]">
            {testimonials.map((t, idx) => {
              const isSelected = activeTestimonial === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveTestimonial(idx)}
                  className={`w-full text-left p-5 border-b border-black/[0.08] transition-all duration-300 flex items-center justify-between group ${
                    isSelected
                      ? "bg-black text-white pl-7"
                      : "bg-transparent text-black hover:bg-black/5 hover:pl-7"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-xs opacity-60">
                        [0{idx + 1}]
                      </span>
                      <h4 className="font-sans font-semibold text-sm sm:text-base tracking-tight">
                        {t.author}
                      </h4>
                    </div>
                    <p
                      className={`text-xs font-mono uppercase tracking-wider ${
                        isSelected ? "text-white/70" : "text-black/50"
                      }`}
                    >
                      {t.commission}
                    </p>
                  </div>

                  <span
                    className={`font-mono text-xs transition-transform ${
                      isSelected
                        ? "text-white translate-x-1"
                        : "text-black/40 group-hover:translate-x-1"
                    }`}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}