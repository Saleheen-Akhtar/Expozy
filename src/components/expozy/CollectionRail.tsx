"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, Check, Plus, Tag, X } from "lucide-react";
import ClothingRailHero from "@/components/ui/product-rail-gallery";
import { FittingLink, useFittingDraft } from "./Booking";
import { collectionPieces, type CollectionPiece } from "./collection-pieces";
import { collections, services } from "./content";
import "./collection-spread.css";

function GarmentIndex() {
  const menu = useRef<HTMLDetailsElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const element = menu.current;
    if (!open || !element) return;
    const outside = (event: Event) => {
      if (event.target instanceof Node && !element.contains(event.target)) element.open = false;
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      element.open = false;
      element.querySelector("summary")?.focus({ preventScroll: true });
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <details className="rail-index" ref={menu} onToggle={event => setOpen(event.currentTarget.open)}>
      <summary><span className="rail-index-long">Garment index</span><span className="rail-index-short">Styles</span><Plus size={16} aria-hidden="true" /></summary>
      <nav className="rail-index-sheet" aria-label="All garments and services">
        {collections.map(group => <div key={group.id}>
          <h3>{group.name}</h3>
          <ul>{group.services.map(slug => <li key={slug}>
            <a href={`/our-services/${slug}/`}>{services.find(service => service.slug === slug)?.name}<ArrowUpRight size={13} aria-hidden="true" /></a>
          </li>)}</ul>
        </div>)}
      </nav>
    </details>
  );
}

function ClothSample({ piece }: { piece: CollectionPiece }) {
  return <span aria-hidden="true" className="rail-swatch-cloth" style={{
    "--sample-x": `${piece.swatch.x}%`, "--sample-y": `${piece.swatch.y}%`,
  } as CSSProperties}><img src={piece.image} alt="" draggable={false} /></span>;
}

function SavePiece({ piece, compact = false }: { piece: CollectionPiece; compact?: boolean }) {
  const { savedPieces, setPieceSaved } = useFittingDraft();
  const saved = savedPieces.some(item => item.id === piece.id);
  return <button type="button" className="rail-save" aria-pressed={saved}
    aria-label={`Save ${piece.name} for fitting`} title={saved ? `Remove ${piece.name} from your list` : undefined}
    onClick={() => setPieceSaved(piece.id, !saved)}>
    {saved ? <Check aria-hidden="true" size={17} /> : <Tag aria-hidden="true" size={16} />}
    {saved ? "Saved" : "Save"}{!compact && " for fitting"}
  </button>;
}

function FitPiece({ piece, className, onFollow }: { piece: CollectionPiece; className: string; onFollow?: () => void }) {
  return <FittingLink className={className} selection={{ garment: piece.service, piece: piece.id }} onFollow={onFollow}>
    Fit this piece <ArrowUpRight size={16} aria-hidden="true" />
  </FittingLink>;
}

function FittingList() {
  const { savedPieces, setPieceSaved, selection } = useFittingDraft();
  const dialog = useRef<HTMLDialogElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const id = useId();
  const count = savedPieces.length;
  const commonService = savedPieces[0]?.service;
  const garment = !selection.garment && savedPieces.every(piece => piece.service === commonService) ? commonService : undefined;

  return <>
    <button type="button" className="rail-list-trigger" data-filled={count > 0}
      aria-haspopup="dialog" aria-controls={id} aria-label={`Fitting list, ${count} ${count === 1 ? "piece" : "pieces"}`}
      onClick={() => dialog.current?.showModal()}>
      <span className="rail-list-ticket">Fitting list <span className="rail-ticket-count">{count}</span></span>
    </button>
    <dialog className="rail-list-dialog" id={id} ref={dialog} aria-labelledby={`${id}-title`}
      onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
      <div className="rail-list-paper">
        <header className="rail-list-head">
          <h3 id={`${id}-title`} className="ex-display">Your fitting list</h3>
          <button type="button" ref={close} className="rail-list-close" aria-label="Close fitting list"
            onClick={() => dialog.current?.close()}><X size={21} aria-hidden="true" /></button>
        </header>
        {count ? <ul className="rail-list-pieces">{savedPieces.map(piece =>
          <li key={piece.id}>
            <img src={piece.image} alt="" className="rail-list-photo" />
            <div><h4>{piece.name}</h4><p>{piece.description}</p></div>
            <button type="button" className="rail-list-remove" aria-label={`Remove ${piece.name} from fitting list`}
              onClick={event => {
                const row = event.currentTarget.closest("li");
                const next = (row?.nextElementSibling ?? row?.previousElementSibling)?.querySelector("button");
                (next ?? close.current)?.focus({ preventScroll: true });
                setPieceSaved(piece.id, false);
              }}><X size={16} aria-hidden="true" /></button>
          </li>
        )}</ul> : <p className="rail-list-empty">Save a piece from the rail to bring it to your fitting.</p>}
        <footer className="rail-list-foot">
          {count ? <>
            <span>{count} {count === 1 ? "piece" : "pieces"}</span>
            <FittingLink className="rail-fitting" selection={garment ? { garment } : {}} onFollow={() => dialog.current?.close()}>
              Plan my fitting <ArrowRight size={17} aria-hidden="true" />
            </FittingLink>
          </> : <button type="button" className="rail-fitting" onClick={() => {
            dialog.current?.close();
            document.querySelector<HTMLButtonElement>("#collections [data-garment][tabindex='0']")?.focus({ preventScroll: true });
          }}>Browse the rail <ArrowRight size={17} aria-hidden="true" /></button>}
        </footer>
      </div>
    </dialog>
  </>;
}

export default function Collections() {
  const { savedPieces } = useFittingDraft();
  return (
    <ClothingRailHero id="collections" tabIndex={-1} className="ex-edition"
      items={collectionPieces} heading="The atelier rail" headingAction={<div className="rail-heading-tools"><GarmentIndex /><FittingList /></div>}
      initialIndex={3} hanger="wood" action={piece => <div className="rail-piece-actions">
        <SavePiece piece={piece} compact /><FitPiece piece={piece} className="rail-quick-fit" />
      </div>}
      renderSwatch={piece => <ClothSample piece={piece} />}
      renderTag={piece => savedPieces.some(item => item.id === piece.id) &&
        <span className="rail-saved-tag"><i><span className="ex-house-mark" /></i></span>}
      detailAction={(piece, leaveInspection) => <>
        <FitPiece piece={piece} className="rail-fitting" onFollow={leaveInspection} />
        <SavePiece piece={piece} />
        <a className="ex-text-link rail-service-link" href={`/our-services/${piece.service}/`}>Explore garment <ArrowUpRight size={15} aria-hidden="true" /></a>
      </>}
    />
  );
}
