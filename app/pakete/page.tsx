import { Check } from "lucide-react";
import { CTAButton, FAQ, JsonLd, KurzErklaert, Section, SectionHeader } from "@/components/ui";
import { packages } from "@/lib/data";
import { breadcrumbSchema, faqSchema, offerCatalogSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Pakete, die mit Ihrer Reputationsreife wachsen",
  "Standard schafft Monitoring, Growth ergänzt aktive Reputationssteuerung und Enterprise erweitert ReputationCloud für Standorte, Teams, Integrationen und Management.",
  "/pakete"
);

const packageFaqs = [
  {
    question: "Welche Plattformen kann ReputationCloud beobachten?",
    answer:
      "ReputationCloud kann Signale aus Google Business, Bewertungsplattformen, Social Media, Branchenportalen, Pressequellen, Blogs und internen Feedbackprozessen zusammenführen."
  },
  {
    question: "Sind alle Quellen in jedem Paket enthalten?",
    answer:
      "Nein. Welche Quellen angebunden oder beobachtet werden, hängt von Paket, Branche, Verfügbarkeit und individuellem Setup ab."
  },
  {
    question: "Was ist der Unterschied zwischen Monitoring und Reputationssteuerung?",
    answer:
      "Monitoring zeigt, was passiert. Reputationssteuerung bewertet Muster, priorisiert Risiken und übersetzt Signale in Prozesse, Reports und Maßnahmen."
  },
  {
    question: "Warum ist Enterprise individuell?",
    answer:
      "Enterprise hängt von Standortanzahl, Datenquellen, Integrationen, Rollen, Reporting-Anforderungen und Onboarding-Umfang ab und wird deshalb als Implementierungsprojekt geplant."
  }
];

export default function PackagesPage() {
  return (
    <main>
      <JsonLd data={offerCatalogSchema()} />
      <JsonLd data={faqSchema(packageFaqs)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "https://reputationcloud.de" }, { name: "Pakete", url: "https://reputationcloud.de/pakete" }])} />
      <section className="bg-navy-950 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-trust-500">Pakete</p>
          <h1 className="max-w-5xl text-5xl font-semibold tracking-tight">Pakete, die mit Ihrer Reputationsreife wachsen.</h1>
          <p className="mt-5 max-w-3xl leading-8 text-slate-300">
            Starten Sie mit sauberem Monitoring, erweitern Sie zu aktiver Reputationssteuerung und bauen Sie bei Bedarf ein individuelles Enterprise-Cockpit für Standorte, Teams und Management.
          </p>
          <p className="mt-6 max-w-4xl rounded-xl border border-trust-500/25 bg-trust-500/10 p-4 font-semibold leading-7 text-white">
            Standard zeigt, was passiert. Growth hilft, daraus Maßnahmen zu machen. Enterprise macht Reputation steuerbar über komplexe Strukturen.
          </p>
        </div>
      </section>

      <Section>
        <KurzErklaert
          title="Was unterscheidet die Pakete?"
          text="Standard schafft zentrale Sichtbarkeit. Growth ergänzt aktive Reputationsprozesse, Reports und KI-Briefs. Enterprise erweitert das System für mehrere Standorte, Integrationen, Rollen, Alerts und Management-Reporting."
        />
      </Section>

      <Section className="bg-white">
        <SectionHeader eyebrow="Paketstruktur" title="Von Monitoring-Grundlage bis Enterprise-Cockpit." />
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-3">
          {packages.map((plan) => (
            <article
              key={plan.name}
              className={`rounded-2xl border p-7 shadow-sm ${
                plan.highlight ? "border-trust-500 bg-navy-950 text-white shadow-glow" : "border-slate-200 bg-white text-navy-950"
              }`}
            >
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <p className={`text-sm font-semibold ${plan.highlight ? "text-trust-500" : "text-trust-700"}`}>{plan.fit}</p>
                  <h2 className="mt-2 text-3xl font-semibold">{plan.name}</h2>
                </div>
                {plan.highlight ? <span className="rounded-full bg-trust-500 px-3 py-1 text-xs font-semibold text-navy-950">Empfohlen</span> : null}
              </div>
              <p className={`leading-7 ${plan.highlight ? "text-slate-300" : "text-slate-600"}`}>{plan.description}</p>
              <p className={`mt-5 rounded-xl p-4 text-sm font-semibold leading-6 ${plan.highlight ? "bg-white/8 text-white" : "bg-slate-50 text-navy-950"}`}>
                {plan.value}
              </p>
              <div className="my-6 border-y border-current/10 py-5">
                <p className={plan.highlight ? "text-sm text-slate-400" : "text-sm text-slate-500"}>{plan.setup}</p>
                <p className="text-3xl font-semibold">{plan.price}</p>
              </div>
              <p className={`mb-4 text-sm font-semibold ${plan.highlight ? "text-trust-500" : "text-trust-700"}`}>{plan.includesLabel}</p>
              <ul className="space-y-3">
                {plan.includes.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm leading-6">
                    <Check className="mt-1 h-4 w-4 flex-none text-trust-500" />
                    <span className={plan.highlight ? "text-slate-200" : "text-slate-700"}>{feature}</span>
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
            <h2 className="mt-3 text-3xl font-semibold">Warum Enterprise individuell geplant wird</h2>
            <p className="mt-4 leading-8 text-slate-300">
              Enterprise-Setups hängen von Standortanzahl, Datenquellen, Integrationen, Reporting-Anforderungen, Verantwortlichkeiten und Onboarding-Umfang ab. Deshalb wird die Lösung als Implementierungsprojekt geplant.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {["Standortanzahl", "Datenquellen", "Integrationen", "Reporting", "Verantwortlichkeiten", "Onboarding", "Custom Alerts", "Management-Berichte"].map((item) => (
              <span key={item} className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-slate-200">{item}</span>
            ))}
          </div>
        </div>
      </Section>

      <Section className="bg-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-8">
          <div>
            <h2 className="text-2xl font-semibold text-navy-950">Unsicher, welches Paket passt?</h2>
            <p className="mt-2 max-w-2xl text-slate-600">
              Starten Sie mit dem Reputation Check. Danach sehen wir, ob Monitoring, aktive Reputationssteuerung oder eine Enterprise-Struktur sinnvoll ist.
            </p>
          </div>
          <CTAButton href="/reputation-check" variant="dark">Reputation Check anfordern</CTAButton>
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="FAQ" title="Häufige Fragen zu Paketen und Quellen" />
        <FAQ items={packageFaqs} />
      </Section>
    </main>
  );
}
