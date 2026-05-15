import { FeatureGrid, JsonLd, KurzErklaert, Section, SectionHeader } from "@/components/ui";
import { features, roleScenarios } from "@/lib/data";
import { pageMetadata, serviceSchema } from "@/lib/seo";

export const metadata = pageMetadata("Funktionen", "ReputationCloud Funktionen fuer Monitoring, Analyse, Alerts, Reporting, Branchen und Multi-Location.", "/funktionen");

export default function FeaturesPage() {
  return (
    <main>
      <JsonLd data={serviceSchema("ReputationCloud Funktionen")} />
      <section className="bg-navy-950 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-trust-500">Features</p>
          <h1 className="text-5xl font-semibold tracking-tight">Alles, was ein Reputation Command Center braucht.</h1>
          <p className="mt-5 leading-8 text-slate-300">
            Monitoring, Analyse, Alerting, Reporting, Wettbewerbervergleich, Branchenlogik und KI-ready Interpretation in einer skalierbaren Produktstruktur.
          </p>
        </div>
      </section>
      <Section>
        <KurzErklaert title="Reputation Intelligence statt Review Ablage" text="ReputationCloud sammelt nicht nur Bewertungen, sondern macht aus oeffentlichen Signalen ein priorisiertes Lagebild fuer Management, Marketing und Standortteams." />
      </Section>
      <Section className="bg-white">
        <SectionHeader eyebrow="Feature Map" title="Produktbereiche" />
        <FeatureGrid items={features} />
      </Section>
      <Section>
        <SectionHeader eyebrow="Rollen" title="Nutzbar fuer verschiedene Verantwortlichkeiten." />
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {roleScenarios.map((item) => (
            <div key={item.role} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <item.icon className="mb-5 h-7 w-7 text-trust-600" />
              <h2 className="text-xl font-semibold text-navy-950">{item.role}</h2>
              <p className="mt-3 leading-7 text-slate-600">{item.need}</p>
            </div>
          ))}
        </div>
      </Section>
    </main>
  );
}

