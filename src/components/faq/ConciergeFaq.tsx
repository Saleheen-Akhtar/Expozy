"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "Why should I trust Expozy with my wedding outfit or ceremonial silhouette?",
    a: "Founded in 2002 in Shivaji Nagar, Expozy has crafted over 15,000 bespoke groom silhouettes and formal suits. We are one of the rare ateliers combining classical Savile Row full-floating horsehair canvas drafting with generational Mughal zardozi hand-embroidery. We guarantee an individual paper pattern, an intermediate basted skeleton trial, and complete master tailor oversight.",
  },
  {
    q: "What is the typical production timeline for a bespoke suit or royal sherwani?",
    a: "Standard bespoke suiting requires approximately 14 to 21 business days to allow for pattern drafting, cutting, hand-basting, and the intermediate trial fitting. Royal zardozi sherwanis with intricate bullion gold wirework typically require 3 to 4 weeks depending on embroidery density. Express commissions can be arranged via private consultation.",
  },
  {
    q: "Do I need to book an appointment before visiting the Shivaji Nagar atelier?",
    a: "While walk-ins are welcomed, we strongly recommend reserving a fitting docket in advance. This guarantees a dedicated Master Cutter and senior stylist for your 38-point anatomical measurement and fabric curation session in our private fitting quarters.",
  },
  {
    q: "What cloth collections and textile mills are curated in your House of Fabric?",
    a: "We curate certified British and Italian mills including Dormeuil, Loro Piana, Scabal, and Zegna, ranging from Super 130s to Super 180s merino wools, alongside pure Irish linens, Italian velvets, and hand-loomed Mulberry raw silks and pure Benarasi brocades for wedding attire.",
  },
  {
    q: "What structural advantages does an Expozy bespoke suit have over ready-made alternatives?",
    a: "Ready-made suits are mass-produced on standardized mannequins using synthetic heat-glued fusing that degrades, bubbles, and stiffens over time. An Expozy suit features a floating natural horsehair canvas that breathes and molds uniquely to your chest curvature over years of wear, paired with surgeon cuffs, hand-rolled lapels, and horn buttons.",
  },
  {
    q: "Are post-delivery adjustments and lifetime fitting alterations supported?",
    a: "Yes. Every bespoke silhouette includes complimentary final micro-adjustments following your trial fitting. Furthermore, we retain your individual paper master pattern in our permanent archive, allowing seamless future commissions or alterations as your posture evolves.",
  },
];

export default function ConciergeFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faqs" className="relative py-32 md:py-48 bg-[#0B0A09] text-ivory border-t border-hairline overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 md:px-10">

        {/* Section Header */}
        <div className="mb-20 pb-8 border-b border-hairline">
          <div className="flex items-center gap-3 mb-4 mono-tag text-[10px] text-ivory-muted/70">
            <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
            <span>ATELIER INTELLIGENCE</span>
            <span>•</span>
            <span>FREQUENT INQUIRIES</span>
          </div>
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-display font-black uppercase tracking-tight text-ivory">
            BESPOKE <span className="font-serif italic font-normal text-gold">Inquiries</span>
          </h2>
          <p className="font-mono text-xs sm:text-sm text-ivory-muted/80 max-w-xl mt-3 leading-relaxed">
            Essential facts regarding our cloth sourcing, anatomical measurements, fitting protocols, and wedding attire timelines.
          </p>
        </div>

        {/* Architectural Accordion */}
        <div className="divide-y divide-hairline">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={idx} className="py-7 transition-colors">
                <button
                  onClick={() => toggle(idx)}
                  className="w-full flex items-start justify-between gap-6 text-left group cursor-pointer"
                >
                  <span className="font-display font-bold text-lg sm:text-xl text-ivory group-hover:text-gold transition-colors leading-snug">
                    {faq.q}
                  </span>
                  <span className="w-8 h-8 rounded-full border border-hairline group-hover:border-gold flex items-center justify-center shrink-0 transition-colors mt-0.5">
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5 text-gold" />
                    ) : (
                      <Plus className="w-3.5 h-3.5 text-ivory-muted group-hover:text-gold transition-colors" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="mt-4 pr-12 animate-in fade-in duration-300">
                    <p className="font-mono text-xs sm:text-sm text-ivory-muted/80 leading-relaxed">
                      {faq.a}
                    </p>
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
