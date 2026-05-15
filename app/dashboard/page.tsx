import { AIBriefGenerator } from "@/components/AIBriefGenerator";
import { CTAButton, JsonLd, Section, SectionHeader } from "@/components/ui";
import { ActionBoard, CommandCenterMock, CompetitorIntelTable, LocationRiskMatrix, MonitoringSourcesSection, SignalFeedTable } from "@/components/product";
import { breadcrumbSchema, pageMetadata, serviceSchema } from "@/lib/seo";

export const metadata = pageMetadata(
  "Dashboard und Reputation Command Center",
  "Produktstory des ReputationCloud Dashboards mit Executive Overview, Signal Feed, Competitor Intelligence, Standort-Risiko und Action Board.",
  "/dashboard"
);

export default function DashboardPage() {
  return (
    <main>
      <JsonLd data={serviceSchema("ReputationCloud Dashboard")} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "https://reputationcloud.de" }, { name: "Dashboard", url: "https://reputationcloud.de/dashboard" }])} />
      <section className="dark-grid bg-navy-950 px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-trust-500">Product Story</p>
          <h1 className="max-w-4xl text-5xl font-semibold tracking-tight">Ein Dashboard für Entscheidungen, nicht für Dekoration.</h1>
          <p className="mt-5 max-w-3xl leading-8 text-slate-300">
            ReputationCloud verdichtet Bewertungen, Wettbewerberdruck, Standortleistung und kritische Signale zu einem Management-Lagebild.
          </p>
          <div className="mt-9">
            <CommandCenterMock />
          </div>
        </div>
      </section>

      <Section>
        <MonitoringSourcesSection compact />
      </Section>

      <Section className="bg-white">
        <SectionHeader eyebrow="Executive Overview" title="Die Lage in sechs Signalen." text="Score, Risiko, Wettbewerberlücke, kritische Alerts, Review-Volumen und Response Health zeigen, wo Aufmerksamkeit nötig ist." />
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          {[
            ["Reputation Score", "82/100", "Gesamtbild stabil, aber Standortausreißer belasten den Trend."],
            ["Risk Index", "mittel", "Drei kritische Themen sind wiederkehrend und brauchen Priorität."],
            ["Competitor Gap", "-4", "Wettbewerber A wirkt aktueller und reagiert schneller."],
            ["Critical Alerts", "3", "Wartezeit, Antwortquote und Erreichbarkeit."],
            ["Review Volume", "34", "Mehr Signale, aber nicht alle werden schnell beantwortet."],
            ["Response Health", "68%", "Antworttempo liegt unter Zielwert und Wettbewerberbenchmark."]
          ].map(([label, value, text]) => (
            <div key={label} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-500">{label}</p>
              <div className="mt-2 text-3xl font-semibold text-navy-950">{value}</div>
              <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="mx-auto grid max-w-7xl gap-5">
          <SignalFeedTable />
          <CompetitorIntelTable />
          <LocationRiskMatrix />
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="Action Board" title="Aus Signalen werden klare Aufgaben." />
        <div className="mx-auto max-w-7xl">
          <ActionBoard />
        </div>
      </Section>

      <Section className="bg-navy-950 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-trust-500">Management Summary</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight">Die größten Risiken liegen nicht in der Gesamtbewertung.</h2>
            <p className="mt-5 leading-8 text-slate-300">
              Sie liegen in wiederkehrender Kritik zu Antwortgeschwindigkeit und Wartezeit, kombiniert mit einem Wettbewerber, der sichtbarer und schneller wirkt.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <AIBriefGenerator />
              <CTAButton href="/reports" variant="secondary">Reports ansehen</CTAButton>
            </div>
          </div>
          <CommandCenterMock dense />
        </div>
      </Section>
    </main>
  );
}
