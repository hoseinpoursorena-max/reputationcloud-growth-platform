import { CTAButton, ImageSlot, KurzErklaert, Section } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("About", "Philosophie von ReputationCloud: Monitoring allein reicht nicht, Business-Kontext und Handlung zaehlen.", "/about");

export default function AboutPage() {
  return (
    <main>
      <section className="bg-navy-950 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-trust-500">About</p>
            <h1 className="text-5xl font-semibold tracking-tight">Monitoring allein reicht nicht.</h1>
            <p className="mt-5 leading-8 text-slate-300">
              ReputationCloud entsteht aus einer einfachen Beobachtung: Unternehmen sehen oeffentliche Kritik oft zu spaet,
              verstehen sie zu isoliert und uebersetzen sie zu selten in konkrete Massnahmen.
            </p>
          </div>
          <ImageSlot label="Team / brand visual placeholder" dark className="min-h-80" />
        </div>
      </section>
      <Section>
        <KurzErklaert title="Warum ReputationCloud?" text="Weil Vertrauen heute vor dem ersten Kontakt entsteht und Unternehmen ein System brauchen, das Signale nicht nur sammelt, sondern priorisiert und handlungsfaehig macht." />
      </Section>
      <Section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {[
            ["Business-Kontext", "Bewertungen werden nach Wirkung auf Anfrage, Buchung, Termin oder Standortleistung betrachtet."],
            ["Actionability", "Aus Signalen werden Prioritaeten, Verantwortlichkeiten und Monatsmassnahmen."],
            ["Saubere Haltung", "Keine Fake-Bewertungen, keine unrealistischen Loeschversprechen, kein leeres KI-Theater."]
          ].map(([title, text]) => (
            <div key={title} className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="text-xl font-semibold text-navy-950">{title}</h2>
              <p className="mt-3 leading-7 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section>
        <div className="mx-auto max-w-4xl rounded-2xl bg-navy-950 p-8 text-white">
          <h2 className="text-2xl font-semibold">Bereit fuer ein erstes Lagebild?</h2>
          <p className="mt-4 text-slate-300">Der kostenlose Check ist der einfachste Einstieg in die ReputationCloud Logik.</p>
          <div className="mt-6"><CTAButton href="/reputation-check">Check anfordern</CTAButton></div>
        </div>
      </Section>
    </main>
  );
}

