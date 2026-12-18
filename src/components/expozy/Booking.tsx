"use client";

import { ArrowUpRight, MessageCircle, Phone, X } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { collectionPieces, type CollectionPiece } from "./collection-pieces";
import { branches, collections, fittingLink, mapLink, services, textiles, whatsappLink, type BookingSelection } from "./content";

import "./appointment.css";

const defaultBranch = branches[0];
const fittingListKey = "expozy.fitting-list.v1";

function readFittingList(): string[] | null {
  try {
    const ids: unknown = JSON.parse(localStorage.getItem(fittingListKey) ?? "[]");
    return Array.isArray(ids) ? collectionPieces.filter(piece => ids.includes(piece.id)).map(piece => piece.id) : [];
  } catch {
    return null;
  }
}

const draftContext = createContext<{
  selection: BookingSelection;
  choose: (selection: BookingSelection) => void;
  savedPieces: CollectionPiece[];
  setPieceSaved: (id: string, saved: boolean) => void;
} | null>(null);

export function useFittingDraft() {
  const draft = useContext(draftContext);
  if (!draft) throw new Error("A fitting draft requires BookingProvider.");
  return draft;
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [selection, setSelection] = useState<BookingSelection>({});
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const currentIds = useRef<string[]>([]);
  const canStore = useRef(true);

  const setPieceSaved = useCallback((id: string, saved: boolean) => {
    if (!collectionPieces.some(piece => piece.id === id)) return;
    const ids = new Set((canStore.current && readFittingList()) || currentIds.current);
    if (saved) ids.add(id);
    else ids.delete(id);
    const next = Array.from(ids);
    currentIds.current = next;
    setSavedIds(next);
    try { localStorage.setItem(fittingListKey, JSON.stringify(next)); canStore.current = true; }
    catch { canStore.current = false; }
  }, []);

  useEffect(() => {
    function restore() {
      if (!canStore.current) return;
      const ids = readFittingList();
      if (ids) { currentIds.current = ids; setSavedIds(ids); }
    }
    restore();
    const url = new URL(window.location.href);
    const params = url.searchParams;
    const garment = services.find((item) => item.slug === params.get("garment"))?.slug;
    const branch = branches.find((item) => item.slug === params.get("branch"))?.slug;
    const fabric = textiles.find((item) => item.id === params.get("fabric"))?.id;
    if (garment || branch || fabric) setSelection({ garment, branch, fabric });
    const piece = params.get("piece");
    if (piece) {
      setPieceSaved(piece, true);
      params.delete("piece");
      window.history.replaceState(window.history.state, "", url);
    }
    const storage = (event: StorageEvent) => { if (event.key === fittingListKey || event.key === null) restore(); };
    const pageShow = (event: PageTransitionEvent) => { if (event.persisted) restore(); };
    window.addEventListener("storage", storage);
    window.addEventListener("pageshow", pageShow);
    return () => {
      window.removeEventListener("storage", storage);
      window.removeEventListener("pageshow", pageShow);
    };
  }, [setPieceSaved]);

  function choose({ piece, ...next }: BookingSelection) {
    if (piece) setPieceSaved(piece, true);
    setSelection((current) => ({ ...current, ...next }));
  }

  const savedPieces = collectionPieces.filter(piece => savedIds.includes(piece.id));
  return <draftContext.Provider value={{ selection, choose, savedPieces, setPieceSaved }}>{children}</draftContext.Provider>;
}

export function FittingLink({ className, selection = {}, children, onFollow }: {
  className: string; selection?: BookingSelection; children: ReactNode; onFollow?: () => void;
}) {
  const draft = useContext(draftContext);

  function openFitting(event: MouseEvent<HTMLAnchorElement>) {
    const target = document.getElementById("book");
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    onFollow?.();
    if (!draft || !target) return;
    event.preventDefault();
    draft.choose(selection);
    if (window.location.hash !== "#book") window.history.pushState(window.history.state, "", "#book");
    target.focus({ preventScroll: true });
    const nearby = Math.abs(target.getBoundingClientRect().top) < window.innerHeight;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: nearby && !reduced ? "smooth" : "auto" });
  }

  return <a className={className} href={fittingLink(selection)} onClick={openFitting}>{children}</a>;
}

function displayDate(date: string) {
  const instant = new Date(`${date}T12:00:00Z`);
  if (Number.isNaN(instant.valueOf())) return date;
  return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    .format(instant);
}

