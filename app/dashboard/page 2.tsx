import { AIBriefGenerator } from "@/components/AIBriefGenerator";
import {
  CompetitorComparison,
  DashboardMock,
  ImageSlot,
  LocationOverview,
  MonthlyActions,
  Section,
  SectionHeader,
  TrendChartCard
} from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Dashboard", "Mock Produktdashboard fuer Reputation Score, Review Feed, Alerts, Wettbewerber und Standorte.", "/dashboard");

export default function DashboardPage() {
  return (
    <main>
      <section className="dark-grid bg-navy-950 px-4 py-14 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-trust-500">Product Shell</p>
          <h1 className="text-5xl font-semibold tracking-tight">Reputation Command Center</h1>
          <p className="mt-5 max-w-3xl leading-8 text-slate-300">
            Ein glaubwuerdiges Produktmockup fuer Monitoring, Alerts, Wettbewerbervergleich, Standortuebersicht und Management Reporting.
          </p>
          <div className="mt-8">
            <DashboardMock />
          </div>
        </div>
      </section>
      <Section>
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[.9fr_1.1fr]">
          <TrendChartCard />
          <CompetitorComparison light />
          <div className="lg:col-span-2">
            <SectionHeader eyebrow="Standorte" title="Branch-Level Visibility" text="Standorte werden vergleichbar, damit Management und lokale Teams dieselbe Lage sehen." />
            <LocationOverview />
          </div>
          <MonthlyActions />
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-navy-950">Management Empfehlungen</h2>
            <p className="mt-3 leading-7 text-slate-600">
              Priorisieren Sie Antwortquote, Standort Muenchen Ost und Wettbewerber A. Die naechsten 30 Tage sollten auf
              schnelle Reaktion, Feedback-Sammelprozess und operative Ursachenanalyse fokussieren.
            </p>
            <div className="mt-6">
              <AIBriefGenerator />
            </div>
          </div>
        </div>
      </Section>
      <Section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-3">
          <ImageSlot label="Alert center screenshot" />
          <ImageSlot label="Response workflow screenshot" />
          <ImageSlot label="Management report screenshot" />
        </div>
      </Section>
    </main>
  );
}

