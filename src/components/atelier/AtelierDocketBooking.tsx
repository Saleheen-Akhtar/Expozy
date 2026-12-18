"use client";

import { useState } from "react";

const silhouettes = [
  "Bespoke Three-Piece Suit",
  "Black-Tie Wedding Tuxedo",
  "Royal Zardozi Sherwani",
  "Heritage Royal Bandhgala",
  "Custom Blazer & Pleated Trousers",
];

const fabricMills = [
  "Scabal Super 150s Pure Wool (England)",
  "Dormeuil Ceremonial Barathea (France)",
  "Loro Piana Tasmanian Cashmere (Italy)",
  "Pure Mulberry Raw Matka Silk (India)",
  "Curate Upon Arrival at Fabric Archive",
];

const maisons = [
  "Maison 01 — 109 Narayan Pillai St (Suiting & Black Tie)",
  "Maison 02 — Commercial St Cross (Fabric Archive)",
  "Maison 03 — O.T.C. Road (Royal Bridal Boutique)",
  "Maison 04 — Main Guard Cross Rd (Separates)",
];

const timelines = [
  "Urgent Express (Within 24-48 Hours)",
  "Upcoming Weekend Appointment",
  "Next 1-2 Weeks (Standard Baste Trial)",
  "Wedding / Celebration (1 Month+)",
];

