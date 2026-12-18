"use client";

import { ArrowUpRight, ArrowUp } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { branches, mapLink } from "./content";
import { FittingLink } from "./Booking";
import PhotoImage from "./PhotoImage";
import "./neighbourhood.css";

export { default as Collections } from "./CollectionRail";

// A local north-up projection keeps the pins at their relative positions in metres.
// The printed field has the same aspect ratio as the coordinate system.
const coordinates = branches.map(({ coordinates }) => coordinates.split(",").map(Number));
const origin = coordinates[0];
const metresPerDegree = 111320;
const eastScale = Math.cos(origin[0] * Math.PI / 180) * metresPerDegree;
const points = coordinates.map(([lat, lon]) => ({
  x: (lon - origin[1]) * eastScale, y: (origin[0] - lat) * metresPerDegree,
}));
const centre = {
  x: (Math.min(...points.map(p => p.x)) + Math.max(...points.map(p => p.x))) / 2,
  y: (Math.min(...points.map(p => p.y)) + Math.max(...points.map(p => p.y))) / 2,
};
const fieldWidth = 122;
const fieldHeight = 71;
const pins = points.map(({ x, y }) => ({
  left: `${50 + (x - centre.x) / fieldWidth * 100}%`,
  top: `${50 + (y - centre.y) / fieldHeight * 100}%`,
}));

export function Boutiques() {
  const [active, setActive] = useState(0);
  const branch = branches[active];

  return (
    <section id="visit" className="ex-section ex-locator" aria-labelledby="visit-title">
      <div className="ex-container">
        <header className="ex-locator-mast" data-reveal>
          <h2 id="visit-title" className="ex-display">In Shivaji Nagar.</h2>
          <p>Four boutiques, one neighbourhood.<br />Choose a shop for your visit.</p>
        </header>
        <div className="ex-atlas">
          <div className="ex-atlas-page" data-reveal="paper">
            <div className="ex-map-field" role="group" aria-label="Boutique map of Shivaji Nagar, north up"
              style={{ "--pin-x": pins[active].left, "--pin-y": pins[active].top } as CSSProperties}>
              <span className="ex-map-sight" aria-hidden="true" />
              <span className="ex-map-north" aria-hidden="true"><ArrowUp size={19} />N</span>
              <span className="ex-map-place" aria-hidden="true">Bharati Nagar</span>
              {branches.map((item, index) => (
                <button type="button" key={item.slug} className="ex-map-pin" style={pins[index]}
                  aria-label={`Locate ${item.name}`} aria-pressed={active === index}
                  aria-controls="boutique-details" onClick={() => setActive(index)}>
                  <span>{index + 1}</span>
                </button>
              ))}
              <span className="ex-map-scale" aria-hidden="true">20 m</span>
              <small className="ex-map-coordinates">{coordinates[active][0].toFixed(5)}° N · {coordinates[active][1].toFixed(5)}° E</small>
            </div>
            <div className="ex-map-key" role="group" aria-label="Choose a boutique">
              {branches.map((item, index) => (
                <button key={item.slug} type="button" aria-pressed={active === index}
                  aria-controls="boutique-details" onClick={() => setActive(index)}>
                  <span className="ex-map-number" aria-hidden="true">{index + 1}</span>{item.name}
                </button>
              ))}
            </div>
          </div>
          <article id="boutique-details" className="ex-address-slip" aria-live="polite" data-reveal="print">
            <div className="ex-postcard-face" key={branch.slug}>
              <div className="ex-boutique-print ex-photo-window"><PhotoImage photo={branch.image} /></div>
              <div className="ex-address-lines">
                <span className="ex-smallcaps">{branch.category}</span>
                <h3>{branch.name}</h3>
                <address>{branch.address}</address>
              </div>
            </div>
            <div className="ex-address-links">
              <a className="ex-text-link" href={mapLink(branch)} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={16} /></a>
              <a className="ex-text-link" href={`/our-branches/${branch.slug}/`}>Explore boutique <ArrowUpRight size={16} /></a>
              <FittingLink className="ex-button ex-button-dark" selection={{ branch: branch.slug }}>Enquire here <ArrowUpRight size={18} /></FittingLink>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
