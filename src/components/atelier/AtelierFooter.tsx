"use client";

interface AtelierFooterProps {
  onOpenBooking: () => void;
  onSelectSilhouette: (name: string) => void;
}

export default function AtelierFooter({
  onOpenBooking,
  onSelectSilhouette,
}: AtelierFooterProps) {
  return (
    <footer className="w-full bg-transparent text-[#FAF9F6] pt-24 sm:pt-36 pb-12 px-4 sm:px-8 border-t border-white/10 relative z-10">
      <div className="max-w-[1440px] mx-auto">
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 sm:gap-16 pb-16 sm:pb-24 border-b border-white/10">
          {/* Brand Manifesto (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-7 h-7 rounded-full bg-[#E8D0A0] text-black flex items-center justify-center font-serif text-xs font-bold">
                  E
                </div>
                <span className="font-mono text-xs tracking-widest uppercase text-white/50">
                  ESTABLISHED 2002 // BENGALURU
                </span>
              </div>

              <h3 className="font-serif italic text-3xl sm:text-4xl text-white font-normal leading-tight mb-4">
                “Crafting distinction through fabrics — where heritage meets haute couture.”
              </h3>

              <p className="font-sans text-xs sm:text-sm text-white/60 leading-relaxed max-w-[420px] mb-8">
                Operating across four dedicated houses on O.T.C. Road and Commercial Street.
                Every commission is hand-tailored with 100% floating horsehair canvas.
              </p>
            </div>

            <div>
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center gap-3 bg-[#E8D0A0] text-black pl-5 pr-2 py-2 rounded-full font-sans font-semibold text-xs hover:bg-[#d9be88] transition-colors shadow-lg"
              >
                <span>Reserve Private Fitting Docket</span>
                <span className="w-7 h-7 rounded-full bg-black/10 flex items-center justify-center text-xs">
                  ↗
                </span>
              </button>
            </div>
          </div>

          {/* Services Column (2 Cols) */}
          <div className="lg:col-span-2 flex flex-col gap-2 text-xs font-sans">
            <span className="font-mono text-[10px] uppercase text-[#E8D0A0] tracking-widest mb-3">
              COMMISSIONS
            </span>
            {[
              "Three-Piece Suit",
              "Two-Piece Suit",
              "Tuxedo",
              "Royal Sherwani",
              "Bandhgala",
              "Custom Blazer",
              "Bespoke Trousers",
              "Handmade Shirts",
            ].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => onSelectSilhouette(item)}
                className="text-left text-white/70 hover:text-white transition-colors"
              >
                {item}
              </button>
            ))}
          </div>

          {/* The 4 Maisons (3 Cols) */}
          <div className="lg:col-span-3 flex flex-col gap-3 text-xs font-sans">
            <span className="font-mono text-[10px] uppercase text-[#E8D0A0] tracking-widest mb-3">
              THE 4 HOUSES
            </span>
            <div>
              <span className="font-semibold text-white block">
                Maison 01: Tailored Culture
              </span>
              <p className="text-white/60 text-[11px] mt-0.5">
                109 Narayan Pillai St, Shivaji Nagar
              </p>
            </div>
            <div>
              <span className="font-semibold text-white block">
                Maison 02: House of Fabric
              </span>
              <p className="text-white/60 text-[11px] mt-0.5">
                Commercial Street Cross, Shivaji Nagar
              </p>
            </div>
            <div>
              <span className="font-semibold text-white block">
                Maison 03: Designer Boutique
              </span>
              <p className="text-white/60 text-[11px] mt-0.5">
                O.T.C. Road, Shivaji Nagar
              </p>
            </div>
            <div>
              <span className="font-semibold text-white block">
                Maison 04: Creations
              </span>
              <p className="text-white/60 text-[11px] mt-0.5">
                Main Guard Cross Rd, Shivaji Nagar
              </p>
            </div>
          </div>

          {/* Concierge Hotline (2 Cols) */}
          <div className="lg:col-span-2 flex flex-col gap-2 text-xs font-sans">
            <span className="font-mono text-[10px] uppercase text-[#E8D0A0] tracking-widest mb-3">
              DIRECT CONCIERGE
            </span>
            <div className="mb-2">
              <span className="text-[10px] font-mono text-white/40 uppercase block">
                WHATSAPP HOTLINE
              </span>
              <a
                href="https://wa.me/919449906840"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-white hover:text-emerald-400 transition-colors"
              >
                +91 94499 06840 ↗
              </a>
            </div>
            <div className="mb-2">
              <span className="text-[10px] font-mono text-white/40 uppercase block">
                ATELIER TELEPHONE
              </span>
              <a
                href="tel:+918025590000"
                className="text-white/80 hover:text-white transition-colors"
              >
                +91 80 2559 0000
              </a>
            </div>
            <div>
              <span className="text-[10px] font-mono text-white/40 uppercase block">
                ATELIER HOURS
              </span>
              <p className="text-white/70 text-[11px]">
                Mon - Sat: 11:00 - 21:00 IST
              </p>
            </div>
          </div>
        </div>

        {/* Monumental Wordmark Row */}
        <div className="pt-12 pb-8 border-b border-white/10 flex items-center justify-center overflow-hidden">
          <span className="font-sans font-black text-6xl sm:text-9xl md:text-[140px] lg:text-[180px] tracking-tight text-white/[0.05] select-none uppercase pointer-events-none">
            EXPOZY
          </span>
        </div>

        {/* Bottom Micro Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-white/40 uppercase tracking-widest">
          <div>
            © 2002–2026 EXPOZY TAILORED CULTURE. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-4">
            <span>SAVILE ROW STANDARD</span>
            <span>•</span>
            <span>SHIVAJI NAGAR, BENGALURU</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