export default function AtelierDocketBooking() {
  const [selectedSilhouette, setSelectedSilhouette] = useState(silhouettes[0]);
  const [selectedMill, setSelectedMill] = useState(fabricMills[0]);
  const [selectedMaison, setSelectedMaison] = useState(maisons[0]);
  const [selectedTimeline, setSelectedTimeline] = useState(timelines[2]);
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");

  const handleTransmitWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();

    const name = clientName.trim() || "Valued Patron";
    const phone = clientPhone.trim() || "Not provided";

    const message = `*EXPOZY BESPOKE ATELIER DOCKET*
----------------------------------------
*Patron Name:* ${name}
*Contact Number:* ${phone}
*Requested Silhouette:* ${selectedSilhouette}
*Fabric Preference:* ${selectedMill}
*Preferred Maison:* ${selectedMaison}
*Fitting Timeline:* ${selectedTimeline}
*Canvas Anatomy:* 100% Floating Horsehair Canvas
----------------------------------------
_Transmitted via expozy.in official portal_`;

    const encoded = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/919449906840?text=${encoded}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section
      id="booking"
      className="relative w-full py-28 sm:py-40 px-4 sm:px-8 text-white"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 sm:mb-20 pb-6 border-b border-white/10">
          <div>
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.25em] text-[#E8D0A0] uppercase block mb-2">
              COMMISSION PROTOCOL // IN-STORE &amp; VIRTUAL
            </span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-sans font-bold tracking-tight text-white">
              Reserve a Fitting Docket.
            </h2>
          </div>

          <div className="text-left md:text-right max-w-[380px]">
            <p className="text-xs sm:text-sm text-white/60 font-sans leading-relaxed">
              Transmit your custom tailoring specifications directly to master cutter
              Feroz Khan for immediate concierge scheduling.
            </p>
          </div>
        </div>

        {/* Double-Bezel Fitting Docket Form */}
        <div className="p-2 sm:p-3 rounded-[2rem] bg-white/[0.02] backdrop-blur-2xl ring-1 ring-white/[0.08] border border-white/[0.08] shadow-2xl max-w-[1100px] mx-auto">
          <form
            onSubmit={handleTransmitWhatsApp}
            className="rounded-[calc(2rem-0.75rem)] bg-black/50 border border-white/[0.06] p-6 sm:p-12"
          >
            {/* Docket Seal */}
            <div className="flex items-center justify-between pb-6 mb-8 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#E8D0A0] text-black flex items-center justify-center font-serif text-sm font-bold shadow-md">
                  E
                </div>
                <div>
                  <span className="font-mono text-xs font-bold text-white uppercase tracking-wider block">
                    EXPOZY ATELIER DOCKET // FORM 01
                  </span>
                  <span className="font-mono text-[10px] text-white/40 uppercase">
                    109 Narayan Pillai St, Shivaji Nagar, Bengaluru
                  </span>
                </div>
              </div>

              <span className="hidden sm:inline-block font-mono text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full uppercase tracking-wider">
                ● Concierge Active
              </span>
            </div>

            {/* Step 1: Select Silhouette */}
            <div className="mb-8">
              <label className="block font-mono text-[11px] uppercase tracking-widest text-[#E8D0A0]/90 mb-3">
                01. SELECT GARMENT SILHOUETTE
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {silhouettes.map((item) => {
                  const isSelected = selectedSilhouette === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setSelectedSilhouette(item)}
                      className={`text-left p-3.5 rounded-xl border text-xs font-sans transition-all backdrop-blur-md ${
                        isSelected
                          ? "bg-[#E8D0A0] text-black font-semibold border-[#E8D0A0] shadow-md"
                          : "bg-white/[0.03] text-white/70 border-white/10 hover:border-white/20 hover:text-white"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Preferred Fabric Mill */}
            <div className="mb-8">
              <label className="block font-mono text-[11px] uppercase tracking-widest text-[#E8D0A0]/90 mb-3">
                02. PREFERRED FABRIC MILL &amp; TEXTURE
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {fabricMills.map((mill) => {
                  const isSelected = selectedMill === mill;
                  return (
                    <button
                      key={mill}
                      type="button"
                      onClick={() => setSelectedMill(mill)}
                      className={`text-left p-3.5 rounded-xl border text-xs font-sans transition-all backdrop-blur-md ${
                        isSelected
                          ? "bg-[#E8D0A0] text-black font-semibold border-[#E8D0A0] shadow-md"
                          : "bg-white/[0.03] text-white/70 border-white/10 hover:border-white/20 hover:text-white"
                      }`}
                    >
                      {mill}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Preferred Maison & Timeline */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-widest text-[#E8D0A0]/90 mb-3">
                  03. SELECT ATELIER MAISON
                </label>
                <select
                  value={selectedMaison}
                  onChange={(e) => setSelectedMaison(e.target.value)}
                  className="w-full p-3.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-sans font-medium text-white focus:outline-none focus:border-[#E8D0A0] focus:ring-1 focus:ring-[#E8D0A0]"
                >
                  {maisons.map((m) => (
                    <option key={m} value={m} className="bg-[#121110] text-white">
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-widest text-[#E8D0A0]/90 mb-3">
                  04. FITTING TIMELINE
                </label>
                <select
                  value={selectedTimeline}
                  onChange={(e) => setSelectedTimeline(e.target.value)}
                  className="w-full p-3.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-sans font-medium text-white focus:outline-none focus:border-[#E8D0A0] focus:ring-1 focus:ring-[#E8D0A0]"
                >
                  {timelines.map((t) => (
                    <option key={t} value={t} className="bg-[#121110] text-white">
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Step 4: Contact Coordinates */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10 pt-6 border-t border-white/10">
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-widest text-white/50 mb-2">
                  PATRON FULL NAME *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sahil Khan"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full p-3.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs sm:text-sm font-sans text-white placeholder-white/25 focus:outline-none focus:border-[#E8D0A0] focus:ring-1 focus:ring-[#E8D0A0]"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-widest text-white/50 mb-2">
                  WHATSAPP CONTACT NUMBER *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 94499 06840"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  className="w-full p-3.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs sm:text-sm font-sans text-white placeholder-white/25 focus:outline-none focus:border-[#E8D0A0] focus:ring-1 focus:ring-[#E8D0A0]"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10">
              <div className="flex items-center gap-2 text-xs font-mono text-white/50">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Direct Line to Master Cutter Feroz Khan</span>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#E8D0A0] text-black pl-8 pr-3 py-3.5 rounded-full font-sans font-semibold text-sm hover:bg-[#d9be88] transition-all duration-300 shadow-xl"
              >
                <span>Transmit Docket via WhatsApp</span>
                <span className="w-8 h-8 rounded-full bg-black/15 flex items-center justify-center text-xs font-bold">
                  ↗
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
