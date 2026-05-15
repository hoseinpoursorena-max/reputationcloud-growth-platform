import { AIBriefGenerator } from "@/components/AIBriefGenerator";
import { CTAButton, FAQ, IndustryCards, JsonLd, KurzErklaert, PackageGrid, Section, SectionHeader } from "@/components/ui";
import { CommandCenterMock, DifferentiatorGrid, MonitoringSourcesSection, PillarStoryGrid, ThreeStepExplanation } from "@/components/product";
import { homeFaqs } from "@/lib/data";
import { breadcrumbSchema, faqSchema, pageMetadata, serviceSchema } from "@/lib/seo";

export const metadata = pageMetadata(
  "Reputation wird teuer, wenn Sie sie zu spät sehen",
  "ReputationCloud zeigt Unternehmen früher, wo Bewertungen, Kritik, Wettbewerberdruck und Vertrauenslücken entstehen, und übersetzt diese Signale in klare Maßnahmen.",
  "/"
);

export default function HomePage() {
  return (
    <main>
      <JsonLd data={serviceSchema()} />
      <JsonLd data={faqSchema(homeFaqs)} />
      <JsonLd data={breadcrumbSchema([{ name: "ReputationCloud", url: "https://reputationcloud.de" }])} />

      <section className="dark-grid overflow-hidden bg-navy-950 px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-14">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-trust-500">Reputation Intelligence System</p>
            <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
              Reputation wird teuer, wenn Sie sie zu spät sehen.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              ReputationCloud zeigt Unternehmen früher, wo Bewertungen, Kritik, Wettbewerberdruck und Vertrauenslücken entstehen, und übersetzt diese Signale in klare Maßnahmen.
            </p>
            <p className="mt-5 max-w-2xl rounded-xl border border-trust-500/25 bg-trust-500/10 p-4 text-base font-semibold leading-7 text-white">
              Nicht noch ein Review-Tool. Ein Lagebild für Vertrauen, Risiko und nächste Schritte.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CTAButton href="/reputation-check">Kostenlosen Reputation Check anfordern</CTAButton>
              <CTAButton href="/dashboard" variant="secondary">Command Center ansehen</CTAButton>
            </div>
          </div>
          <CommandCenterMock />
        </div>
      </section>

      <Section className="bg-white">
        <MonitoringSourcesSection />
      </Section>

      <Section>
        <KurzErklaert
          title="Welche Quellen kann ReputationCloud beobachten?"
          text="ReputationCloud kann Signale aus Bewertungsplattformen, Google Business, Social Media, Branchenportalen, Pressequellen, Blogs und internen Feedbackprozessen zusammenführen. Welche Quellen konkret genutzt werden, hängt von Branche, Paket und Setup ab."
        />
      </Section>

      <Section className="bg-white">
        <ThreeStepExplanation />
      </Section>

      <Section>
        <KurzErklaert
          title="Was ist ReputationCloud?"
          text="ReputationCloud ist ein Reputation-Intelligence-System für Unternehmen, die Bewertungen, Feedback, Wettbewerberdruck und Vertrauensrisiken zentral sehen, verstehen und in Maßnahmen übersetzen möchten."
        />
      </Section>

      <Section className="bg-white">
        <SectionHeader
          eyebrow="Warum es zählt"
          title="Reputation ist kein Marketing-Randthema mehr."
          text="Öffentliche Bewertungen, Antwortverhalten, lokale Sichtbarkeit und Wettbewerberwahrnehmung beeinflussen Vertrauen, bevor ein Kunde anfragt, bucht, kauft oder einen Termin vereinbart."
        />
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[
            ["Signale sind verstreut", "Bewertungen, Portale, Feedback, Social Mentions und Standortdaten liegen oft in getrennten Systemen."],
            ["Risiken werden zu spät erkannt", "Kritische Muster fallen erst auf, wenn sie schon öffentlich Vertrauen kosten."],
            ["Wettbewerber wirken stärker", "Nicht nur Sterne zählen. Volumen, Aktualität und Antwortverhalten prägen die Wahrnehmung."],
            ["Management fehlt Kontext", "Einzelne Bewertungen sagen wenig, wenn Ursache, Wiederholung und Priorität fehlen."],
            ["Standorte entwickeln sich unterschiedlich", "Ein starker Gesamtscore kann lokale Risiken verdecken."],
            ["Feedback wird nicht in Maßnahmen übersetzt", "Ohne klare nächste Schritte bleiben Reports liegen."]
          ].map(([title, text]) => (
            <div key={title} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="text-xl font-semibold text-navy-950">{title}</h2>
              <p className="mt-3 leading-7 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-navy-950">
        <SectionHeader light eyebrow="Anders als Review Software" title="Was ReputationCloud anders macht" text="Die Plattform verbindet Signale, Kontext, Risiko, Wettbewerber und Aktion. Monitoring ist der Anfang, nicht das Produktversprechen." />
        <DifferentiatorGrid />
      </Section>

      <Section>
        <SectionHeader eyebrow="Produktlogik" title="Vier Säulen für steuerbare Reputation." />
        <PillarStoryGrid />
      </Section>

      <Section className="bg-white">
        <SectionHeader eyebrow="Branchen" title="Vertrauen funktioniert je Branche anders." text="Patienten, Gäste, Fahrzeughalter, Immobilienkunden und Filialteams sehen unterschiedliche Signale, bevor sie entscheiden." />
        <IndustryCards />
      </Section>

      <Section>
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[.86fr_1.14fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-trust-600">KI-Brief</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-navy-950">Aus Reportdaten wird ein klarer Analyseauftrag.</h2>
            <p className="mt-5 leading-8 text-slate-600">
              Der KI-Brief übersetzt Lagebild, Wettbewerberlücken, Risiken und Maßnahmen in einen strukturierten Prompt für Management, Marketing, Operations oder Customer Experience.
            </p>
            <div className="mt-7"><AIBriefGenerator /></div>
          </div>
          <CommandCenterMock dense />
        </div>
      </Section>

      <Section className="bg-white">
        <SectionHeader
          eyebrow="Pakete"
          title="Pakete, die mit Ihrer Reputationsreife wachsen."
          text="Starten Sie mit sauberem Monitoring, erweitern Sie zu aktiver Reputationssteuerung und bauen Sie bei Bedarf ein individuelles Enterprise-Cockpit für Standorte, Teams und Management."
        />
        <PackageGrid />
      </Section>

      <Section className="bg-navy-950 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1fr_.7fr]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-trust-500">Nächster Schritt</p>
            <h2 className="text-4xl font-semibold tracking-tight">Starten Sie mit einem Reputation Check.</h2>
            <p className="mt-5 max-w-3xl leading-8 text-slate-300">
              Wir prüfen, welche Signale sichtbar sind, wo Wettbewerber stärker wirken und welche Risiken zuerst Aufmerksamkeit brauchen.
            </p>
          </div>
          <div className="lg:text-right">
            <CTAButton href="/reputation-check">Kostenlosen Check anfordern</CTAButton>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="FAQ" title="Häufige Fragen" />
        <FAQ items={homeFaqs} />
      </Section>
    </main>
  );
}
