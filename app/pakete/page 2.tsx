import { CTAButton, JsonLd, PackageGrid, Section, SectionHeader } from "@/components/ui";
import { pageMetadata, offerCatalogSchema } from "@/lib/seo";

export const metadata = pageMetadata("Pakete", "Standard, Growth und Enterprise Pakete fuer ReputationCloud.", "/pakete");

export default function PackagesPage() {
  return (
    <main>
      <JsonLd data={offerCatalogSchema()} />
      <section className="bg-navy-950 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-trust-500">Pricing</p>
          <h1 className="text-5xl font-semibold tracking-tight">Pakete fuer Monitoring, Wachstum und Enterprise-Strukturen.</h1>
          <p className="mt-5 leading-8 text-slate-300">
            Drei kommerzielle Einstiege fuer SMB, aktive Reputation-Verbesserung und individuelle Multi-Location Implementierung.
          </p>
        </div>
      </section>
      <Section>
        <PackageGrid />
      </Section>
      <Section className="bg-white">
        <div className="mx-auto max-w-4xl rounded-2xl bg-navy-950 p-8 text-white">
          <h2 className="text-2xl font-semibold">Enterprise Preislogik</h2>
          <p className="mt-4 leading-7 text-slate-300">
            Enterprise Preise haengen von Standortanzahl, Integrationen, Reporting-Anforderungen, individuellen Workflows,
            Onboarding-Umfang und Supportmodell ab.
          </p>
          <div className="mt-6"><CTAButton href="/enterprise">Enterprise ansehen</CTAButton></div>
        </div>
      </Section>
    </main>
  );
}

