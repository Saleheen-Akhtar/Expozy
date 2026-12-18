"use client";

const textileCredentials = [
  "SUPER 150s & 180s MERINO WOOL",
  "MUGHAL ZARDOZI GOLD BULLION",
  "DORMEUIL & LORO PIANA IMPORTS",
  "PURE MULBERRY RAW SILK",
  "FULL FLOATING HORSEHAIR CANVAS",
  "38 ANATOMICAL FIT METRICS",
  "ITALIAN COTTON VELVET",
  "HAND-SEWN MILANESE BOUTONNIÈRES",
  "SHIVAJI NAGAR ATELIER EST. 2002",
];

export default function TextileMarquee() {
  return (
    <div className="w-full border-y border-hairline bg-ink-card/60 backdrop-blur-md py-4 overflow-hidden select-none">
      <div className="animate-marquee items-center gap-12 font-mono text-xs uppercase tracking-widest text-ivory-muted/70">
        {textileCredentials.concat(textileCredentials).map((item, idx) => (
          <div key={idx} className="flex items-center gap-6 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
            <span className="hover:text-gold transition-colors cursor-default whitespace-nowrap">
              {item}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
