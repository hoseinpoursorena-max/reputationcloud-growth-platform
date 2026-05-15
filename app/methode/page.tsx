import { JsonLd, Section, SectionHeader } from "@/components/ui";
import { processSteps } from "@/lib/data";
import { pageMetadata, serviceSchema } from "@/lib/seo";

export const metadata = pageMetadata("Methode", "Die ReputationCloud Methode: Monitor, Understand, Prioritize, Respond, Improve, Report.", "/methode");

export default function MethodPage() {
  return (
    <main>
      <JsonLd data={serviceSchema("ReputationCloud Methode")} />
      <section className="bg-navy-950 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-trust-500">Methode</p>
          <h1 className="text-5xl font-semibold tracking-tight">Von oeffentlichen Signalen zu steuerbarer Reputation.</h1>
        </div>
      </section>
      <Section>
        <SectionHeader eyebrow="Ablauf" title="Monitor. Understand. Prioritize. Respond. Improve. Report." />
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step) => (
            <div key={step.title} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <step.icon className="mb-5 h-7 w-7 text-trust-600" />
              <h2 className="text-xl font-semibold text-navy-950">{step.title}</h2>
              <p className="mt-3 leading-7 text-slate-600">{step.text}</p>
            </div>
          ))}
        </div>
      </Section>
    </main>
  );
}

