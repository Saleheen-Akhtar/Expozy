"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ScrubbingManifesto() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (!textRef.current || !containerRef.current) return;

      const words = textRef.current.querySelectorAll(".scrub-word");
      if (!words.length) return;

      gsap.fromTo(
        words,
        { opacity: 0.15, y: 4 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            end: "bottom 35%",
            scrub: 1.2,
          },
        }
      );
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      if (!textRef.current) return;
      const words = textRef.current.querySelectorAll(".scrub-word");
      gsap.set(words, { opacity: 1, y: 0 });
    });

    return () => mm.revert();
  }, []);

  const manifestoText =
    "A true bespoke suit is not merely sewn; it is sculpted around your anatomy. In an era dominated by rapid synthetic mass production, Expozy preserves the sacred art of human measurement, floating horsehair canvassing, and hand-embroidered Mughal zardozi. Every stitch executed in our Shivaji Nagar atelier honors the heritage of Bangalore's most commanding gentlemen.";

  const words = manifestoText.split(" ");

  return (
    <section
      ref={containerRef}
      className="relative py-32 md:py-48 bg-[#090807] text-ivory border-t border-hairline overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-6 md:px-10 text-center">
        {/* Subtle Chapter Marker */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1 rounded-full border border-hairline-gold bg-ink-card/60 backdrop-blur-md mb-12">
          <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
          <span className="mono-tag text-[10px] text-gold tracking-widest">
            THE SARTORIAL MANIFESTO
          </span>
        </div>

        {/* Scrubbing Editorial Typography */}
        <p
          ref={textRef}
          className="font-serif italic text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-ivory leading-[1.35] tracking-tight selection:bg-gold selection:text-ink"
        >
          {words.map((word, i) => (
            <span
              key={i}
              className="scrub-word inline-block mr-[0.28em] will-change-[opacity,transform] transition-colors"
            >
              {word}
            </span>
          ))}
        </p>

        {/* Micro-Attribution */}
        <div className="mt-14 pt-8 border-t border-hairline flex items-center justify-center gap-4 mono-tag text-xs text-ivory-muted/60">
          <span>EXPOZY ATELIER PHILOSOPHY</span>
          <span>•</span>
          <span className="text-gold">SHIVAJI NAGAR // BENGALURU</span>
        </div>
      </div>
    </section>
  );
}
