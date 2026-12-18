"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "Why should I choose bespoke tailoring over ready-made garments?",
    a: "Ready-made garments are mass-produced on standardized mannequins using synthetic heat-glued fusing that degrades, bubbles, and stiffens over time. An Expozy bespoke suit is cut from an individual paper pattern and structured with a floating natural horsehair canvas that breathes and molds uniquely to your chest curvature over years of wear.",
  },
  {
    q: "How long does it take to craft a bespoke suit or wedding sherwani?",
    a: "Standard bespoke suiting requires approximately 14 to 21 business days to allow for hand-drafting, cutting, floating canvas basting, and the intermediate trial fitting. Royal wedding sherwanis with dense hand zardozi bullion embroidery typically take 3 to 4 weeks. Express commissions can be accommodated upon consultation.",
  },
  {
    q: "Do I need to book an appointment before visiting the Shivaji Nagar atelier?",
    a: "While walk-ins are welcomed, reserving a fitting appointment in advance ensures a dedicated Master Cutter and senior stylist are reserved for your 38-point anatomical measurement and fabric curation session in our private fitting quarters.",
  },
  {
    q: "What fabrics and mills are available in the House of Fabric?",
    a: "We curate certified British and Italian mills including Dormeuil, Loro Piana, Scabal, and Zegna, ranging from Super 130s to Super 180s merino wools, alongside pure Irish linens, Italian cotton velvets, and hand-loomed Mulberry raw silks and Benarasi brocades for wedding attire.",
  },
  {
    q: "Are fitting alterations included after garment delivery?",
    a: "Yes. Every bespoke silhouette includes complimentary final micro-adjustments following your trial fitting. Furthermore, we retain your individual paper master pattern in our permanent archive, allowing seamless future commissions or alterations as your posture evolves.",
  },
];

export default function MinimalFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="py-24 sm:py-32 px-6 md:px-12 bg-canvas border-t border-border-subtle">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 pb-8 border-b border-border-subtle">
          <span className="mono-tag text-ink-muted text-[11px] block mb-2">
            Inquiries
          </span>
          <h2 className="font-serif italic font-normal text-4xl sm:text-5xl text-ink">
            Frequently Asked Questions
          </h2>
        </div>

        {/* Clean Line-Separated Accordion (No boxes) */}
        <div>
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="border-b border-border-subtle py-6 transition-colors"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full flex items-start justify-between gap-6 text-left group cursor-pointer"
                >
                  <span className="font-sans font-medium text-base sm:text-lg text-ink group-hover:text-brass transition-colors leading-snug">
                    {faq.q}
                  </span>
                  <span className="w-6 h-6 flex items-center justify-center shrink-0 text-ink-muted group-hover:text-ink transition-colors mt-0.5">
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-ink" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="mt-4 pr-12">
                    <p className="font-sans text-sm text-ink-muted leading-relaxed">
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
