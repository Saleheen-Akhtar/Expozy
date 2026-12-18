import type { Metadata } from "next";
import ExpozyHome from "@/components/expozy/ExpozyHome";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return <ExpozyHome />;
}