export default function Booking() {
  const draft = useFittingDraft();
  const { selection, savedPieces } = draft;
  const branch = branches.find((item) => item.slug === selection.branch) ?? defaultBranch;
  const garment = services.find((item) => item.slug === selection.garment);
  const textile = textiles.find((item) => item.id === selection.fabric);
  const [eventDate, setEventDate] = useState("");
  const [notes, setNotes] = useState("");
  const message = [
    `Hello Expozy ${branch.name}, I’d like to enquire about a fitting or consultation.`,
    garment ? `Interested in: ${garment.name}` : "",
    savedPieces.length ? `My fitting list: ${savedPieces.map(piece => piece.name).join(", ")}` : "",
    textile ? `Fabric: ${textile.name}` : "",
    eventDate ? `Event date: ${displayDate(eventDate)}` : "",
    notes.trim() ? `Details: ${notes.trim()}` : "",
    "Could you share your availability?",
  ].filter(Boolean).join("\n");

  return (
    <section id="book" className="ex-section ex-appointment" aria-labelledby="booking-title" tabIndex={-1}>
      <div className="ex-container">
        <div className="ex-docket" data-reveal="paper">
          <div className="ex-docket-main">
            <header className="ex-docket-heading">
              <h2 id="booking-title" className="ex-display">Book a fitting.</h2>
              <p>Tell us what you’re dressing for. We’ll talk through cloth, fit and timing with you.</p>
            </header>
            {savedPieces.length > 0 && <div className="ex-book-list" role="group" aria-label="Pieces in your fitting enquiry">
              <h3>Your fitting list</h3>
              <ul>{savedPieces.map(piece => <li key={piece.id}>
                <button type="button" aria-label={`Remove ${piece.name} from your fitting enquiry`} onClick={event => {
                  const row = event.currentTarget.closest("li");
                  const next = (row?.nextElementSibling ?? row?.previousElementSibling)?.querySelector("button");
                  (next ?? document.querySelector<HTMLSelectElement>("#book select"))?.focus({ preventScroll: true });
                  draft.setPieceSaved(piece.id, false);
                }}>{piece.name}<X size={13} aria-hidden="true" /></button>
              </li>)}</ul>
            </div>}
            <div className="ex-book-fields">
              <label className="ex-field">What are you looking for?
                <select value={selection.garment ?? ""} onChange={(event) => draft?.choose({ garment: event.target.value })}>
                  <option value="">Help me choose</option>
                  {collections.map((collection) => (
                    <optgroup key={collection.id} label={collection.name}>
                      {collection.services.map((slug) => (
                        <option key={slug} value={slug}>{services.find((item) => item.slug === slug)?.name}</option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </label>
              <label className="ex-field">Preferred boutique
                <select value={branch.slug} onChange={(event) => draft?.choose({ branch: event.target.value })}>
                  {branches.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
                </select>
              </label>
              <label className="ex-field">Event date <span>(optional)</span>
                <input type="date" value={eventDate} onChange={(event) => setEventDate(event.target.value)} />
              </label>
              <label className="ex-field">Fabric <span>(optional)</span>
                <select value={selection.fabric ?? ""} onChange={(event) => draft?.choose({ fabric: event.target.value })}>
                  <option value="">I’m open to suggestions</option>
                  {textiles.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
                </select>
              </label>
              <label className="ex-field ex-field-full">Anything else? <span>(optional)</span>
                <textarea rows={2} maxLength={280} value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="The occasion, a style you like or your timeframe" />
              </label>
            </div>
            <a className="ex-button ex-button-dark ex-whatsapp" href={whatsappLink(branch.phone, message)} target="_blank" rel="noreferrer">
              <MessageCircle size={20} /> Continue to WhatsApp <ArrowUpRight size={20} />
            </a>
            <p className="ex-book-note">WhatsApp opens with your enquiry ready to review and send.</p>
          </div>
          <aside className="ex-docket-stub" aria-label="Selected boutique contact details">
            <span className="ex-smallcaps">Your boutique</span>
            <div className="ex-stub-address" aria-live="polite">
              <div key={branch.slug} className="ex-content-swap">
                <h3>{branch.name}</h3>
                <address>{branch.address}</address>
              </div>
            </div>
            <a className="ex-text-link" href={`tel:+${branch.phone}`} aria-label={`Call ${branch.name}`}>
              <Phone size={15} /> +91 {branch.phone.slice(2, 7)} {branch.phone.slice(7)}
            </a>
            <a className="ex-text-link" href={mapLink(branch)} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={16} /></a>
            <span className="ex-house-mark" aria-hidden="true" />
          </aside>
        </div>
      </div>
    </section>
  );
}
