import { IndustryCards, JsonLd, KurzErklaert, Section, SectionHeader } from "@/components/ui";
import { pageMetadata, serviceSchema } from "@/lib/seo";

export const metadata = pageMetadata("Branchen", "Branchenloesungen fuer Healthcare, Hospitality, Automotive, Immobilien und Multi-Location.", "/branchen");

export default function IndustriesPage() {
  return (
    <main>
      <JsonLd data={serviceSchema("Branchenspezifisches Reputation Monitoring")} />
      <section className="bg-navy-950 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-trust-500">Vertical Intelligence</p>
          <h1 className="text-5xl font-semibold tracking-tight">Reputation wirkt in jeder Branche anders.</h1>
          <p className="mt-5 max-w-3xl leading-8 text-slate-300">
            Patienten, Gaeste, Fahrzeughalter, Immobilienkunden und Filialmanager bewerten Vertrauen mit unterschiedlichen Signalen.
          </p>
        </div>
      </section>
      <Section>
        <KurzErklaert title="Warum Branchenlogik?" text="ReputationCloud uebersetzt Bewertungen, Feedback und Wettbewerberdaten in die Sprache der jeweiligen Branche, damit Risiken und Chancen schneller handlungsfaehig werden." />
      </Section>
      <Section className="bg-white">
        <SectionHeader eyebrow="Branchen" title="Fokusbereiche" />
        <IndustryCards />
      </Section>
    </main>
  );
}

