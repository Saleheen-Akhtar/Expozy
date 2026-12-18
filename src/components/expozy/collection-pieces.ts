import type { RailGarment } from "@/components/ui/product-rail-gallery";
import type { services } from "./content";

export type CollectionPiece = RailGarment & {
  service: (typeof services)[number]["slug"];
  image: string;
  swatch: { x: number; y: number };
};

export const collectionPieces: CollectionPiece[] = [
  { id: "navy", name: "Navy suit", service: "two-piece-suits", image: "/expozy-media/rail/navy.webp",
    swatch: { x: 29, y: 56 }, detailFocus: { x: 51, y: 35, label: "Lapel detail" },
    description: "Double-breasted, with a wide peak lapel." },
  { id: "sherwani", name: "Ivory sherwani", service: "sherwanis", image: "/expozy-media/rail/sherwani.webp",
    swatch: { x: 37, y: 37 }, detailFocus: { x: 54, y: 28, label: "Embroidery" },
    description: "Gold floral embroidery across the collar and chest." },
  { id: "bandhgala", name: "Espresso bandhgala", service: "bandhgalas", image: "/expozy-media/rail/bandhgala.webp",
    swatch: { x: 31, y: 47 }, detailFocus: { x: 52, y: 29, label: "Collar detail" },
    description: "A stand collar above a row of gold-tone buttons." },
  { id: "blazer", name: "Camel blazer", service: "custom-blazers", image: "/expozy-media/rail/blazer.webp",
    swatch: { x: 32, y: 42 }, detailFocus: { x: 57, y: 32, label: "Lapel detail" },
    description: "Peak lapels, patch pockets and a double-breasted front." },
  { id: "tuxedo", name: "Black tuxedo", service: "tuxedos", image: "/expozy-media/rail/tuxedo.webp",
    swatch: { x: 32, y: 40 }, detailFocus: { x: 52, y: 29, label: "Lapel detail" },
    description: "Dark lapels frame a white dress shirt and bow tie." },
  { id: "emerald", name: "Bottle-green suit", service: "two-piece-suits", image: "/expozy-media/rail/emerald.webp",
    swatch: { x: 31, y: 54 }, detailFocus: { x: 51, y: 43, label: "Button detail" },
    description: "A double-breasted jacket in deep green." },
  { id: "trousers", name: "Pleated trousers", service: "custom-trousers", image: "/expozy-media/rail/trousers.webp",
    swatch: { x: 37, y: 41 }, clipHanger: true, detailFocus: { x: 52, y: 24, label: "Waistband" },
    description: "Front pleats and a side-adjusting waistband." },
];
