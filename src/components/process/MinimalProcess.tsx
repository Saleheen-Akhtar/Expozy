"use client";

const steps = [
  {
    step: "01",
    name: "Consultation",
    time: "Day 1",
    desc: "A personal conversation at our Shivaji Nagar atelier to define your occasion, aesthetic preferences, and garment architecture.",
  },
  {
    step: "02",
    name: "Cloth Selection",
    time: "Day 1",
    desc: "Curating your cloth from British Super 150s-180s wools, Italian cashmeres, or hand-loomed Mulberry raw silks from our House of Fabric vault.",
  },
  {
    step: "03",
    name: "Design & Customization",
    time: "Day 2",
    desc: "Sculpting peak or notch lapels, button stances, silk cupro linings, pocket styles, and hand-embroidered personal monograms.",
  },
  {
    step: "04",
    name: "38-Point Measurement",
    time: "Day 3",
    desc: "Our Master Cutter captures 38 body measurements, analyzing posture, shoulder slope, and natural stance to draft an individual paper pattern.",
  },
  {
    step: "05",
    name: "The Basted Trial Fitting",
    time: "Day 10",
    desc: "You try on the unlined floating horsehair canvas skeleton. Sleeve pitch, waist suppression, and collar hug are pinned in real time.",
  },
  {
    step: "06",
    name: "Artisanal Craftsmanship",
    time: "Day 14",
    desc: "Over 60 hours of bench hand-work: hand-padding canvas, sewing silk Milanese buttonholes, and hand-embroidering Mughal zardozi motifs.",
  },
  {
    step: "07",
    name: "Final Delivery & Archive",
    time: "Day 21",
    desc: "Final fitting inspection and registration of your bespoke paper master pattern in our permanent archive for seamless future commissions.",
  },
];

export default function MinimalProcess() {
  return (
    <section id="process" className="py-24 sm:py-32 px-6 md:px-12 bg-canvas border-t border-border-subtle">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-8 border-b border-border-subtle">
          <div>
            <span className="mono-tag text-ink-muted text-[11px] block mb-2">
              Bespoke Protocol
            </span>
            <h2 className="font-serif italic font-normal text-4xl sm:text-5xl text-ink">
              The Tailoring Journey
            </h2>
          </div>
          <p className="font-sans text-sm text-ink-muted max-w-md leading-relaxed">
            From initial consultation to final delivery, every Expozy silhouette is engineered across seven disciplined stages over 21 days.
          </p>
        </div>

        {/* Clean Process Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-6">
          {steps.map((item) => (
            <div
              key={item.step}
              className="border-t border-border-strong pt-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between mb-3">
                  <span className="font-mono text-sm text-brass font-bold">
                    {item.step}
                  </span>
                  <span className="mono-tag text-[10px] text-ink-muted">
                    {item.time}
                  </span>
                </div>

                <h3 className="font-serif text-lg font-normal italic text-ink mb-2">
                  {item.name}
                </h3>

                <p className="font-sans text-xs text-ink-muted leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
