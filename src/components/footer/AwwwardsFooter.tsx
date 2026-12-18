"use client";

import { ArrowUpRight, ArrowUp, Phone, Mail, MapPin } from "lucide-react";

interface AwwwardsFooterProps {
  onOpenBooking: () => void;
}

export default function AwwwardsFooter({ onOpenBooking }: AwwwardsFooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="relative bg-[#060505] text-ivory border-t border-hairline pt-28 pb-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        {/* Massive High-Contrast Action Banner (AIDA: Action) */}
        <div className="p-8 sm:p-14 rounded-3xl border border-hairline-gold bg-gradient-to-br from-[#161514] via-[#100F0E] to-[#080807] mb-24 shadow-2xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
          <div className="max-w-2xl">
            <span className="mono-tag text-xs text-gold font-bold block mb-3">
              [COMMISSION STATUS: ACTIVE FOR CURRENT SEASON]
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-black uppercase tracking-tight text-ivory leading-tight">
              Begin Your Bespoke <span className="font-serif italic font-normal text-gold">Commission</span>
            </h2>
            <p className="font-mono text-xs sm:text-sm text-ivory-muted/80 mt-3 leading-relaxed">
              Step into our Shivaji Nagar fitting quarters for a private measurement consultation, cloth selection, and master tailoring docket.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0 w-full sm:w-auto">
            <button
              onClick={onOpenBooking}
              type="button"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-ivory text-ink hover:bg-gold hover:text-ink font-mono text-xs uppercase tracking-widest font-bold transition-all duration-300 shadow-xl cursor-pointer"
            >
              <span>RESERVE PRIVATE FITTING</span>
              <ArrowUpRight className="w-4 h-4 text-ink" />
            </button>

            <a
              href="https://wa.me/919449906840?text=Hello%20Expozy%20Tailored%20Culture,%20I%20would%20like%20to%20inquire%20about%20a%20bespoke%20appointment."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full border border-hairline hover:border-gold hover:text-gold font-mono text-xs uppercase tracking-widest text-ivory transition-all duration-300"
            >
              <span>WHATSAPP CONCIERGE</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Four Branches Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-16 border-b border-hairline">
          {/* Branch 1 */}
          <div className="p-6 rounded-2xl border border-hairline bg-white/[0.02]">
            <span className="mono-tag text-[10px] text-gold block mb-2">FLAGSHIP TAILORING</span>
            <h4 className="font-display font-bold text-base uppercase text-ivory mb-2">
              Expozy Tailored Culture
            </h4>
            <p className="font-mono text-xs text-ivory-muted/70 leading-relaxed mb-4">
              109, Narayan Pillai Street, Bharati Nagar, Shivaji Nagar, Bengaluru 560001
            </p>
            <a
              href="tel:+919449906840"
              className="mono-tag text-xs text-ivory hover:text-gold transition-colors inline-flex items-center gap-2"
            >
              <Phone className="w-3 h-3 text-gold" />
              <span>+91 94499 06840</span>
            </a>
          </div>

          {/* Branch 2 */}
          <div className="p-6 rounded-2xl border border-hairline bg-white/[0.02]">
            <span className="mono-tag text-[10px] text-gold block mb-2">CURATED TEXTILES</span>
            <h4 className="font-display font-bold text-base uppercase text-ivory mb-2">
              Expozy House of Fabric
            </h4>
            <p className="font-mono text-xs text-ivory-muted/70 leading-relaxed mb-4">
              Bharati Nagar, Shivaji Nagar, Bengaluru 560001
            </p>
            <a
              href="tel:+919845136840"
              className="mono-tag text-xs text-ivory hover:text-gold transition-colors inline-flex items-center gap-2"
            >
              <Phone className="w-3 h-3 text-gold" />
              <span>+91 98451 36840</span>
            </a>
          </div>

          {/* Branch 3 */}
          <div className="p-6 rounded-2xl border border-hairline bg-white/[0.02]">
            <span className="mono-tag text-[10px] text-gold block mb-2">WOMEN'S COUTURE</span>
            <h4 className="font-display font-bold text-base uppercase text-ivory mb-2">
              Expozy Designer Boutique
            </h4>
            <p className="font-mono text-xs text-ivory-muted/70 leading-relaxed mb-4">
              Shop 9, Balaji Complex, 214 Narayan Pillai St, Shivaji Nagar, Bengaluru 560001
            </p>
            <a
              href="tel:+919066407294"
              className="mono-tag text-xs text-ivory hover:text-gold transition-colors inline-flex items-center gap-2"
            >
              <Phone className="w-3 h-3 text-gold" />
              <span>+91 90664 07294</span>
            </a>
          </div>

          {/* Branch 4 */}
          <div className="p-6 rounded-2xl border border-hairline bg-white/[0.02]">
            <span className="mono-tag text-[10px] text-gold block mb-2">HERITAGE STITCHING</span>
            <h4 className="font-display font-bold text-base uppercase text-ivory mb-2">
              Expozy Creations
            </h4>
            <p className="font-mono text-xs text-ivory-muted/70 leading-relaxed mb-4">
              Mackan Road, Bharati Nagar, Shivaji Nagar, Bengaluru 560001
            </p>
            <a
              href="tel:+917619614840"
              className="mono-tag text-xs text-ivory hover:text-gold transition-colors inline-flex items-center gap-2"
            >
              <Phone className="w-3 h-3 text-gold" />
              <span>+91 76196 14840</span>
            </a>
          </div>
        </div>

        {/* Bottom Credits & Back to Top */}
        <div className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-6 font-mono text-xs text-ivory-muted/60">
          <div>
            <p>© {new Date().getFullYear()} EXPOZY BESPOKE TAILORING HOUSE. ALL RIGHTS RESERVED.</p>
            <p className="text-[10px] text-ivory-muted/40 mt-1">
              FOUNDED 2002 IN SHIVAJI NAGAR, BENGALURU • SAVILE ROW CANVAS & ROYAL INDIAN COUTURE
            </p>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={scrollToTop}
              className="group inline-flex items-center gap-2.5 text-xs text-ivory hover:text-gold transition-colors cursor-pointer"
            >
              <span className="mono-tag">BACK TO TOP</span>
              <span className="w-7 h-7 rounded-full border border-hairline group-hover:border-gold flex items-center justify-center transition-colors">
                <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
