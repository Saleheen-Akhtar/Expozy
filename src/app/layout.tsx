import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import "@/components/expozy/expozy.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://expozy.in"),
  title: { default: "Expozy | Bespoke Tailoring in Bengaluru", template: "%s | Expozy" },
  description: "Bespoke suits, wedding sherwanis and occasionwear in Shivaji Nagar, Bengaluru. Explore Expozy’s collections and book a fitting.",
  openGraph: {
    title: "Expozy | Bespoke Tailoring in Bengaluru",
    description: "Explore made-to-measure suiting and weddingwear from our Shivaji Nagar boutiques.",
    siteName: "Expozy",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/expozy-media/hero-sherwani.webp", width: 1024, height: 576, alt: "Expozy weddingwear editorial" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
