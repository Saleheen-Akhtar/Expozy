import { ArrowUp, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import ExpozyHeader from "./ExpozyHeader";
import "./makers-label.css";

const script = localFont({
  src: "../../app/fonts/explora.woff",
  variable: "--ex-script",
  display: "swap",
});

const serif = localFont({
  src: [
    { path: "../../app/fonts/cormorant-roman.woff2", style: "normal", weight: "300 700" },
    { path: "../../app/fonts/cormorant-italic.woff2", style: "italic", weight: "300 700" },
  ],
  variable: "--ex-serif",
  display: "swap",
});

export function ExpozyShell({ children, home = false, fittingHref }: { children: ReactNode; home?: boolean; fittingHref?: string }) {
  return (
    <div className={`expozy ${script.variable} ${serif.variable}`}>
      <a className="ex-skip" href="#main-content">Skip to content</a>
      <ExpozyHeader home={home} fittingHref={fittingHref} />
      {children}
      <footer className="ex-maker-footer">
        <div className="ex-container ex-footer-weave">
          <div className="ex-sewn-label" data-reveal="label">
            <a className="ex-label-face" href="/" aria-label="Expozy home">
              <span className="ex-house-mark" aria-hidden="true" />
              <span className="ex-label-wordmark">Expozy</span>
              <span>Bespoke tailoring since 2002</span>
              <i>Shivaji Nagar, Bengaluru</i>
            </a>
          </div>
          <div className="ex-selvedge">
            <nav aria-label="Footer navigation">
              <a href={home ? "#collections" : "/#collections"}>Collections</a>
              <a href="/gallery/">Lookbook</a>
              <a href={home ? "#visit" : "/#visit"}>Boutiques</a>
            </nav>
            <div className="ex-footer-contact">
              <a href="tel:+919449906840">+91 94499 06840</a>
              <div>
                <a href="https://www.instagram.com/expozy.tailored.culture/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={15} /></a>
                <a href="https://www.facebook.com/expozycreations/" target="_blank" rel="noreferrer">Facebook <ArrowUpRight size={15} /></a>
              </div>
            </div>
          </div>
          <div className="ex-footer-hem">
            <small>© Expozy Tailored Culture</small>
            <a href={home ? "#top" : "#main-content"}>Back to top <ArrowUp size={16} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}

