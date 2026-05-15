import { LeadForm, Section, JsonLd } from "@/components/ui";
import { MonitoringSourcesSection } from "@/components/product";
import { pageMetadata, serviceSchema } from "@/lib/seo";

export const metadata = pageMetadata(
  "Kostenloser Reputation Check",
  "Kostenloser Reputation Check fuer Unternehmen: Online-Wirkung, Bewertungs- und Vertrauenssignale, Wettbewerberstaerke.",
  "/reputation-check"
);

export default function ReputationCheckPage() {
  return (
    <main>
      <JsonLd data={serviceSchema("Kostenloser Reputation Check")} />
      <section className="bg-navy-950 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-trust-500">Lead Magnet</p>
          <h1 className="text-5xl font-semibold tracking-tight">Kostenloser Reputation Check fuer Ihr Unternehmen</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Wir pruefen, wie Ihr Unternehmen online wirkt, welche Bewertungs- und Vertrauenssignale sichtbar sind und wo
            Wettbewerber staerker auftreten.
          </p>
        </div>
      </section>
      <Section className="bg-white">
        <MonitoringSourcesSection compact />
      </Section>
      <Section>
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <div className="rounded-2xl bg-navy-950 p-7 text-white">
            <h2 className="text-2xl font-semibold">Was Sie erhalten</h2>
            <ul className="mt-6 space-y-4 text-sm leading-6 text-slate-300">
              <li>Analyse sichtbarer Bewertungs- und Vertrauenssignale.</li>
              <li>Erster Blick auf Wettbewerberdruck und Plattformpraesenz.</li>
              <li>Hinweise auf kritische Themen und moegliche naechste Massnahmen.</li>
              <li>Keine Fake-Bewertungen, keine Loeschgarantie, keine manipulativen Versprechen.</li>
            </ul>
            <div className="mt-8 grid gap-3 text-sm">
              {["Kostenlos", "Unverbindlich", "Keine Fake-Bewertungen", "Keine Garantie auf Loeschung negativer Bewertungen"].map((item) => (
                <span key={item} className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3">{item}</span>
              ))}
            </div>
          </div>
          <LeadForm />
        </div>
      </Section>
    </main>
  );
}
