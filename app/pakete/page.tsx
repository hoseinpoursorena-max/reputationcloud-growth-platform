import { CTAButton, JsonLd, KurzErklaert, Section, SectionHeader } from "@/components/ui";
import { breadcrumbSchema, offerCatalogSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Pakete nach Reifegrad Ihrer Reputation",
  "Standard, Growth und Enterprise Pakete für ReputationCloud nach Sichtbarkeit, aktiver Steuerung und komplexem Management-Cockpit.",
  "/pakete"
);

const plans = [
  {
    name: "Standard",
    fit: "Für Unternehmen, die Sichtbarkeit brauchen.",
    value: "Endlich sehen, was öffentlich über Ihr Unternehmen sichtbar ist.",
    setup: "250 EUR Setup",
    price: "250 EUR / Monat",
    features: [
      ["Reputation Dashboard", "Sie sehen Score, neue Bewertungen, kritische Signale und einfache Prioritäten an einem Ort."],
      ["Review Monitoring", "Sie sehen neue Bewertungen zentral, statt Plattformen einzeln prüfen zu müssen."],
      ["Basis Alerts", "Kritische neue Signale werden sichtbar, bevor sie liegen bleiben."],
      ["Monatliche Zusammenfassung", "Die wichtigsten Veränderungen werden kompakt für Inhaber oder Management zusammengefasst."],
      ["Einfacher Wettbewerberblick", "Sie erkennen, ob nahe Wettbewerber sichtbarer, aktueller oder besser bewertet wirken."],
      ["Feedback-Anfrage Vorlagen", "Positive Kontakte können strukturierter um Feedback gebeten werden."]
    ]
  },
  {
    name: "Growth",
    fit: "Für Unternehmen, die aktiv verbessern wollen.",
    value: "Aus Bewertungen und Feedback werden Prozesse, Reports und Maßnahmen.",
    setup: "990 EUR Setup",
    price: "500 EUR / Monat",
    highlight: true,
    features: [
      ["Erweiterter Wettbewerbervergleich", "Sie sehen Score, Volumen, Antwortverhalten und Themenvorteile im Vergleich."],
      ["Review-Response-Workflow", "Kritische Bewertungen werden schneller eingeordnet und mit Antwortlogik versehen."],
      ["Feedback-Sammelprozess", "Feedback wird nicht dem Zufall überlassen, sondern als wiederholbarer Prozess gedacht."],
      ["Monatlicher Reputation Report", "Management erhält Lage, Risiken, Wettbewerberdruck und nächste Maßnahmen."],
      ["Management Empfehlungen", "Aus Signalen entstehen priorisierte Entscheidungen statt nur Datenpunkte."],
      ["KI-Brief für Reports", "Monatsberichte werden in einen strukturierten Analyse-Prompt übersetzt, damit Management und Teams schneller nächste Schritte ableiten können."],
      ["Priorisierte Maßnahmenliste", "Teams wissen, was jetzt, diese Woche und strategisch wichtig ist."]
    ]
  },
  {
    name: "Enterprise",
    fit: "Für komplexe Organisationen.",
    value: "Reputation wird als Managementsystem über Standorte, Teams und Risiken gesteuert.",
    setup: "Initial Setup ab 50.000 EUR",
    price: "ab 500 EUR / Monat",
    features: [
      ["Individuelles Setup", "Datenquellen, Standorte, Verantwortlichkeiten und Reportingwege werden sauber modelliert."],
      ["Multi-Location Cockpit", "Führungsteams sehen, welche Standorte Vertrauen gewinnen und wo Risiken entstehen."],
      ["Custom Alerts", "Warnlogik wird nach Risiko, Standort, Thema, Plattform und Verantwortlichkeit aufgebaut."],
      ["Management Dashboards", "Geschäftsführung, Marketing, Operations und Standortleitung erhalten passende Lagebilder."],
      ["Integrationsplanung", "Bestehende Systeme, Datenquellen und Reporting-Anforderungen werden in die Umsetzung einbezogen."],
      ["Enterprise Onboarding", "Workflows, Rollen, Trainings und Reporting-Rhythmus werden als Implementierungsprojekt geplant."]
    ]
  }
];

