import { AIBriefGenerator } from "@/components/AIBriefGenerator";
import { CTAButton, JsonLd, KurzErklaert, Section, SectionHeader } from "@/components/ui";
import { CommandCenterMock, FeatureSystemSteps, MonitoringSourcesSection } from "@/components/product";
import { breadcrumbSchema, pageMetadata, serviceSchema } from "@/lib/seo";

export const metadata = pageMetadata(
  "Wie ReputationCloud funktioniert",
  "ReputationCloud sammelt Daten, bewertet Signale, vergleicht Wettbewerber, priorisiert Warnungen, leitet Maßnahmen ab und erzeugt KI-Briefs.",
  "/funktionen"
);

export default function FeaturesPage() {
  return (
    <main>
      <JsonLd data={serviceSchema("ReputationCloud Funktionen")} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "https://reputationcloud.de" }, { name: "Funktionen", url: "https://reputationcloud.de/funktionen" }])} />
      <section className="dark-grid bg-navy-950 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-trust-500">Systemlogik</p>
            <h1 className="text-5xl font-semibold tracking-tight">Wie ReputationCloud aus Signalen Entscheidungen macht.</h1>
            <p className="mt-5 leading-8 text-slate-300">
              Die Plattform sammelt Daten, bewertet Signale, vergleicht Wettbewerber, priorisiert Warnungen, leitet Maßnahmen ab und erzeugt KI-Briefs für schnellere Interpretation.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CTAButton href="/dashboard">Command Center ansehen</CTAButton>
              <CTAButton href="/reputation-check" variant="secondary">Check anfordern</CTAButton>
            </div>
          </div>
          <CommandCenterMock dense />
        </div>
      </section>

      <Section>
        <KurzErklaert
          title="How does ReputationCloud work?"
          text="ReputationCloud verbindet Reviews, Portale, Feedback, Wettbewerber und Standortdaten, bewertet die Signale nach Risiko und übersetzt sie in Reports, Alerts, Aufgaben und KI-ready Briefings."
        />
      </Section>

      <Section className="bg-white">
        <MonitoringSourcesSection compact />
      </Section>

      <Section>
        <SectionHeader eyebrow="Ablauf" title="Sechs Schritte vom Rohsignal zur Maßnahme." />
        <FeatureSystemSteps />
      </Section>

      <Section>
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-trust-600">KI-ready Interpretation</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-navy-950">Der Report endet nicht als PDF.</h2>
            <p className="mt-5 leading-8 text-slate-600">
              ReputationCloud bereitet Reportdaten so auf, dass Management, Marketing, Operations und Customer Experience mit einem klaren Analyseauftrag weiterarbeiten können.
            </p>
          </div>
          <AIBriefGenerator panel />
        </div>
      </Section>
    </main>
  );
}
