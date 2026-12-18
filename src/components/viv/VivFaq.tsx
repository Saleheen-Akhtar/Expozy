"use client";

import { useState } from "react";

interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    id: "01",
    category: "BRIDAL & CEREMONIAL",
    question: "Why should I trust Expozy with my wedding outfit?",
    answer:
      "Your wedding is a once-in-a-lifetime occasion, and your attire defines how you carry yourself. At Expozy, every wedding sherwani and tuxedo is crafted with genuine horsehair canvas or reinforced silk interlining, 48 anatomical measure points, and master hand-embroidery. Our focus is not mass-producing suits, but engineering poise and lifelong drape.",
  },
  {
    id: "02",
    category: "PRODUCTION TIMELINE",
    question: "How long does it take to make a custom suit or royal sherwani?",
    answer:
      "Standard bespoke commissions typically take 7 to 14 days, which includes the skeleton baste trial and final poise fitting. Heavily hand-embroidered zardozi bridal sherwanis require 2 to 3 weeks due to intricate bullion wire artistry. For urgent celebrations in Bengaluru, our Shivaji Nagar master cutting bench offers an express same-day tailoring service.",
  },
  {
    id: "03",
    category: "ATELIER PROTOCOL",
    question: "Do I need an appointment for measurements and fabric consultations?",
    answer:
      "Walk-ins are warmly welcome at our 109 Narayan Pillai Street flagship atelier. However, to guarantee dedicated time with master cutter Jamal Bhai or our lead styling concierge for fabric drape consultation and 48-point measurement, we recommend booking a Fitting Docket in advance.",
  },
  {
    id: "04",
    category: "FABRIC PROVENANCE",
    question: "What fabrics and mills are available at Expozy?",
    answer:
      "We source directly from legendary international and heritage mills, including Scabal Super 150s, Dormeuil ceremonial barathea, Loro Piana cashmeres, Huddersfield worsteds, and hand-spun Banarasi raw silks. Over 4,000 rolls are permanently cataloged in our Shivaji Nagar fabric library.",
  },
];

export default function VivFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="w-full bg-[#FAF9F6] text-black py-24 sm:py-32 px-6 sm:px-12 border-t border-black/[0.04]">
      <div className="max-w-[1600px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-16 sm:mb-20 pb-6 border-b border-black/[0.08]">
          <div>
            <span className="font-mono text-[11px] tracking-[0.2em] text-black/50 uppercase block mb-2">
              ATELIER DOCKET // INQUIRIES
            </span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-sans font-bold tracking-tight">
              Frequently Asked Inquiries
            </h2>
          </div>

          <div className="text-left md:text-right max-w-[340px]">
            <p className="text-xs sm:text-sm text-black/60 font-sans leading-relaxed">
              Essential guidance on commissioning, baste fitting schedules, mill fabrics, and atelier protocol.
            </p>
          </div>
        </div>

        {/* Minimal Accordion List */}
        <div className="max-w-[1100px] mx-auto flex flex-col border-t border-black/[0.08]">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="border-b border-black/[0.08] transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full py-6 sm:py-8 flex items-baseline justify-between text-left group cursor-pointer"
                >
                  <div className="flex items-baseline gap-4 sm:gap-6 pr-4">
                    <span className="font-mono text-xs text-black/40 group-hover:text-black transition-colors">
                      [{faq.id}]
                    </span>
                    <div>
                      <span className="block font-mono text-[10px] text-black/40 uppercase tracking-widest mb-1">
                        {faq.category}
                      </span>
                      <h3 className="font-sans font-semibold text-lg sm:text-xl text-black group-hover:opacity-70 transition-opacity">
                        {faq.question}
                      </h3>
                    </div>
                  </div>

                  <span className="font-mono text-xl font-light text-black/40 group-hover:text-black transition-colors shrink-0">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div className="pb-8 pl-10 sm:pl-16 pr-6 text-sm sm:text-base text-black/70 font-sans leading-relaxed animate-in fade-in duration-300 max-w-[920px]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}