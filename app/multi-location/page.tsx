import { CTAButton, FAQ, JsonLd, KurzErklaert, Section, SectionHeader } from "@/components/ui";
import { CommandCenterMock, LocationRiskMatrix } from "@/components/product";
import { breadcrumbSchema, faqSchema, pageMetadata, serviceSchema } from "@/lib/seo";

export const metadata = pageMetadata(
  "Multi-Location Reputation Management",
  "ReputationCloud zeigt Führungsteams, welche Standorte Vertrauen gewinnen, wo Risiken entstehen und welche Themen Management-Aufmerksamkeit brauchen.",
  "/multi-location"
);

const faqs = [
  {
    question: "Was bringt ReputationCloud für Multi-Location Unternehmen?",
    answer:
      "ReputationCloud zeigt Führungsteams, welche Standorte Vertrauen gewinnen, wo Risiken entstehen und welche Themen Management-Aufmerksamkeit brauchen."
  },
  {
    question: "Warum reicht ein Gesamtscore nicht aus?",
    answer:
      "Ein guter Gesamtscore kann Standortprobleme verdecken. Entscheidend ist, welche Filialen, Regionen und Themen das Markenvertrauen stärken oder schwächen."
  },
  {
    question: "Welche Teams nutzen das Lagebild?",
    answer:
      "Geschäftsführung, Regionalmanagement, Marketing, Operations und Standortleitung können unterschiedliche Perspektiven auf dieselben Signale erhalten."
  }
];

export default function MultiLocationPage() {
  return (
    <main>
      <JsonLd data={serviceSchema("Multi-Location Reputation Cockpit")} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "https://reputationcloud.de" }, { name: "Multi-Location", url: "https://reputationcloud.de/multi-location" }])} />
      <section className="dark-grid bg-navy-950 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-trust-500">Multi-Location</p>
            <h1 className="text-5xl font-semibold tracking-tight">Ein Standortproblem kann die ganze Marke schwächen.</h1>
            <p className="mt-5 leading-8 text-slate-300">
              ReputationCloud zeigt Führungsteams, welche Standorte Vertrauen gewinnen, wo Risiken entstehen und welche Themen Management-Aufmerksamkeit brauchen.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CTAButton href="/enterprise">Enterprise Beratung anfragen</CTAButton>
              <CTAButton href="/dashboard" variant="secondary">Dashboard ansehen</CTAButton>
            </div>
          </div>
          <CommandCenterMock dense />
        </div>
      </section>

      <Section>
        <KurzErklaert
          title="Was ist Multi-Location Reputation Management?"
          text="Multi-Location Reputation Management macht sichtbar, welche Filialen Vertrauen stärken, welche Standorte Risiken erzeugen und welche Themen zentral oder lokal bearbeitet werden müssen."
        />
      </Section>

      <Section className="bg-white">
        <SectionHeader eyebrow="Location Risk Matrix" title="Grün, gelb, rot: Standortleistung wird steuerbar." text="Führungsteams sehen nicht nur Bewertungen, sondern Standortthemen, Risiko und nächste Aktion." />
        <div className="mx-auto max-w-7xl">
          <LocationRiskMatrix />
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="Warum es zählt" title="Filialen entwickeln Vertrauen unterschiedlich." />
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          {[
            ["Zentrale Vergleichbarkeit", "Regionalmanager sehen, welche Standorte stabil sind und wo Risiken entstehen."],
            ["Operative Konsequenz", "Wiederkehrende Themen werden pro Standort in Maßnahmen übersetzt."],
            ["Markenschutz", "Ein einzelnes Standortproblem wird früher erkannt, bevor es die Gesamtmarke belastet."]
          ].map(([title, text]) => (
            <div key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-navy-950">{title}</h2>
              <p className="mt-3 leading-7 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-white">
        <SectionHeader eyebrow="FAQ" title="Häufige Fragen" />
        <FAQ items={faqs} />
      </Section>
    </main>
  );
}
