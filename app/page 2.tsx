import { AIBriefGenerator } from "@/components/AIBriefGenerator";
import {
  CTAButton,
  DashboardMock,
  FAQ,
  ImageSlot,
  IndustryCards,
  JsonLd,
  KurzErklaert,
  PackageGrid,
  PillarGrid,
  Section,
  SectionHeader
} from "@/components/ui";
import { faqs } from "@/lib/data";
import { faqSchema, pageMetadata, serviceSchema } from "@/lib/seo";

export const metadata = pageMetadata(
  "Reputation wird teuer, wenn Sie sie zu spaet sehen",
  "ReputationCloud buendelt Bewertungen, Feedback, Wettbewerber und Warnsignale in einem System.",
  "/"
);

export default function HomePage() {
  return (
    <main>
      <JsonLd data={serviceSchema()} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="dark-grid bg-navy-950 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.92fr_1.08fr]">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-trust-500">Reputation Command Center</p>
            <h1 className="max-w-4xl text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
              Reputation wird teuer, wenn Sie sie zu spaet sehen.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              ReputationCloud buendelt Bewertungen, Feedback, Wettbewerber und Warnsignale in einem System, damit
              Unternehmen schneller reagieren und Vertrauen planbarer steuern koennen.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CTAButton href="/reputation-check">Kostenlosen Reputation Check anfordern</CTAButton>
              <CTAButton href="/dashboard" variant="secondary">Dashboard ansehen</CTAButton>
            </div>
            <div className="mt-8 border-l-2 border-trust-500 pl-5 text-slate-300">
              Sie koennen nicht kontrollieren, was Menschen ueber Ihr Unternehmen sagen. Aber Sie koennen kontrollieren,
              wie schnell Sie es sehen, verstehen und darauf reagieren.
            </div>
          </div>
          <div className="space-y-4">
            <DashboardMock />
            <ImageSlot label="Hero supporting visual / product screenshot" dark className="min-h-40" />
          </div>
        </div>
      </section>

      <Section>
        <KurzErklaert
          title="Was ist ReputationCloud?"
          text="ReputationCloud ist ein Reputation- und Wettbewerbsbeobachtungssystem fuer Unternehmen, die Bewertungen, Feedback, Vertrauenssignale und Risiken zentral sehen und schneller darauf reagieren moechten."
        />
      </Section>

      <Section className="bg-white">
        <SectionHeader
          eyebrow="Problem"
          title="Reputation ist kein Marketing-Randthema mehr."
          text="Oeffentliche Bewertungen, Antwortverhalten, Wettbewerber und lokale Sichtbarkeit beeinflussen Vertrauen, bevor ein Kunde anfragt, bucht oder einen Termin vereinbart."
        />
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {[
            ["Signale sind verstreut", "Google, Branchenportale, Buchungsplattformen, Feedbackformulare und Standortdaten werden selten gemeinsam bewertet."],
            ["Risiken werden zu spaet erkannt", "Kritische Themen fallen oft erst auf, wenn sie sich in Bewertungstrends oder Conversion bemerkbar machen."],
            ["Management fehlt Kontext", "Einzelne Sterne sagen wenig. Entscheidend sind Muster, Wettbewerberdruck und konkrete naechste Massnahmen."]
          ].map(([title, text]) => (
            <div key={title} className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="text-xl font-semibold text-navy-950">{title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="Plattform" title="Von Review Tool zu Reputation Intelligence." text="ReputationCloud organisiert Monitoring, Benchmarking, Alerts und Reports als steuerbares System." />
        <PillarGrid />
      </Section>

      <Section className="bg-navy-950">
        <SectionHeader light eyebrow="Dashboard Preview" title="Ein Lagebild fuer Trust, Risiko und Wachstum." text="Die Produktlogik ist auf Management-Entscheidungen ausgelegt: Was passiert gerade, wie stark ist es, wer ist verantwortlich, was tun wir als Naechstes?" />
        <div className="mx-auto max-w-7xl">
          <DashboardMock />
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="Branchen" title="Vertikale Sprache statt generischer SaaS-Floskeln." text="ReputationCloud kann je Branche andere Vertrauenssignale, Risiken und Verkaufslogiken sichtbar machen." />
        <IndustryCards />
      </Section>

      <Section className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-trust-600">Reporting + KI-Brief</p>
            <h2 className="text-4xl font-semibold tracking-tight text-navy-950">Reports, die nicht nur informieren, sondern Arbeit ausloesen.</h2>
            <p className="mt-5 leading-8 text-slate-600">
              Der KI-Brief Generator bereitet Reportdaten als strukturierten Prompt auf. Kunden koennen die Lage, Risiken,
              Wettbewerberluecken und Massnahmen direkt mit einem KI-Assistenten weiter analysieren.
            </p>
            <div className="mt-7">
              <AIBriefGenerator />
            </div>
          </div>
          <ImageSlot label="Report screenshot / executive summary visual" className="min-h-96" />
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="Pakete" title="Drei klare Wege in die Plattform." text="Vom sauberen Monitoring bis zum individuellen Multi-Location Cockpit." />
        <PackageGrid />
      </Section>

      <Section className="bg-navy-950 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1fr_.8fr]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-trust-500">Enterprise</p>
            <h2 className="text-4xl font-semibold tracking-tight">Wenn Reputation Management-Risiko wird.</h2>
            <p className="mt-5 max-w-3xl leading-8 text-slate-300">
              Fuer Filialstrukturen, Franchise-Systeme und Unternehmen mit komplexen Reporting-, Integrations- und
              Verantwortlichkeitsmodellen wird ReputationCloud als individuelles Command Center geplant.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <CTAButton href="/enterprise">Enterprise ansehen</CTAButton>
            <CTAButton href="/kontakt" variant="secondary">Beratung anfragen</CTAButton>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="FAQ" title="Haeufige Fragen" />
        <FAQ items={faqs} />
      </Section>
    </main>
  );
}

