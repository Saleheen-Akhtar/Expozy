"use client";

import { ArrowUpRight } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { FittingLink } from "./Booking";
import { textiles } from "./content";
import "./swatch-book.css";

const ClothScene = dynamic(() => import("./ClothScene"), { ssr: false });

export default function ClothStudy() {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [renderEnabled, setRenderEnabled] = useState(false);
  const textile = textiles[active];

  useEffect(() => {
    const element = section.current;
    if (!element) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let near = false;
    const update = () => setRenderEnabled(near && !motion.matches);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near = true;
      update();
      observer.disconnect();
    }, { rootMargin: "360px" });

    observer.observe(element);
    motion.addEventListener("change", update);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", update);
    };
  }, []);

  return (
    <section ref={section} id="craft" className="ex-section ex-sample-table" data-cloth-scroll aria-labelledby="craft-title">
      <div className="ex-container">
        <div className="ex-sample-binding" data-reveal="paper">
          <div className="ex-sample-book">
            <div className="ex-sample-leaf">
              <h2 id="craft-title" className="ex-display">The swatch book</h2>
              <p>Choose a cloth to study its drape and finish.</p>
              <div className="ex-sample-picks" role="group" aria-label="Compare fabrics">
                {textiles.map((item, index) => (
                  <button key={item.id} aria-pressed={index === active} aria-controls="cloth-description"
                    type="button" onClick={() => setActive(index)}>
                    <span className="ex-fabric-chip" aria-hidden="true" style={{ backgroundColor: item.color }} />
                    <span>{item.name}</span>
                  </button>
                ))}
              </div>
              <div className="ex-specimen-note" id="cloth-description" aria-live="polite">
                <p key={textile.id} className="ex-content-swap">{textile.description}</p>
              </div>
              <FittingLink className="ex-text-link" selection={{ fabric: textile.id }}>Discuss {textile.name.toLowerCase()} at a fitting <ArrowUpRight size={17} /></FittingLink>
            </div>
            <figure className="ex-specimen">
              <div className="ex-cloth-stage">
                <div className="ex-cloth-fallback" style={{ backgroundColor: textile.color }} aria-hidden="true" />
                {renderEnabled && <ClothScene tint={textile.color} roughness={textile.roughness} />}
              </div>
              <figcaption><span>{textile.name}</span><i>Drape study</i></figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
