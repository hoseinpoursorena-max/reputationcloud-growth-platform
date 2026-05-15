import { CTAButton, JsonLd, KurzErklaert, Section, SectionHeader } from "@/components/ui";
import { LocationRiskMatrix, MonthlyScoreMovement, ReportBriefProductBlock, ReportInsightGrid } from "@/components/product";
import { breadcrumbSchema, pageMetadata, serviceSchema } from "@/lib/seo";

export const metadata = pageMetadata(
  "Reports und KI-Brief Generator",
  "ReputationCloud Reports zeigen Monatslage, Verbesserungen, Risiken, Wettbewerberdruck, Standortaufmerksamkeit und priorisierte Maßnahmen.",
  "/reports"
);

export default function ReportsPage() {
  return (
    <main>
      <JsonLd data={serviceSchema("ReputationCloud Reports und KI-Brief")} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "https://reputationcloud.de" }, { name: "Reports", url: "https://reputationcloud.de/reports" }])} />
      <section className="bg-navy-950 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-trust-500">Reporting Assistant</p>
          <h1 className="max-w-5xl text-5xl font-semibold tracking-tight">Reports, die Lage, Risiko und nächste Maßnahmen trennen.</h1>
          <p className="mt-5 max-w-3xl leading-8 text-slate-300">
            Monatsberichte zeigen, was sich verbessert hat, was kritisch ist, wo Wettbewerber stärker sind und welche Standorte Management-Aufmerksamkeit brauchen.
          </p>
          <div className="mt-8"><CTAButton href="/pakete">Pakete mit Reporting ansehen</CTAButton></div>
        </div>
      </section>

      <Section>
        <KurzErklaert
          title="Wie funktionieren ReputationCloud Reports?"
          text="ReputationCloud Reports übersetzen Bewertungen, Feedback, Wettbewerberdruck, Standortsignale und Maßnahmen in eine Management-Grundlage für die nächsten 30 Tage."
        />
      </Section>

      <Section className="bg-white">
        <SectionHeader eyebrow="Monatslage" title="Was der Report beantworten muss." />
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[.85fr_1.15fr]">
          <MonthlyScoreMovement />
          <ReportInsightGrid />
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-7xl">
          <LocationRiskMatrix />
        </div>
      </Section>

      <Section className="bg-white">
        <SectionHeader eyebrow="KI-Brief Generator" title="Ein Report wird zum Analyseauftrag." text="Wählen Sie den Fokus für Management, Marketing, Operations oder Customer Experience und kopieren Sie den strukturierten Prompt." />
        <div className="mx-auto max-w-7xl">
          <ReportBriefProductBlock />
        </div>
      </Section>
    </main>
  );
}
