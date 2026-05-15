import { notFound } from "next/navigation";
import { CTAButton, ImageSlot, JsonLd, KurzErklaert, Section } from "@/components/ui";
import { industries } from "@/lib/data";
import { pageMetadata, serviceSchema } from "@/lib/seo";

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

  return (
    <main>
      <JsonLd data={serviceSchema(`ReputationCloud fuer ${industry.title}`)} />
      <section className="bg-navy-950 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-trust-500">{industry.label}</p>
            <h1 className="text-5xl font-semibold tracking-tight">{industry.headline}</h1>
            <p className="mt-5 leading-8 text-slate-300">{industry.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CTAButton href="/reputation-check">Reputation Check anfordern</CTAButton>
              <CTAButton href="/dashboard" variant="secondary">Dashboard ansehen</CTAButton>
            </div>
          </div>
          <ImageSlot label={`${industry.title} hero image / customer context`} dark className="min-h-96" />
        </div>
      </section>
      <Section>
        <KurzErklaert title={`${industry.title} Reputation Intelligence`} text={industry.accent} />
      </Section>
      <Section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-4">
          {industry.signals.map((signal) => (
            <div key={signal} className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="text-lg font-semibold text-navy-950">{signal}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Dieses Signal wird beobachtbar, vergleichbar und in konkrete naechste Schritte uebersetzt.
              </p>
            </div>
          ))}
        </div>
      </Section>
      <Section>
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-3">
          <ImageSlot label={`${industry.title} report visual`} />
          <ImageSlot label={`${industry.title} product screenshot`} />
          <ImageSlot label={`${industry.title} case study asset`} />
        </div>
      </Section>
    </main>
  );
}

