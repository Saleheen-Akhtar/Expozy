import { ArrowUpRight, Plus } from "lucide-react";
import { BookingProvider } from "./Booking";
import Booking from "./Booking";
import ClothStudy from "./ClothStudy";
import EditorialHero from "./EditorialHero";
import OpeningMotion from "./OpeningMotion";
import { ExpozyShell } from "./ExpozyShell";
import { Boutiques, Collections } from "./Offering";
import SiteMotion from "./SiteMotion";
import { FittingProcess, Lookbook, Testimonials } from "./Stories";
import { visitGuide } from "./content";
import "./visit-guide.css";

function Questions() {
  return (
    <section id="faq" className="ex-section ex-visit-guide" aria-labelledby="faq-title">
      <div className="ex-container">
        <header className="ex-guide-title" data-reveal>
          <h2 id="faq-title" className="ex-display">Before you visit.</h2>
          <a className="ex-text-link" href="#book">Ask our team <ArrowUpRight size={18} /></a>
        </header>
        <div className="ex-guide-folds">
          {visitGuide.map((group, groupIndex) => (
            <div className="ex-guide-column" key={group.title} data-reveal="ink">
              <h3>{group.title}</h3>
              {group.questions.map(([question, answer], index) => (
                <details key={question} name={`visit-guide-${groupIndex}`} open={index === 0}>
                  <summary>{question}<Plus size={16} aria-hidden /></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ExpozyHome() {
  return (
    <ExpozyShell home>
      <BookingProvider>
        <main id="main-content" tabIndex={-1}>
          <div className="ex-opening">
            <EditorialHero />
            <Collections />
            <OpeningMotion />
          </div>
          {/* Temporarily hidden from live site */}
          {/* <ClothStudy /> */}
          <FittingProcess />
          <Lookbook />
          <Testimonials />
          <Boutiques />
          <Questions />
          <Booking />
          <SiteMotion />
        </main>
      </BookingProvider>
    </ExpozyShell>
  );
}
