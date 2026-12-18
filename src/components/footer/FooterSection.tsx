"use client";

import { ArrowUpRight, ArrowUp } from "lucide-react";

interface FooterSectionProps {
  onOpenBooking: () => void;
}

export default function FooterSection({ onOpenBooking }: FooterSectionProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="relative bg-[#070706] border-t border-hairline text-ivory pt-24 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        {/* Top Contact Layout inspired by Atelier North GET IN TOUCH */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-20 border-b border-hairline items-start">
          
          {/* Left Column: Direct Inquiries & Physical Address */}
          <div className="lg:col-span-6 space-y-10">
            <div>
              <div className="flex items-center gap-3 mb-4 mono-tag text-[10px] text-ivory-muted/70">
                <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
                <span>[CONTACT / 05]</span>
                <span>•</span>
                <span>DIRECT ATELIER LIAISON</span>
              </div>
              <p className="font-mono text-xs sm:text-sm text-ivory-muted/80 max-w-md leading-relaxed">
                Whether you require a bespoke 3-piece wedding suit, an heirloom royal zardozi sherwani, or private wardrobe curation, our doors are open.
              </p>
            </div>

            {/* Direct Contact Links with Atelier North 3D Clone Roll */}
            <div className="space-y-4">
              <div>
                <span className="mono-tag text-[10px] text-ivory-muted/50 block mb-1">
                  WHATSAPP DIRECT CONCIERGE
                </span>
                <a
                  href="https://wa.me/919449906840?text=Hello%20Expozy%20Tailored%20Culture,%20I%20would%20like%20to%20inquire%20about%20a%20private%20bespoke%20appointment."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rolling-link text-xl sm:text-2xl md:text-3xl font-display font-bold uppercase tracking-tight text-ivory hover:text-gold transition-colors inline-flex items-center gap-3"
                >
                  <span className="link-label-default">+91 94499 06840</span>
                  <span className="link-label-clone">+91 94499 06840</span>
                  <ArrowUpRight className="w-5 h-5 text-gold inline" />
                </a>
              </div>

              <div>
                <span className="mono-tag text-[10px] text-ivory-muted/50 block mb-1">
                  ATELIER DOCKET INQUIRIES
                </span>
                <a
                  href="mailto:concierge@expozy.in"
                  className="rolling-link text-xl sm:text-2xl md:text-3xl font-display font-bold uppercase tracking-tight text-ivory hover:text-gold transition-colors inline-flex items-center gap-3"
                >
                  <span className="link-label-default">concierge@expozy.in</span>
                  <span className="link-label-clone">concierge@expozy.in</span>
                  <ArrowUpRight className="w-5 h-5 text-gold inline" />
                </a>
              </div>
            </div>

            {/* Atelier Physical Coordinates */}
            <div className="pt-4 border-t border-hairline/60">
              <span className="mono-tag text-[10px] text-gold block mb-1.5">
                BANGALORE FLAGSHIP ATELIER
              </span>
              <p className="font-serif italic text-lg text-ivory">
                14 Commercial Street, Shivaji Nagar
              </p>
              <p className="font-mono text-xs text-ivory-muted/70 mt-1">
                Bengaluru 560001, Karnataka, India
              </p>
              <p className="font-mono text-[10px] text-ivory-muted/50 mt-1">
                Mon — Sat: 11:00 AM — 9:00 PM IST (Private Fittings by Appointment)
              </p>
            </div>
          </div>

          {/* Right Column: Giant Kinetic Display & Booking Action */}
          <div className="lg:col-span-6 flex flex-col justify-between h-full">
            <div>
              <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-black uppercase tracking-tighter leading-[0.85] text-right select-none">
                <span className="block text-ivory">GET IN</span>
                <span className="block text-outline-ivory hover:text-ivory transition-colors duration-500">
                  TOUCH
                </span>
              </h2>
            </div>

            <div className="pt-12 text-right">
              <button
                onClick={onOpenBooking}
                type="button"
                className="group inline-flex items-center gap-4 px-8 py-4 rounded-full bg-ivory text-ink hover:bg-gold transition-all duration-300 font-mono text-xs uppercase tracking-widest font-semibold shadow-[0_10px_35px_rgba(0,0,0,0.6)] cursor-pointer"
              >
                <span>COMMISSION A SILHOUETTE NOW</span>
                <ArrowUpRight className="w-4 h-4 text-ink transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Metadata & Back to Top Bar */}
        <div className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-6 font-mono text-xs text-ivory-muted/60">
          <div>
            <p>© {new Date().getFullYear()} EXPOZY TAILORED CULTURE. ALL RIGHTS RESERVED.</p>
            <p className="text-[10px] text-ivory-muted/40 mt-0.5">
              EST. 2002 • SHIVAJI NAGAR, BENGALURU • SAVILE ROW X ROYAL INDIAN COUTURE
            </p>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={scrollToTop}
              className="group inline-flex items-center gap-2 hover:text-gold transition-colors cursor-pointer"
            >
              <span className="mono-tag text-xs">BACK TO TOP</span>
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
