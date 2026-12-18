"use client";

interface MaisonCard {
  number: string;
  name: string;
  discipline: string;
  specialties: string[];
  address: string;
  phone: string;
  hours: string;
  image: string;
  garment: string;
  mapsUrl: string;
}

const maisons: MaisonCard[] = [
  {
    number: "01",
    name: "Expozy Tailored Culture",
    discipline: "FLAGSHIP SUITING & BLACK TIE ATELIER",
    specialties: [
      "Floating Full-Canvas Two-Piece & Three-Piece Suits",
      "Handcrafted Wedding Tuxedos & Shawl Collars",
      "Executive Business Tailoring & Bespoke Shirts",
    ],
    address: "109 Narayan Pillai Street, Shivaji Nagar, Bengaluru 560001",
    phone: "+91 80 2559 0000",
    hours: "Mon - Sat: 11:00 AM - 9:00 PM IST",
    image: "https://expozy.in/wp-content/uploads/2026/09/2-1-1024x1024.webp",
    garment: "Three-Piece Suit",
    mapsUrl: "https://maps.google.com/?q=109+Narayan+Pillai+Street+Shivaji+Nagar+Bengaluru",
  },
  {
    number: "02",
    name: "Expozy House of Fabric",
    discipline: "EUROPEAN & HERITAGE MILL ARCHIVE",
    specialties: [
      "Over 4,000 Cataloged Bolts of Scabal, Dormeuil & Loro Piana",
      "Pure Mulberry Silks, Irish Linens & Cashmere Blends",
      "Personalized Lining & Horn Button Selection",
    ],
    address: "Commercial Street Cross, Shivaji Nagar, Bengaluru 560001",
    phone: "+91 80 2559 1111",
    hours: "Mon - Sat: 11:00 AM - 9:00 PM IST",
    image: "https://expozy.in/wp-content/uploads/2026/05/DSC01085-1-1-1024x683.webp",
    garment: "Custom Blazer",
    mapsUrl: "https://maps.google.com/?q=Commercial+Street+Shivaji+Nagar+Bengaluru",
  },
  {
    number: "03",
    name: "Expozy Designer Boutique",
    discipline: "ROYAL BRIDAL COUTURE & ZARDOZI ATELIER",
    specialties: [
      "Imperial Hand-Embroidered Bridal Sherwanis",
      "Antique Bullion Gold Zari & Velvet Kurtas",
      "Rajputana Crest Buttons & Ceremonial Safas",
    ],
    address: "O.T.C. Road, Shivaji Nagar, Bengaluru 560001",
    phone: "+91 80 2559 2222",
    hours: "Mon - Sat: 11:30 AM - 9:30 PM IST",
    image: "https://expozy.in/wp-content/uploads/2026/06/WhatsApp-Image-2026-05-17-at-9.56.47-PM-768x1024.jpg",
    garment: "Royal Sherwani",
    mapsUrl: "https://maps.google.com/?q=O.T.C.+Road+Shivaji+Nagar+Bengaluru",
  },
  {
    number: "04",
    name: "Expozy Creations",
    discipline: "ARTISANAL SEPARATES & CELEBRATION WEAR",
    specialties: [
      "Nehru Jackets & Asymmetric Waistcoats",
      "Tailored Pleated Trousers & Cuban Collar Shirts",
      "Express Same-Day Stitching for Urgent Gatherings",
    ],
    address: "Main Guard Cross Road, Shivaji Nagar, Bengaluru 560001",
    phone: "+91 80 2559 3333",
    hours: "Mon - Sat: 11:00 AM - 9:00 PM IST",
    image: "https://expozy.in/wp-content/uploads/2026/09/8-1-1024x1024.webp",
    garment: "Custom Blazer",
    mapsUrl: "https://maps.google.com/?q=Main+Guard+Cross+Road+Shivaji+Nagar+Bengaluru",
  },
];

interface AtelierMaisonsProps {
  onOpenBookingWithGarment: (garment: string) => void;
}

export default function AtelierMaisons({
  onOpenBookingWithGarment,
}: AtelierMaisonsProps) {
  return (
    <section
      id="maisons"
      className="relative w-full py-28 sm:py-40 px-4 sm:px-8 text-white"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 sm:mb-20 pb-6 border-b border-white/10">
          <div>
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.25em] text-[#E8D0A0] uppercase block mb-2">
              THE SHIVAJI NAGAR COMPASS // 04 HOUSES
            </span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-sans font-bold tracking-tight text-white">
              The Four Maisons.
            </h2>
          </div>

          <div className="text-left md:text-right max-w-[380px]">
            <p className="text-xs sm:text-sm text-white/60 font-sans leading-relaxed">
              Located within 500 meters of each other in the historic textile heart of Bangalore,
              each house is curated around a distinct bespoke craft.
            </p>
          </div>
        </div>

        {/* 4-Maison Double-Bezel Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
          {maisons.map((m) => (
            <div
              key={m.number}
              className="p-2 sm:p-2.5 rounded-[2rem] bg-white/[0.02] backdrop-blur-2xl border border-white/[0.08] hover:border-white/20 transition-all duration-500 shadow-2xl group"
            >
              <div className="rounded-[calc(2rem-0.625rem)] bg-black/40 border border-white/[0.06] p-6 sm:p-8 flex flex-col justify-between h-full">
                <div>
                  {/* Top Bar */}
                  <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
                    <span className="font-mono text-xs font-bold text-[#E8D0A0] uppercase tracking-wider bg-white/[0.05] px-3 py-1 rounded-full border border-white/10">
                      MAISON [{m.number}]
                    </span>
                    <span className="font-mono text-[11px] text-white/40 uppercase tracking-widest">
                      {m.hours.split(":")[0]}
                    </span>
                  </div>

                  {/* Image with Zoom */}
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-neutral-900 mb-6 border border-white/10">
                    <img
                      src={m.image}
                      alt={m.name}
                      className="w-full h-full object-cover filter brightness-[1.02] contrast-[1.03] transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                  </div>

                  {/* Title & Discipline */}
                  <h3 className="font-sans font-bold text-2xl sm:text-3xl text-white tracking-tight mb-1">
                    {m.name}
                  </h3>
                  <p className="font-mono text-xs text-[#E8D0A0] uppercase tracking-widest mb-6">
                    {m.discipline}
                  </p>

                  {/* Specialties List */}
                  <ul className="space-y-2.5 mb-6">
                    {m.specialties.map((spec, sIdx) => (
                      <li
                        key={sIdx}
                        className="flex items-start gap-2 text-xs sm:text-sm text-white/75 font-sans"
                      >
                        <span className="font-mono text-[10px] text-[#E8D0A0] mt-0.5">
                          0{sIdx + 1}.
                        </span>
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer Address & Action Buttons */}
                <div className="pt-6 border-t border-white/10">
                  <div className="mb-4">
                    <span className="block font-mono text-[10px] uppercase text-white/40 tracking-wider">
                      MAISON ADDRESS:
                    </span>
                    <p className="font-sans text-xs text-white/80 font-medium mt-0.5">
                      {m.address}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <a
                      href={m.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-white/60 hover:text-[#E8D0A0] uppercase tracking-wider underline underline-offset-4 transition-colors"
                    >
                      Locate on Maps ↗
                    </a>

                    <button
                      type="button"
                      onClick={() => onOpenBookingWithGarment(m.garment)}
                      className="inline-flex items-center gap-2 bg-white text-black px-4 py-2 rounded-full text-xs font-sans font-semibold hover:bg-[#E8D0A0] transition-colors"
                    >
                      <span>Book Fitting Here</span>
                      <span>→</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}