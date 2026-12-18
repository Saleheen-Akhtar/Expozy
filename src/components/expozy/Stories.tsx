"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from "lucide-react";
import { fittingSteps, gallery, reviews } from "./content";
import { FittingLink } from "./Booking";
import PhotoImage from "./PhotoImage";
import "./editorial-stories.css";

export function FittingProcess() {
  const strip = useRef<HTMLOListElement>(null);
  const target = useRef<number | null>(null);
  const [active, setActive] = useState(0);
  const last = fittingSteps.length - 1;

  useEffect(() => {
    const rail = strip.current;
    if (!rail) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const travel = Math.max(1, rail.scrollWidth - rail.clientWidth);
      const position = Math.max(0, Math.min(1, rail.scrollLeft / travel));
      if (target.current === null || Math.abs(position - target.current / last) * travel < 2) {
        target.current = null;
        setActive(Math.round(position * last));
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };
    const release = () => { target.current = null; schedule(); };
    const sizes = new ResizeObserver(release);
    sizes.observe(rail);
    rail.addEventListener("scroll", schedule, { passive: true });
    rail.addEventListener("scrollend", release);
    rail.addEventListener("pointerdown", release);
    rail.addEventListener("wheel", release, { passive: true });
    return () => {
      sizes.disconnect();
      cancelAnimationFrame(frame);
      rail.removeEventListener("scroll", schedule);
      rail.removeEventListener("scrollend", release);
      rail.removeEventListener("pointerdown", release);
      rail.removeEventListener("wheel", release);
    };
  }, [last]);

  function goTo(index: number) {
    const rail = strip.current;
    if (!rail) return;
    const next = Math.max(0, Math.min(last, index));
    target.current = next;
    setActive(next);
    rail.scrollTo({ left: (rail.scrollWidth - rail.clientWidth) * next / last,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  function onKey(event: KeyboardEvent<HTMLOListElement>) {
    const next = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    goTo(next);
  }

  return (
    <section id="fitting" className="ex-section ex-fitting-reel" aria-labelledby="fitting-title">
      <div className="ex-container ex-reel-head">
        <h2 id="fitting-title" className="ex-display" data-reveal>The fitting.</h2>
        <p data-reveal>Seven stages, from the first conversation<br />to the final try-on.</p>
        <div className="ex-reel-controls">
          <button className="ex-line-arrow" type="button" aria-label="Previous fitting stage" aria-controls="fitting-strip"
            disabled={active === 0} onClick={() => goTo(active - 1)}><ArrowLeft size={21} /></button>
          <span aria-live="polite" aria-atomic="true" aria-label={`Stage ${active + 1} of ${last + 1}`}>
            {String(active + 1).padStart(2, "0")} <i>/</i> {String(last + 1).padStart(2, "0")}
          </span>
          <button className="ex-line-arrow" type="button" aria-label="Next fitting stage" aria-controls="fitting-strip"
            disabled={active === last} onClick={() => goTo(active + 1)}><ArrowRight size={21} /></button>
        </div>
      </div>
      <ol id="fitting-strip" className="ex-reel-strip" ref={strip} tabIndex={0} onKeyDown={onKey} aria-label="The seven fitting stages">
        {fittingSteps.map((step, index) => (
          <li key={step.name} data-stage aria-current={active === index ? "step" : undefined}
            style={{ "--stage-position": index / last } as CSSProperties}>
            <div className="ex-stage-scale" aria-hidden="true"><span>{String(index + 1).padStart(2, "0")}</span></div>
            <div className="ex-stage-photo ex-photo-window" data-reveal="print"><PhotoImage photo={step.image} /></div>
            <h3>{step.name}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
      <div className="ex-container ex-reel-foot">
        <p className="ex-photo-credit">Fitting photography by <a href="https://www.pexels.com/@tima-miroshnichenko/" target="_blank" rel="noreferrer">Tima Miroshnichenko</a></p>
        <FittingLink className="ex-text-link">Book a fitting <ArrowUpRight size={17} /></FittingLink>
      </div>
    </section>
  );
}

const featuredLooks = [gallery[0], gallery[5], gallery[4]];

export function Lookbook({ full = false }: { full?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);
  const looks = full ? gallery : featuredLooks;
  const look = looks[active];

  function change(direction: number) {
    setActive((current) => (current + direction + looks.length) % looks.length);
  }

  return (
    <section id="lookbook" className={`ex-section ex-print-wall${full ? " ex-print-wall-full" : ""}`} aria-labelledby="lookbook-title">
      <div className="ex-container ex-wall-layout">
        <header className="ex-wall-intro" data-reveal>
          {full
            ? <h1 className="ex-display" id="lookbook-title">The lookbook.</h1>
            : <h2 className="ex-display" id="lookbook-title">The lookbook.</h2>}
          <p>Weddingwear, suiting and festive pieces from the Expozy gallery.</p>
          {!full && <a className="ex-text-link" href="/gallery/">Explore the lookbook <ArrowUpRight size={18} /></a>}
        </header>
        {looks.map((item, index) => (
          <figure className="ex-wall-print ex-gallery-item" key={item.name}>
            <div className="ex-print-mount" data-reveal="print">
              <button type="button" aria-label={`Open photo: ${item.name}`} onClick={() => { setActive(index); dialog.current?.showModal(); }}>
                <span className="ex-gallery-photo ex-photo-window"><PhotoImage photo={item.image} /></span>
                <span className="ex-print-enlarge"><Maximize2 size={15} aria-hidden /></span>
              </button>
              <figcaption>{item.name}</figcaption>
            </div>
          </figure>
        ))}
      </div>
      <dialog className="ex-lightbox" ref={dialog} aria-labelledby="lightbox-title" onKeyDown={(event) => {
        if (event.key === "ArrowLeft") change(-1);
        if (event.key === "ArrowRight") change(1);
      }}>
        <div className="ex-lightbox-content">
          <button className="ex-round ex-lightbox-close" type="button" aria-label="Close photo" autoFocus onClick={() => dialog.current?.close()}><X size={23} /></button>
          <div className="ex-lightbox-image" key={look.name}><PhotoImage photo={look.image} /></div>
          <div className="ex-lightbox-caption" aria-live="polite">
            <div>
              <p id="lightbox-title">{look.name}</p>
              <a className="ex-text-link" href={`/our-services/${look.service}/`}>Explore the garment <ArrowUpRight size={17} /></a>
            </div>
            <div className="ex-arrows">
              <button className="ex-round" type="button" aria-label="Previous photo" onClick={() => change(-1)}><ArrowLeft size={20} /></button>
              <button className="ex-round" type="button" aria-label="Next photo" onClick={() => change(1)}><ArrowRight size={20} /></button>
            </div>
          </div>
        </div>
      </dialog>
    </section>
  );
}

export function Testimonials() {
  const [active, setActive] = useState(0);
  const review = reviews[active];

  return (
    <section id="reviews" className="ex-section ex-guestbook" aria-labelledby="reviews-title">
      <div className="ex-container ex-guest-layout">
        <header className="ex-guest-heading" data-reveal>
          <h2 id="reviews-title" className="ex-display">The guestbook</h2>
          <p>Notes from Expozy clients.</p>
        </header>
        <div className="ex-correspondence" data-reveal="paper">
          <div className="ex-note-stack" aria-live="polite" aria-atomic="true" id="guest-note">
            <figure className="ex-guest-note" key={review.name}>
              <span className="ex-house-mark" aria-hidden="true" />
              <blockquote>“{review.quote}”</blockquote>
              <figcaption><strong>{review.name}</strong><span>{review.context}</span></figcaption>
            </figure>
          </div>
        </div>
        <div className="ex-guest-index" role="group" aria-label="Read a client’s note">
          {reviews.map((item, index) => (
            <button type="button" key={item.name} aria-pressed={index === active} aria-controls="guest-note" onClick={() => setActive(index)}>
              <span>{item.name}</span><ArrowUpRight size={16} aria-hidden />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
