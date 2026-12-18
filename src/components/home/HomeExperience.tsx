"use client";

import { useState } from "react";
import EnigmaHeader from "@/components/enigma/EnigmaHeader";
import EnigmaMenuModal from "@/components/enigma/EnigmaMenuModal";
import EnigmaHero from "@/components/enigma/EnigmaHero";
import EnigmaManifesto from "@/components/enigma/EnigmaManifesto";
import EnigmaVault from "@/components/enigma/EnigmaVault";
import EnigmaSilhouettes from "@/components/enigma/EnigmaSilhouettes";
import EnigmaBenchAuctions from "@/components/enigma/EnigmaBenchAuctions";
import EnigmaReborn from "@/components/enigma/EnigmaReborn";
import EnigmaFooter from "@/components/enigma/EnigmaFooter";
import ConsultationModal from "@/components/modal/ConsultationModal";

export default function HomeExperience() {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedGarment, setSelectedGarment] = useState<string>(
    "Bespoke Three-Piece Suit"
  );

  const handleOpenBooking = () => {
    setSelectedGarment("Bespoke Three-Piece Suit");
    setIsModalOpen(true);
  };

  const handleOpenBookingWithGarment = (garment: string) => {
    setSelectedGarment(garment);
    setIsModalOpen(true);
  };

  const handleCloseBooking = () => setIsModalOpen(false);

  const handleNavigateSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-black text-[#FAF9F6] selection:bg-[#E8D0A0] selection:text-black overflow-x-hidden">
      {/* 1. Enigma Fixed Top Header & Floating Bottom Controller Dock */}
      <EnigmaHeader
        onOpenMenu={() => setIsMenuOpen(true)}
        onOpenBooking={handleOpenBooking}
      />

      {/* 2. Fullscreen Ethereal Cloud Portal Menu */}
      <EnigmaMenuModal
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onNavigateSection={handleNavigateSection}
        onOpenBooking={handleOpenBooking}
      />

      {/* Main Flow (100% Enigma Cult Design Language & Transitions) */}
      <main className="relative z-10 w-full">
        {/* 3. The Enigma Hero: Celestial Arc, Contact Lines, Cloud Ring, Serif Typography */}
        <EnigmaHero onOpenBooking={handleOpenBooking} />

        {/* 4. The Pinned Horizontal Scroll Manifesto Track */}
        <EnigmaManifesto onOpenBooking={handleOpenBooking} />

        {/* 5. The Bespoke Archive Vault (Mystery Box equivalent with Michelangelo Hand & Bolt Ribbon) */}
        <EnigmaVault onOpenBooking={handleOpenBooking} />

        {/* 6. The Silhouette Curator (Top Sneakers equivalent with Blueprint & 3D Tilted Suiting) */}
        <EnigmaSilhouettes onSelectSilhouette={handleOpenBookingWithGarment} />

        {/* 7. Active Commissions & Bench Trial (Trending Auctions equivalent with Glowing Floor Plinths) */}
        <EnigmaBenchAuctions onOpenBookingWithGarment={handleOpenBookingWithGarment} />

        {/* 8. Patron Archive (Latest from Reborn equivalent) */}
        <EnigmaReborn onOpenBooking={handleOpenBooking} />

        {/* 9. Grand Cult Footer */}
        <EnigmaFooter onOpenBooking={handleOpenBooking} />
      </main>

      {/* Universal Consultation Fitting Modal */}
      <ConsultationModal
        isOpen={isModalOpen}
        onClose={handleCloseBooking}
        initialGarment={selectedGarment}
      />
    </div>
  );
}
