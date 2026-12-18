import { ArrowDown, ArrowUpRight } from "lucide-react";
import { FittingLink } from "./Booking";
import { media, photos } from "./content";
import "./editorial-hero.css";

const portraits = [
  {
    placement: "lead",
    photo: photos.camel,
    width: 896,
    height: 1200,
    href: "/our-services/custom-blazers/",
    label: "Explore custom blazers",
    caption: "",
  },
  {
    placement: "occasion",
    photo: photos.kurta,
    width: 722,
    height: 1020,
    href: "/our-services/kurtas/",
    label: "Explore bespoke kurtas",
    caption: "Occasionwear",
  },
  {
    placement: "suiting",
    photo: photos.chocolate,
    width: 765,
    height: 1020,
    href: "/our-services/two-piece-suits/",
    label: "Explore two-piece suits",
    caption: "Suiting",
  },
  {
    placement: "wedding",
    photo: photos.sherwani,
    width: 709,
    height: 1020,
    href: "/our-services/sherwanis/",
    label: "Explore wedding sherwanis",
    caption: "Wedding wear",
  },
];

export default function EditorialHero() {
  return (
    <section className="ex-hero" id="top" aria-labelledby="expozy-title">
      <div className="ex-hero-board">
        <div className="ex-hero-collage">
          <h1 className="ex-hero-heading" id="expozy-title">Bespoke tailoring</h1>
          <span className="ex-house-mark ex-hero-monogram" aria-hidden="true" />
          {portraits.map(({ placement, photo, width, height, href, label, caption }) => (
            <a key={placement} className={`ex-hero-portrait ex-hero-portrait--${placement}`} href={href} aria-label={label}
              data-print-source={placement === "lead" ? "" : undefined}>
              <span className="ex-hero-frame">
                <img
                  src={media(photo.file)}
                  alt={photo.alt}
                  width={width}
                  height={height}
                  fetchPriority={placement === "lead" ? "high" : undefined}
                  decoding="async"
                />
              </span>
              {caption && <span className="ex-hero-caption">{caption}</span>}
            </a>
          ))}
          <p className="ex-hero-signature">Made to <span>fit you.</span></p>
          <a className="ex-hero-lookbook" href="/gallery/">The lookbook</a>
        </div>

        <div className="ex-hero-summary">
          <div>
            <a className="ex-hero-collection-link" href="#collections">Explore collections <ArrowDown size={16} aria-hidden /></a>
            <p>Made-to-measure suits, sherwanis and occasionwear in Shivaji Nagar, Bengaluru.</p>
          </div>
          <FittingLink className="ex-button ex-hero-cta">Book a fitting <ArrowUpRight size={19} aria-hidden /></FittingLink>
        </div>
      </div>
    </section>
  );
}
