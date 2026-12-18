"use client";

const reviews = [
  {
    quote:
      "When you walk into Expozy's atelier in Shivaji Nagar, you immediately realize this isn't retail shopping; it's an anatomical fitting. My wedding sherwani had over 90 hours of hand zardozi bullion embroidery. The fit across the shoulders and chest was absolute perfection.",
    client: "Dr. Farhan Ahmed",
    title: "Wedding Groom",
    occasion: "Palace Grounds Ceremony",
  },
  {
    quote:
      "I have had suits tailored in London and Milan. What Expozy crafts with full floating horsehair canvas at their Tailored Culture flagship stands toe-to-toe with Savile Row standards. The natural drape and breathability in Bangalore's climate are unmatched.",
    client: "Vikramaditya Rao",
    title: "Managing Director",
    occasion: "Bespoke Flannel Double-Breasted Suit",
  },
  {
    quote:
      "The basted trial fitting gave me complete confidence. Being able to try on the floating skeleton before final stitches ensured the high mandarin collar hugged my neck comfortably. The hand-engraved brass buttons are heirloom grade.",
    client: "Rohan Kulkarni",
    title: "Tech Founder & Groom",
    occasion: "Heritage Emerald Bandhgala",
  },
];

export default function MinimalTestimonials() {
  return (
    <section className="py-24 sm:py-32 px-6 md:px-12 bg-canvas-subtle border-t border-border-subtle">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 pb-8 border-b border-border-subtle">
          <span className="mono-tag text-ink-muted text-[11px] block mb-2">
            Patron Registry
          </span>
          <h2 className="font-serif italic font-normal text-4xl sm:text-5xl text-ink">
            Client Words
          </h2>
        </div>

        {/* 3 Column Clean Quotes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {reviews.map((r, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between border-t border-border-strong pt-6"
            >
              <p className="font-serif italic text-lg sm:text-xl text-ink leading-relaxed mb-8">
                &ldquo;{r.quote}&rdquo;
              </p>

              <div>
                <p className="font-sans font-medium text-sm text-ink">
                  {r.client}
                </p>
                <p className="font-mono text-xs text-brass mt-0.5">
                  {r.title}
                </p>
                <p className="mono-tag text-[10px] text-ink-muted mt-0.5">
                  {r.occasion}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