export default function PackagesPage() {
  return (
    <main>
      <JsonLd data={offerCatalogSchema()} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "https://reputationcloud.de" }, { name: "Pakete", url: "https://reputationcloud.de/pakete" }])} />
      <section className="bg-navy-950 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-trust-500">Pakete</p>
          <h1 className="max-w-5xl text-5xl font-semibold tracking-tight">Pakete nach Reifegrad Ihrer Reputation.</h1>
          <p className="mt-5 max-w-3xl leading-8 text-slate-300">
            Ob erstes Monitoring, aktive Reputationssteuerung oder Enterprise-Cockpit: ReputationCloud wird nach Risiko, Standortstruktur und Entscheidungsbedarf aufgebaut.
          </p>
        </div>
      </section>

      <Section>
        <KurzErklaert
          title="Welches Paket passt?"
          text="Standard schafft Sichtbarkeit, Growth macht Reputation operativ steuerbar, Enterprise übersetzt Reputation in ein Managementsystem für mehrere Standorte, Teams und Risiken."
        />
      </Section>

      <Section className="bg-white">
        <SectionHeader eyebrow="Paketwahl" title="Wählen Sie nach Entscheidungsbedarf, nicht nach Feature-Liste." />
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-3">
          {plans.map((plan) => (
            <article key={plan.name} className={`rounded-2xl border p-7 shadow-sm ${plan.highlight ? "border-trust-500 bg-navy-950 text-white shadow-glow" : "border-slate-200 bg-white text-navy-950"}`}>
              <div className="mb-5">
                <p className={`text-sm font-semibold ${plan.highlight ? "text-trust-500" : "text-trust-700"}`}>{plan.fit}</p>
                <h2 className="mt-2 text-3xl font-semibold">{plan.name}</h2>
                <p className={`mt-3 leading-7 ${plan.highlight ? "text-slate-300" : "text-slate-600"}`}>{plan.value}</p>
              </div>
              <div className="mb-6 border-y border-current/10 py-5">
                <p className={plan.highlight ? "text-sm text-slate-400" : "text-sm text-slate-500"}>{plan.setup}</p>
                <p className="text-3xl font-semibold">{plan.price}</p>
              </div>
              <ul className="space-y-4">
                {plan.features.map(([title, text]) => (
                  <li key={title}>
                    <p className="font-semibold">{title}</p>
                    <p className={`mt-1 text-sm leading-6 ${plan.highlight ? "text-slate-300" : "text-slate-600"}`}>{text}</p>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div className="mx-auto grid max-w-7xl gap-6 rounded-2xl bg-navy-950 p-8 text-white lg:grid-cols-[1fr_.9fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-trust-500">Enterprise Setup</p>
            <h2 className="mt-3 text-3xl font-semibold">Warum Enterprise Setup teuer sein kann.</h2>
            <p className="mt-4 leading-8 text-slate-300">
              Enterprise ist kein Standard-Account. Es geht um Datenquellen, Standorte, Integrationen, Workflows, Onboarding, Dashboards, Alert-Logik und ein Reporting-Modell, das zu Führung, Regionen und Teams passt.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {["Datenquellen", "Standorte", "Integrationen", "Workflows", "Onboarding", "Dashboards", "Alert-Logik", "Reporting-Modell"].map((item) => (
              <span key={item} className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-slate-200">{item}</span>
            ))}
          </div>
        </div>
      </Section>

      <Section className="bg-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-8">
          <div>
            <h2 className="text-2xl font-semibold text-navy-950">Nicht sicher, wo Sie starten?</h2>
            <p className="mt-2 text-slate-600">Der Reputation Check zeigt, ob Sichtbarkeit, Wettbewerberdruck oder Standortlogik zuerst wichtig ist.</p>
          </div>
          <CTAButton href="/reputation-check" variant="dark">Reputation Check anfordern</CTAButton>
        </div>
      </Section>
    </main>
  );
}
