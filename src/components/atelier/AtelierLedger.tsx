"use client";

import { useState } from "react";

interface PatronReview {
  id: string;
  author: string;
  role: string;
  commission: string;
  year: string;
  quote: string;
  verbatimHighlight: string;
}

const reviews: PatronReview[] = [
  {
    id: "01",
    author: "Tariq Mahmood",
    role: "Senior Partner, Corporate Law",
    commission: "Bespoke Three-Piece Suit & French-Cuff Shirts",
    year: "PATRON SINCE 2022",
    verbatimHighlight: "Master Jamal Bhai & Parvez Master",
    quote:
      "Jamal Bhai and Parvez Master are true assets to the organization. Their extensive experience in customized suits truly shines through in every piece they craft. Whether it's a corporate business suit or an evening dinner jacket, their attention to shoulder slope and waist drape ensures absolute perfection.",
  },
  {
    id: "02",
    author: "Vikramaditya Rao",
    role: "Global Tech Executive (London & US)",
    commission: "Virtual Video Fitting & International Delivery",
    year: "COMMISSION 2023",
    verbatimHighlight: "Global Video Consultation",
    quote:
      "Since 2017, Expozy has been more than just a tailor for our family. When I urgently needed a bespoke suit while living in London, Feroz Bhai didn't blink. We jumped on a video call, guided measurements patiently millimeter-by-millimeter, and 3 weeks later the suit arrived fitting like an absolute dream.",
  },
  {
    id: "03",
    author: "Zeeshan Khan",
    role: "Groom Patron",
    commission: "Full Floating Canvas Tuxedo & Bridal Accessories",
    year: "WEDDING 2024",
    verbatimHighlight: "Wedding Reception Ensemble",
    quote:
      "I chose Expozy for my wedding reception suit after hearing glowing recommendations. Both the baste trial and final fitting went smoothly. The final result was exactly how I had imagined—flawless fit for shirt, trousers, and blazer, plus Faisal's stellar advice on bow tie and pocket square styling. Got my father and friends fitted here too.",
  },
  {
    id: "04",
    author: "Pranav Sundaram",
    role: "Bangalore Creative Director",
    commission: "Festive Silk Kurtas, Waistcoats & 3-Piece Suit",
    year: "PATRON OF 5 YEARS",
    verbatimHighlight: "5-Year Bangalore Loyalty",
    quote:
      "I've been visiting Expozy for the last 5 years. Feroz uncle, the owner, is extremely warm and welcoming, and the tailoring team genuinely helps you pick what fabric flatters your build. My three-piece suit was sharp, structured, and makes you feel like a million bucks.",
  },
  {
    id: "05",
    author: "Aditya Verma",
    role: "Express Commission Client",
    commission: "Express Same-Day Hand-Tailored Suit",
    year: "URGENT COMMISSION",
    verbatimHighlight: "Same-Day Delivery",
    quote:
      "Mr. Feroz Khan went above and beyond to ensure my suit was stitched, hand-pressed, and delivered within a single day for an urgent embassy gala. His courtesy and dedication to client satisfaction were evident throughout. It's rare to find such a combination of traditional bench craft, rapid turnaround, and hospitality in Bangalore.",
  },
];

export default function AtelierLedger() {
  const [activeReviewIdx, setActiveReviewIdx] = useState<number>(0);
  const activeReview = reviews[activeReviewIdx];

  return (
    <section
      id="ledger"
      className="relative w-full py-28 sm:py-40 px-4 sm:px-8 text-white"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 sm:mb-20 pb-6 border-b border-white/10">
          <div>
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.25em] text-[#E8D0A0] uppercase block mb-2">
              VERIFIED PATRON REGISTRY // ARCHIVE
            </span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-sans font-bold tracking-tight text-white">
              The Patron Ledger.
            </h2>
          </div>

          <div className="text-left md:text-right max-w-[380px]">
            <p className="text-xs sm:text-sm text-white/60 font-sans leading-relaxed">
              Verbatim reflections from patrons across Bengaluru and worldwide who have
              trusted master cutters Jamal Bhai, Parvez Master, and Feroz Khan.
            </p>
          </div>
        </div>

        {/* Double-Bezel Ledger Card */}
        <div className="p-2 sm:p-3 rounded-[2rem] bg-white/[0.02] backdrop-blur-2xl ring-1 ring-white/[0.08] border border-white/[0.08] shadow-2xl">
          <div className="rounded-[calc(2rem-0.75rem)] bg-black/40 border border-white/[0.06] p-6 sm:p-10 md:p-12 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
              {/* Left: Featured Quote (7 Cols) */}
              <div className="lg:col-span-7 flex flex-col justify-between min-h-[380px]">
                <div>
                  <div className="flex items-center justify-between pb-3 mb-6 border-b border-white/10">
                    <span className="font-mono text-xs font-semibold text-[#E8D0A0] uppercase tracking-wider bg-white/[0.05] px-3 py-1 rounded-full border border-white/10">
                      {activeReview.year}
                    </span>
                    <span className="font-mono text-xs text-white/40 uppercase tracking-widest">
                      {activeReview.verbatimHighlight}
                    </span>
                  </div>

                  <blockquote className="font-serif italic text-xl sm:text-2xl md:text-3xl font-light text-white leading-snug mb-8">
                    “{activeReview.quote}”
                  </blockquote>
                </div>

                <div className="pt-6 border-t border-white/10 flex items-baseline justify-between">
                  <div>
                    <h3 className="font-sans font-bold text-base sm:text-lg text-white">
                      {activeReview.author}
                    </h3>
                    <p className="font-sans text-xs text-white/60 mt-0.5">
                      {activeReview.role}
                    </p>
                  </div>

                  <span className="font-mono text-xs text-[#E8D0A0]/70 uppercase tracking-wider text-right">
                    {activeReview.commission}
                  </span>
                </div>
              </div>

              {/* Right: Interactive Patron Selector (5 Cols) */}
              <div className="lg:col-span-5 flex flex-col gap-2.5">
                <span className="font-mono text-[10px] uppercase tracking-widest text-white/40 mb-2">
                  CLIENT DOSSIER ARCHIVE //
                </span>

                {reviews.map((r, idx) => {
                  const isSelected = activeReviewIdx === idx;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setActiveReviewIdx(idx)}
                      className={`text-left p-4 rounded-xl border transition-all duration-300 flex items-center justify-between backdrop-blur-md ${
                        isSelected
                          ? "bg-[#E8D0A0]/15 text-white border-[#E8D0A0]/40 shadow-lg pl-6 ring-1 ring-[#E8D0A0]/20"
                          : "bg-white/[0.02] text-white/80 border-white/10 hover:border-white/20 hover:text-white hover:pl-6"
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="font-mono text-[11px] opacity-60">
                            [{r.id}]
                          </span>
                          <h4 className="font-sans font-bold text-sm tracking-tight">
                            {r.author}
                          </h4>
                        </div>
                        <span
                          className={`font-mono text-[10px] uppercase tracking-wider ${
                            isSelected ? "text-[#E8D0A0]" : "text-white/40"
                          }`}
                        >
                          {r.commission.split("&")[0].trim()}
                        </span>
                      </div>

                      <span
                        className={`font-mono text-xs ${
                          isSelected ? "text-[#E8D0A0]" : "text-white/30"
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
        </div>
      </div>
    </section>
  );
}
