"use client";

const craftsmen = [
  {
    num: "/001",
    role: "Master Cutter & Drafter",
    name: "Mohammed Al-Hassan",
    experience: "34 Years of Mastery",
    desc: "Trained in classical Savile Row pattern cutting. Oversees all individual paper patterns and 38-point anatomical measurements.",
  },
  {
    num: "/002",
    role: "Zardozi Bullion Embroiderer",
    name: "Tariq Mansoori",
    experience: "28 Years of Mastery",
    desc: "4th generation craftsman of Mughal metallic embroidery. Shapes bullion gold wires and micro-motifs on heirloom sherwanis.",
  },
  {
    num: "/003",
    role: "Floating Canvas Artisan",
    name: "Rahmatullah Sheikh",
    experience: "22 Years of Mastery",
    desc: "Hand-pads horsehair canvas and chest felts, ensuring jackets remain breathable and structure memory endures for decades.",
  },
  {
    num: "/004",
    role: "Finishing & Buttonhole Specialist",
    name: "Imran Pasha",
    experience: "19 Years of Mastery",
    desc: "Hand-stitches silk Milanese boutonnières and anchors real buffalo horn button sets onto finished silhouettes.",
  },
  {
    num: "/005",
    role: "Private Wardrobe Stylist",
    name: "Ayaan Expozy",
    experience: "Atelier Director",
    desc: "Curates British and Italian fabric selections, collar proportions, and silhouettes for discerning grooms and dignitaries.",
  },
];

export default function CraftsmenSection() {
  return (
    <section id="craftsmen" className="relative py-28 md:py-36 bg-[#080807] border-t border-hairline text-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        {/* Section Header inspired by Atelier North OUR TEAM */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16 pb-8 border-b border-hairline items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-4 mono-tag text-[10px] text-ivory-muted/70">
              <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
              <span>[CRAFTSMEN / 04]</span>
              <span>•</span>
              <span>HANDS OF MASTERY</span>
            </div>

            <h2 className="text-5xl sm:text-7xl md:text-8xl font-display font-black uppercase tracking-tighter leading-none select-none">
              <span className="block text-ivory">OUR</span>
              <span className="block text-outline-ivory hover:text-ivory transition-colors duration-500">
                TEAM
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-ivory-muted/80 leading-relaxed">
              Behind every Expozy lapel is a generational master. No conveyor belts. No automated factory lines. Only human hands devoted to the highest standard of sartorial tailoring.
            </p>
          </div>
        </div>

        {/* Craftsmen Roster List (Atelier North Style) */}
        <div className="divide-y divide-hairline">
          {craftsmen.map((artisan) => (
            <div
              key={artisan.num}
              className="group py-8 md:py-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center hover:bg-white/[0.02] transition-colors duration-300 px-4 -mx-4 rounded-xl"
            >
              {/* Role & Number */}
              <div className="md:col-span-4 flex items-center gap-4">
                <span className="font-mono text-sm text-gold font-bold">{artisan.num}</span>
                <div>
                  <span className="mono-tag text-[10px] text-ivory-muted/60 block">
                    {artisan.role}
                  </span>
                  <h3 className="font-display font-bold text-xl md:text-2xl uppercase tracking-wide text-ivory group-hover:text-gold transition-colors">
                    {artisan.name}
                  </h3>
                </div>
              </div>

              {/* Experience Badge */}
              <div className="md:col-span-3">
                <span className="mono-tag text-[10px] px-3 py-1 rounded-full border border-hairline-gold text-gold bg-gold/5">
                  {artisan.experience}
                </span>
              </div>

              {/* Description */}
              <div className="md:col-span-5">
                <p className="font-mono text-xs text-ivory-muted/70 leading-relaxed">
                  {artisan.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
