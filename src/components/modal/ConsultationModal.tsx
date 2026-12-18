"use client";

import { useState, useEffect } from "react";
import { X, ArrowUpRight, Check } from "lucide-react";

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialGarment?: string;
}

const garments = [
  "Bespoke 3-Piece Suit",
  "Royal Zardozi Sherwani",
  "Velvet Tuxedo",
  "Heritage Bandhgala",
  "Custom Trousers & Shirt",
];

export default function ConsultationModal({
  isOpen,
  onClose,
  initialGarment,
}: ConsultationModalProps) {
  const [selectedGarment, setSelectedGarment] = useState<string>("Bespoke 3-Piece Suit");
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");

  useEffect(() => {
    if (initialGarment && garments.includes(initialGarment)) {
      setSelectedGarment(initialGarment);
    }
  }, [initialGarment]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `*EXPOZY BESPOKE ATELIER DOCKET*\n----------------------------------------\n*Patron Name:* ${name || "Valued Patron"}\n*Contact Number:* ${phone || "Provided on chat"}\n*Requested Silhouette:* ${selectedGarment}\n*Atelier:* 109 Narayan Pillai St, Shivaji Nagar, Bengaluru\n----------------------------------------\n_Transmitted via expozy.in official portal_`
    );
    window.open(`https://wa.me/919449906840?text=${msg}`, "_blank");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
      {/* Backdrop click dismiss */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Card: Dark Glass Docket */}
      <div className="relative z-10 w-full max-w-lg bg-[#121110] text-white rounded-2xl shadow-2xl border border-white/10 overflow-hidden p-6 sm:p-8">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-white/10 pb-4 mb-6">
          <div>
            <span className="font-mono text-[10px] text-[#E8D0A0] uppercase tracking-widest block mb-1">
              Expozy Atelier Docket • Est. 2002
            </span>
            <h2 className="font-serif italic text-2xl sm:text-3xl font-normal text-white">
              Reserve a Private Fitting
            </h2>
          </div>
          <button
            onClick={onClose}
            type="button"
            className="p-1 rounded-md text-white/50 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Garment Selector */}
          <div>
            <label className="block font-mono text-[10px] text-[#E8D0A0]/90 uppercase tracking-widest mb-2">
              Select Garment Silhouette
            </label>
            <div className="flex flex-wrap gap-1.5">
              {garments.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setSelectedGarment(g)}
                  className={`px-3 py-1.5 text-xs font-sans rounded-lg border transition-all duration-150 cursor-pointer ${
                    selectedGarment === g
                      ? "bg-[#E8D0A0] text-black border-[#E8D0A0] font-semibold"
                      : "bg-white/[0.03] text-white/70 border-white/10 hover:border-white/20 hover:text-white"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Client Name */}
          <div>
            <label htmlFor="patron-name-input" className="block font-mono text-[10px] text-white/50 uppercase tracking-widest mb-1.5">
              Patron Full Name
            </label>
            <input
              type="text"
              id="patron-name-input"
              name="patron_name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Sahil Khan"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder-white/25 focus:outline-none focus:border-[#E8D0A0] transition-colors font-sans"
            />
          </div>

          {/* WhatsApp / Phone */}
          <div>
            <label htmlFor="patron-phone-input" className="block font-mono text-[10px] text-white/50 uppercase tracking-widest mb-1.5">
              WhatsApp Contact Number
            </label>
            <input
              type="tel"
              id="patron-phone-input"
              name="patron_phone"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 94499 06840"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder-white/25 focus:outline-none focus:border-[#E8D0A0] transition-colors font-mono"
            />
          </div>

          {/* Location note */}
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/10 flex items-center gap-2 text-xs text-white/60">
            <Check className="w-3.5 h-3.5 text-[#E8D0A0] shrink-0" />
            <span>Shivaji Nagar Flagship Atelier • 48-Point Anatomical Fitting</span>
          </div>

          {/* Submit Action */}
          <button
            type="submit"
            className="w-full py-3 px-5 rounded-full bg-[#E8D0A0] hover:bg-[#d9be88] text-black font-sans text-xs uppercase tracking-wider font-semibold flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer shadow-lg active:scale-[0.98]"
          >
            <span>Transmit Docket via WhatsApp</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
