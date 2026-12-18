import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ExpozyShell } from "@/components/expozy/ExpozyShell";
import PhotoImage from "@/components/expozy/PhotoImage";
import SiteMotion from "@/components/expozy/SiteMotion";
import { fittingLink, media, services } from "@/components/expozy/content";

type ServicePage = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePage): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return {};
  return {
    title: `${service.name} in Bengaluru`,
    description: service.summary,
    alternates: { canonical: `/our-services/${slug}/` },
    openGraph: { images: [{ url: media(service.photo.file), alt: service.photo.alt }] },
  };
}

export default async function Service({ params }: ServicePage) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  const fittingHref = fittingLink({ garment: service.slug });

  return (
    <ExpozyShell fittingHref={fittingHref}>
      <main id="main-content" tabIndex={-1}>
        <section className="ex-section ex-detail" aria-labelledby="service-title">
          <div className="ex-container">
            <a className="ex-text-link" href="/#collections"><ArrowLeft size={18} /> All collections</a>
            <div className="ex-detail-grid">
              <div data-reveal>
                <h1 id="service-title" className="ex-display">{service.name}</h1>
                <p className="ex-lead">{service.summary}</p>
                <p>{service.detail}</p>
                <h2>At your consultation</h2>
                <ul>{service.choices.map((choice) => <li key={choice}>{choice}</li>)}</ul>
                <a href={fittingHref} className="ex-button ex-button-dark">Enquire about {service.name.toLowerCase()} <ArrowUpRight size={20} /></a>
              </div>
              <div className="ex-detail-image ex-photo-window" data-reveal><PhotoImage photo={service.photo} priority /></div>
            </div>
          </div>
        </section>
        <SiteMotion />
      </main>
    </ExpozyShell>
  );
}
