import { CTAButton, IndustryCards, JsonLd, KurzErklaert, Section, SectionHeader } from "@/components/ui";
import { LocationRiskMatrix } from "@/components/product";
import { breadcrumbSchema, pageMetadata, serviceSchema } from "@/lib/seo";

export const metadata = pageMetadata(
  "Branchen für Reputation Intelligence",
  "ReputationCloud übersetzt Bewertungen, Feedback und Wettbewerberdruck in branchenspezifische Lagebilder für Healthcare, Hospitality, Automotive, Immobilien und Multi-Location.",
  "/branchen"
);

export default function IndustriesPage() {
  return (
    <main>
      <JsonLd data={serviceSchema("Branchenspezifisches Reputation Monitoring")} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "https://reputationcloud.de" }, { name: "Branchen", url: "https://reputationcloud.de/branchen" }])} />
      <section className="bg-navy-950 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-trust-500">Vertical Intelligence</p>
          <h1 className="max-w-5xl text-5xl font-semibold tracking-tight">Reputation wirkt in jeder Branche anders.</h1>
          <p className="mt-5 max-w-3xl leading-8 text-slate-300">
            Patienten, Gäste, Fahrzeughalter, Immobilienkunden und Filialmanager bewerten Vertrauen mit unterschiedlichen Signalen. ReputationCloud macht diese Unterschiede sichtbar.
          </p>
        </div>
      </section>
      <Section>
        <KurzErklaert title="Warum branchenspezifische Reputation Intelligence?" text="Weil dieselbe Bewertung je Branche andere Konsequenzen hat. Wartezeit-Kritik in einer Praxis, Servicekritik in einem Restaurant oder Kommunikationskritik bei Immobilien löst unterschiedliche Management-Fragen aus." />
      </Section>
      <Section className="bg-white">
        <SectionHeader eyebrow="Branchen" title="Fokusbereiche" text="Jede Seite nutzt andere Kundensprache, andere Risiken und andere Vertrauenssignale." />
        <IndustryCards />
      </Section>
      <Section>
        <SectionHeader eyebrow="Multi-Location" title="Wenn Standorte unterschiedlich performen." />
        <div className="mx-auto max-w-7xl">
          <LocationRiskMatrix />
          <div className="mt-6 text-center">
            <CTAButton href="/multi-location" variant="dark">Multi-Location ansehen</CTAButton>
          </div>
        </div>
      </Section>
    </main>
  );
}
