"use client";

import { useState } from "react";

interface EnigmaFooterProps {
  onOpenBooking: () => void;
}

export default function EnigmaFooter({ onOpenBooking }: EnigmaFooterProps) {
  const [whatsapp, setWhatsapp] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (whatsapp.trim()) {
      const msg = encodeURIComponent(
        `*EXPOZY BESPOKE ATELIER DOCKET*\n----------------------------------------\n*Patron Contact:* ${whatsapp}\n*Inquiry:* Private Fitting Appointment\n*Flagship:* 109 Narayan Pillai St, Shivaji Nagar, Bengaluru\n----------------------------------------\n_Transmitted via expozy.in official portal_`
      );
      window.open(`https://wa.me/919449906840?text=${msg}`, "_blank");
      setSubscribed(true);
    }
  };

  return (
    <footer className="relative w-full py-24 sm:py-32 px-6 sm:px-12 bg-black text-[#FAF9F6] border-t border-white/10 select-none overflow-hidden">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center text-center">
        {/* Newsletter / Direct Patron Circle */}
        <div className="w-full max-w-[560px] mb-20">
          <span className="font-mono text-[10px] sm:text-xs tracking-[0.25em] text-[#E8D0A0] uppercase block mb-4">
            EXCLUSIVE COMMISSIONS // CONCIERGE ACCESS
          </span>
          <h3 className="font-serif italic font-extralight text-3xl sm:text-4xl text-[#FAF9F6] uppercase mb-4">
            PRIVATE FITTING APPOINTMENTS
          </h3>
          <p className="font-sans text-xs sm:text-sm text-white/60 mb-8 leading-relaxed">
            Transmit your contact coordinates directly to master cutter Feroz Khan for immediate concierge appointment scheduling in Shivaji Nagar.
          </p>

          <form onSubmit={handleSubscribe} className="flex flex-col items-center gap-6">
            <input
              type="tel"
              id="whatsapp-fitting-input"
              name="whatsapp"
              aria-label="WhatsApp Number for fitting inquiry"
              required
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="Enter your WhatsApp number (+91...)"
              className="w-full text-center bg-transparent border-b border-white/30 py-3 text-sm sm:text-base font-serif italic text-white placeholder-white/40 focus:outline-none focus:border-[#E8D0A0] transition-colors"
            />

            <button
              type="submit"
              className="w-[260px] h-[40px] rounded-[50%] border border-white/80 text-white hover:bg-white hover:text-black font-serif italic text-xs uppercase tracking-[0.2em] transition-all duration-300 shadow-md"
            >
              {subscribed ? "TRANSMITTED TO CONCIERGE ✓" : "TRANSMIT FITTING DOCKET"}
            </button>
          </form>
        </div>

        {/* Monumental Watermark Text */}
        <div className="w-full py-12 border-t border-white/10 flex items-center justify-center">
          <span className="font-serif italic font-light text-2xl sm:text-4xl md:text-5xl lg:text-6xl uppercase tracking-[0.1em] text-[#FAF9F6]/90">
            ©EXPOZY 2002–2026 TAILORED CULTURE
          </span>
        </div>

        {/* Bottom Coordinates & Links */}
        <div className="w-full pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-[11px] font-mono text-white/50 border-t border-white/5">
          <div className="flex items-center gap-4">
            <span>SAVILE ROW STANDARD</span>
            <span>•</span>
            <span>SHIVAJI NAGAR, BENGALURU</span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://wa.me/919449906840"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              WhatsApp Concierge
            </a>
            <a
              href="tel:+918025590000"
              className="hover:text-white transition-colors"
            >
              +91 80 2559 0000
            </a>
            <button
              type="button"
              onClick={onOpenBooking}
              className="hover:text-white transition-colors text-[#E8D0A0]"
            >
              Reserve Fitting Docket ↗
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
