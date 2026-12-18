"use client";

import { ArrowUpRight, ArrowUp, Phone } from "lucide-react";

interface MinimalFooterProps {
  onOpenBooking: () => void;
}

export default function MinimalFooter({ onOpenBooking }: MinimalFooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="atelier" className="bg-canvas-subtle border-t border-border-subtle pt-24 pb-12 px-6 md:px-12 text-ink">
      <div className="max-w-7xl mx-auto">
        {/* Minimal Action Docket Banner */}
        <div className="rounded-xl border border-border-strong bg-canvas p-8 sm:p-12 mb-20 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-sm">
          <div className="max-w-xl">
            <span className="mono-tag text-xs text-brass block mb-2">
              Private Commission
            </span>
            <h2 className="font-serif italic font-normal text-3xl sm:text-4xl text-ink leading-tight">
              Begin your bespoke journey.
            </h2>
            <p className="font-sans text-sm text-ink-muted mt-2 leading-relaxed">
              Step into our Shivaji Nagar fitting quarters for an anatomical measurement consultation and personalized fabric curation.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={onOpenBooking}
              type="button"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-ink hover:bg-ink-soft text-canvas font-mono text-xs uppercase tracking-widest font-semibold transition-all duration-200 active:scale-[0.98] cursor-pointer shadow-sm"
            >
              <span>Book Appointment</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <a
              href="https://wa.me/919449906840?text=Hello%20Expozy%20Tailored%20Culture,%20I%20would%20like%20to%20inquire%20about%20a%20private%20bespoke%20appointment."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md border border-border-strong hover:border-ink text-ink font-mono text-xs uppercase tracking-widest transition-all duration-200"
            >
              <span>WhatsApp Concierge</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted" />
            </a>
          </div>
        </div>

        {/* 4 Atelier Directory Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-16 border-b border-border-subtle">
          <div>
            <span className="mono-tag text-[10px] text-brass block mb-1">
              Flagship Suiting
            </span>
            <h4 className="font-serif italic text-lg text-ink font-normal mb-2">
              Expozy Tailored Culture
            </h4>
            <p className="font-sans text-xs text-ink-muted leading-relaxed mb-3">
              109, Narayan Pillai Street, Bharati Nagar, Shivaji Nagar, Bengaluru 560001
            </p>
            <a
              href="tel:+919449906840"
              className="mono-tag text-xs text-ink hover:text-brass transition-colors inline-flex items-center gap-1.5"
            >
              <Phone className="w-3 h-3 text-brass" />
              <span>+91 94499 06840</span>
            </a>
          </div>

          <div>
            <span className="mono-tag text-[10px] text-brass block mb-1">
              Curated Textiles
            </span>
            <h4 className="font-serif italic text-lg text-ink font-normal mb-2">
              Expozy House of Fabric
            </h4>
            <p className="font-sans text-xs text-ink-muted leading-relaxed mb-3">
              Bharati Nagar, Shivaji Nagar, Bengaluru 560001
            </p>
            <a
              href="tel:+919845136840"
              className="mono-tag text-xs text-ink hover:text-brass transition-colors inline-flex items-center gap-1.5"
            >
              <Phone className="w-3 h-3 text-brass" />
              <span>+91 98451 36840</span>
            </a>
          </div>

          <div>
            <span className="mono-tag text-[10px] text-brass block mb-1">
              Women's Couture
            </span>
            <h4 className="font-serif italic text-lg text-ink font-normal mb-2">
              Expozy Designer Boutique
            </h4>
            <p className="font-sans text-xs text-ink-muted leading-relaxed mb-3">
              Shop 9, Balaji Complex, 214 Narayan Pillai St, Shivaji Nagar, Bengaluru 560001
            </p>
            <a
              href="tel:+919066407294"
              className="mono-tag text-xs text-ink hover:text-brass transition-colors inline-flex items-center gap-1.5"
            >
              <Phone className="w-3 h-3 text-brass" />
              <span>+91 90664 07294</span>
            </a>
          </div>

          <div>
            <span className="mono-tag text-[10px] text-brass block mb-1">
              Master Workshop
            </span>
            <h4 className="font-serif italic text-lg text-ink font-normal mb-2">
              Expozy Creations
            </h4>
            <p className="font-sans text-xs text-ink-muted leading-relaxed mb-3">
              Mackan Road, Bharati Nagar, Shivaji Nagar, Bengaluru 560001
            </p>
            <a
              href="tel:+917619614840"
              className="mono-tag text-xs text-ink hover:text-brass transition-colors inline-flex items-center gap-1.5"
            >
              <Phone className="w-3 h-3 text-brass" />
              <span>+91 76196 14840</span>
            </a>
          </div>
        </div>

        {/* Bottom Credits & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-ink-muted">
          <div>
            <p>© {new Date().getFullYear()} Expozy Bespoke Tailoring House. All rights reserved.</p>
            <p className="text-[10px] text-ink-faint mt-0.5">
              Est. 2002 • Shivaji Nagar, Bengaluru • Savile Row Standards & Royal Indian Couture
            </p>
          </div>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 hover:text-ink transition-colors cursor-pointer"
          >
            <span className="mono-tag">Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
