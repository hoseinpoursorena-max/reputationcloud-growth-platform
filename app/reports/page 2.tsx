import { AIBriefGenerator } from "@/components/AIBriefGenerator";
import { CompetitorComparison, ImageSlot, LocationOverview, MonthlyActions, Section, SectionHeader, TrendChartCard } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Reports und KI-Brief", "ReputationCloud Reports mit Trend, Wettbewerbervergleich, Risiken und KI-ready Brief Generator.", "/reports");

export default function ReportsPage() {
  return (
    <main>
      <section className="bg-navy-950 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-trust-500">Reporting Assistant</p>
            <h1 className="text-5xl font-semibold tracking-tight">Reports, die Management und KI-Assistenten verstehen.</h1>
            <p className="mt-5 leading-8 text-slate-300">
              Monatsberichte zeigen Lage, Trend, Review-Volumen, Wettbewerberdruck, Risiken und empfohlene Aktionen. Der KI-Brief
              macht daraus einen kopierbaren Analyse-Prompt.
            </p>
          </div>
          <ImageSlot label="Monthly report overview visual" dark className="min-h-80" />
        </div>
      </section>
      <Section>
        <SectionHeader eyebrow="Monatsreport" title="Vom Signal zum naechsten Schritt." />
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-2">
          <TrendChartCard />
          <CompetitorComparison light />
          <MonthlyActions />
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-navy-950">Kritische Risiken</h2>
            <ul className="space-y-3 text-sm leading-6 text-slate-700">
              <li>Antwortquote faellt unter den Wettbewerbsdurchschnitt.</li>
              <li>Wiederkehrende Kritik zur Wartezeit belastet Vertrauen.</li>
              <li>Standort Muenchen Ost wird zum sichtbaren Ausreisser.</li>
            </ul>
          </div>
          <div className="lg:col-span-2">
            <LocationOverview />
          </div>
        </div>
      </Section>
      <Section className="bg-white">
        <div className="mx-auto max-w-5xl">
          <AIBriefGenerator company="ReputationCloud Demo GmbH" panel />
        </div>
      </Section>
    </main>
  );
}

