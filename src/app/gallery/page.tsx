import type { Metadata } from "next";
import { ExpozyShell } from "@/components/expozy/ExpozyShell";
import { Lookbook } from "@/components/expozy/Stories";
import SiteMotion from "@/components/expozy/SiteMotion";

export const metadata: Metadata = {
  title: "Weddingwear and Suit Lookbook",
  description: "Explore weddingwear, bespoke suits, tuxedos and occasionwear from the Expozy gallery.",
  alternates: { canonical: "/gallery/" },
};

export default function GalleryPage() {
  return (
    <ExpozyShell>
      <main id="main-content" tabIndex={-1}>
        <Lookbook full />
        <SiteMotion />
      </main>
    </ExpozyShell>
  );
}
