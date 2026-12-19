"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { media, photos, type Photo } from "./content";
import "./swatch-navigation.css";

const chapters: { label: string; href: string; photo: Photo; caption: string }[] = [
  { label: "Collections", href: "/#collections", photo: photos.detail, caption: "Camel suiting · Notch lapel" },
  { label: "Lookbook", href: "/gallery/", photo: photos.kurta, caption: "Occasionwear · The embroidered stole" },
  // Temporarily hidden while The swatch book (#craft) section is hidden
  // { label: "The cloth", href: "/#craft", photo: photos.cloth, caption: "Cloth study · Weave and stitching" },
  { label: "The fitting", href: "/#fitting", photo: photos.lapel, caption: "At the atelier · Taking measurements" },
  { label: "Boutiques", href: "/#visit", photo: photos.room, caption: "The fitting room · Shivaji Nagar" },
];

function SwatchFan() {
  return (
    <span className="ex-swatch-fan" aria-hidden="true">
      <i className="ex-fan-leaf ex-fan-leaf--back" />
      <i className="ex-fan-leaf ex-fan-leaf--middle" />
      <i className="ex-fan-leaf ex-fan-leaf--front" />
      <i className="ex-fan-pin" />
    </span>
  );
}

export default function ExpozyHeader({ home = false, fittingHref = "/#book" }: { home?: boolean; fittingHref?: string }) {
  const header = useRef<HTMLElement>(null);
  const index = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);
  const [preview, setPreview] = useState(0);
  const toPage = (href: string) => home && href.startsWith("/#") ? href.slice(1) : href;

  useEffect(() => {
    const element = index.current;
    if (!element) return;

    function dismissOutside(event: Event) {
      if (element?.open && event.target instanceof Node && !header.current?.contains(event.target)) {
        element.open = false;
      }
    }

    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape" || !element?.open) return;
      event.preventDefault();
      element.open = false;
      trigger.current?.focus({ preventScroll: true });
    }

    function close() {
      if (element) element.open = false;
    }

    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("focusin", dismissOutside);
    document.addEventListener("keydown", escape);
    window.addEventListener("popstate", close);
    window.addEventListener("pagehide", close);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("focusin", dismissOutside);
      document.removeEventListener("keydown", escape);
      window.removeEventListener("popstate", close);
      window.removeEventListener("pagehide", close);
    };
  }, []);

  function followLink(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && index.current) {
      index.current.open = false;
    }
  }

  return (
    <header className="ex-header" ref={header}>
      <div className="ex-masthead">
        <details className="ex-index" ref={index} onToggle={(event) => {
          if (!event.currentTarget.open) setPreview(0);
        }}>
          <summary className="ex-index-trigger" ref={trigger} aria-controls="expozy-house-index">
            <SwatchFan />
            <span className="ex-index-label">
              <span className="ex-index-open-label"><span className="ex-index-long-label">Atelier </span>index</span>
              <span className="ex-index-close-label">Close<span className="ex-index-long-label"> index</span></span>
            </span>
          </summary>
          <div className="ex-index-panel" id="expozy-house-index">
            <div className="ex-index-spread">
              <nav className="ex-index-links" aria-label="Main navigation">
                {chapters.map((chapter, i) => (
                  <a key={chapter.href} href={toPage(chapter.href)} data-preview={i === preview}
                    onPointerEnter={(event) => { if (event.pointerType === "mouse" || event.pointerType === "pen") setPreview(i); }}
                    onFocus={() => setPreview(i)} onClick={followLink}>
                    <span className="ex-index-thumbnail" aria-hidden="true">
                      <img src={media(chapter.photo.file)} style={{ objectPosition: chapter.photo.position }}
                        width="60" height="54" loading="lazy" alt="" />
                    </span>
                    <span className="ex-index-link-name">{chapter.label}</span>
                    <ArrowUpRight size={25} strokeWidth={1.5} aria-hidden />
                  </a>
                ))}
              </nav>
              <div className="ex-sample-deck" aria-hidden="true">
                <figure className="ex-sample-mount">
                  <div className="ex-sample-photo">
                    {chapters.map(({ href, photo }, i) => (
                      <img key={href} src={media(photo.file)} data-visible={i === preview}
                        style={{ objectPosition: photo.position }} alt="" loading="lazy" decoding="async" />
                    ))}
                  </div>
                  <figcaption>{chapters[preview].caption}</figcaption>
                </figure>
              </div>
            </div>
          </div>
        </details>

        <a className="ex-house-wordmark" href={home ? "#top" : "/"} onClick={followLink} aria-label="Expozy home">Expozy</a>

        <a className="ex-fitting-tag" href={toPage(fittingHref)} onClick={followLink}>
          <span className="ex-tag-face"><span>Book a fitting</span><ArrowUpRight size={17} strokeWidth={1.8} aria-hidden /></span>
        </a>
      </div>
    </header>
  );
}
