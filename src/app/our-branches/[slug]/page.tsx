import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Phone } from "lucide-react";
import { ExpozyShell } from "@/components/expozy/ExpozyShell";
import PhotoImage from "@/components/expozy/PhotoImage";
import SiteMotion from "@/components/expozy/SiteMotion";
import { branches, fittingLink, mapLink, media } from "@/components/expozy/content";

type BranchPage = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return branches.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: BranchPage): Promise<Metadata> {
  const { slug } = await params;
  const branch = branches.find((item) => item.slug === slug);
  if (!branch) return {};
  return {
    title: `${branch.name} in Shivaji Nagar`,
    description: branch.description,
    alternates: { canonical: `/our-branches/${slug}/` },
    openGraph: { images: [{ url: media(branch.image.file), alt: branch.image.alt }] },
  };
}

export default async function Branch({ params }: BranchPage) {
  const { slug } = await params;
  const branch = branches.find((item) => item.slug === slug);
  if (!branch) notFound();
  const fittingHref = fittingLink({ branch: branch.slug });

  return (
    <ExpozyShell fittingHref={fittingHref}>
      <main id="main-content" tabIndex={-1}>
        <section className="ex-section ex-detail" aria-labelledby="branch-title">
          <div className="ex-container">
            <a className="ex-text-link" href="/#visit"><ArrowLeft size={18} /> All boutiques</a>
            <div className="ex-detail-grid">
              <div data-reveal>
                <h1 id="branch-title" className="ex-display">{branch.name}</h1>
                <p className="ex-lead">{branch.description}</p>
                <ul>{branch.offerings.map((item) => <li key={item}>{item}</li>)}</ul>
                <address className="ex-detail-address">{branch.address}</address>
                <div className="ex-inline-links">
                  <a href={fittingHref} className="ex-button ex-button-dark">Enquire here <ArrowUpRight size={20} /></a>
                  <a href={mapLink(branch)} className="ex-text-link" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={17} /></a>
                  <a href={`tel:+${branch.phone}`} className="ex-text-link"><Phone size={15} /> Call boutique</a>
                </div>
              </div>
              <div className="ex-detail-image ex-photo-window" data-reveal><PhotoImage photo={branch.image} priority /></div>
            </div>
          </div>
        </section>
        <SiteMotion />
      </main>
    </ExpozyShell>
  );
}
