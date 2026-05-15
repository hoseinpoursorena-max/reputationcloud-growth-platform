import { CTAButton, ImageSlot, JsonLd, Section, SectionHeader } from "@/components/ui";
import { pageMetadata, serviceSchema } from "@/lib/seo";

export const metadata = pageMetadata("Enterprise", "Reputation Management fuer komplexe Unternehmen und mehrere Standorte.", "/enterprise");

export default function EnterprisePage() {
  const items = [
    ["Wann Enterprise Sinn macht", "Wenn Reputation nicht nur Marketing, sondern Management-Risiko ist."],
    ["Multi-Location Needs", "Standorte, Regionen und Markenbereiche muessen vergleichbar und steuerbar sein."],
    ["Integrationen", "Datenquellen, Reportingwege und interne Systeme koennen in der Planung beruecksichtigt werden."],
    ["Custom Alerts", "Warnlogik wird nach Risiko, Standort, Thema, Plattform und Verantwortlichkeit modelliert."],
    ["Reporting", "Fuehrung, Marketing und Standortleitung erhalten unterschiedliche Lagebilder."],
    ["Onboarding", "Setup, Prozesse und Verantwortlichkeiten werden als Implementierungsprojekt aufgesetzt."]
  ];
  return (
    <main>
      <JsonLd data={serviceSchema("Enterprise Reputation Management")} />
      <section className="bg-navy-950 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-trust-500">Enterprise</p>
            <h1 className="text-5xl font-semibold tracking-tight">Reputation Management fuer komplexe Unternehmen und mehrere Standorte</h1>
            <p className="mt-5 leading-8 text-slate-300">
              Wenn Reputation nicht nur Marketing, sondern Management-Risiko ist, braucht es ein System, das Warnsignale,
              Standorte, Verantwortlichkeiten und Reports zusammenbringt.
            </p>
            <div className="mt-8"><CTAButton href="/kontakt">Enterprise Beratung anfragen</CTAButton></div>
          </div>
          <ImageSlot label="Enterprise command center visual" dark className="min-h-96" />
        </div>
      </section>
      <Section>
        <SectionHeader eyebrow="Implementierung" title="Individuell, weil Strukturen unterschiedlich sind." />
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map(([title, text]) => (
            <div key={title} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-navy-950">{title}</h2>
              <p className="mt-3 leading-7 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </Section>
    </main>
  );
}

