import { notFound } from "next/navigation";
import { CTAButton, FAQ, JsonLd, KurzErklaert, Section, SectionHeader } from "@/components/ui";
import { CommandCenterMock, IndustrySignalPanel } from "@/components/product";
import { industries } from "@/lib/data";
import { breadcrumbSchema, faqSchema, pageMetadata, serviceSchema } from "@/lib/seo";

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const industry = industries.find((item) => item.slug === slug);
  if (!industry) return {};
  return pageMetadata(industry.title, industry.description, industry.href);
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const industry = industries.find((item) => item.slug === slug);
  if (!industry) notFound();

  const faqs = [
    { question: industry.answerTitle, answer: industry.answer },
    {
      question: `Welche Signale sind für ${industry.title} besonders wichtig?`,
      answer: `Relevant sind vor allem ${industry.signals.slice(0, 4).join(", ")} und der Vergleich mit lokalen Wettbewerbern.`
    },
    {
      question: "Gibt ReputationCloud eine Löschgarantie?",
      answer: "Nein. ReputationCloud arbeitet nicht mit Fake-Bewertungen und gibt keine Löschgarantie. Es geht um frühere Erkennung, bessere Einordnung und strukturierte Reaktion."
    }
  ];

  return (
    <main>
      <JsonLd data={serviceSchema(`ReputationCloud für ${industry.title}`)} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "https://reputationcloud.de" }, { name: "Branchen", url: "https://reputationcloud.de/branchen" }, { name: industry.title, url: `https://reputationcloud.de${industry.href}` }])} />
      <section className="dark-grid bg-navy-950 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-trust-500">{industry.label}</p>
            <h1 className="text-5xl font-semibold tracking-tight">{industry.headline}</h1>
            <p className="mt-5 leading-8 text-slate-300">{industry.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CTAButton href="/reputation-check">Reputation Check anfordern</CTAButton>
              <CTAButton href="/dashboard" variant="secondary">Command Center ansehen</CTAButton>
            </div>
          </div>
          <CommandCenterMock dense />
        </div>
      </section>

      <Section>
        <KurzErklaert title={industry.answerTitle} text={industry.answer} />
      </Section>

      <Section className="bg-white">
        <div className="mx-auto max-w-7xl">
          <IndustrySignalPanel industry={industry} />
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="So hilft ReputationCloud" title="Branchensignale werden zu Management-Fragen." />
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          {[
            ["Früher erkennen", "Wiederkehrende Kritik wird sichtbar, bevor sie den ersten Eindruck dauerhaft prägt."],
            ["Besser einordnen", "Bewertungen werden nach Thema, Standort, Dringlichkeit und Wettbewerberdruck bewertet."],
            ["Schneller reagieren", "Teams erhalten klare Prioritäten, Antwortlogik und Monatsmaßnahmen."]
          ].map(([title, text]) => (
            <div key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-navy-950">{title}</h2>
              <p className="mt-3 leading-7 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-white">
        <SectionHeader eyebrow="FAQ" title={`Häufige Fragen zu ${industry.title}`} />
        <FAQ items={faqs} />
      </Section>
    </main>
  );
}
