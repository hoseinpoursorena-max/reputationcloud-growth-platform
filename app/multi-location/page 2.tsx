import { CTAButton, DashboardMock, ImageSlot, JsonLd, KurzErklaert, LocationOverview, Section, SectionHeader } from "@/components/ui";
import { pageMetadata, serviceSchema } from "@/lib/seo";

export const metadata = pageMetadata("Multi-Location", "Reputation Management fuer Filialen, Franchise-Systeme und mehrere Standorte.", "/multi-location");

export default function MultiLocationPage() {
  return (
    <main>
      <JsonLd data={serviceSchema("Multi-Location Reputation Cockpit")} />
      <section className="dark-grid bg-navy-950 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-trust-500">Multi-Location</p>
            <h1 className="text-5xl font-semibold tracking-tight">Ein Standort kann die ganze Marke belasten.</h1>
            <p className="mt-5 leading-8 text-slate-300">
              ReputationCloud gibt Fuehrungsteams branch-level Sichtbarkeit, Standortvergleiche, Alert-Logik und Reports,
              damit lokale Risiken nicht im Gesamtbild verschwinden.
            </p>
            <div className="mt-8"><CTAButton href="/enterprise">Enterprise Beratung anfragen</CTAButton></div>
          </div>
          <DashboardMock compact />
        </div>
      </section>
      <Section>
        <KurzErklaert title="Multi-Location Reputation Management" text="Fuehrung braucht Transparenz pro Standort, standardisierte Reaktionsprozesse und klare Eskalation, wenn lokale Kritik die Marke belastet." />
      </Section>
      <Section className="bg-white">
        <SectionHeader eyebrow="Cockpit" title="Vergleichen, erkennen, standardisieren." />
        <div className="mx-auto max-w-7xl"><LocationOverview /></div>
      </Section>
      <Section>
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-3">
          <ImageSlot label="Branch comparison visual" />
          <ImageSlot label="Regional management report visual" />
          <ImageSlot label="Franchise response workflow visual" />
        </div>
      </Section>
    </main>
  );
}

