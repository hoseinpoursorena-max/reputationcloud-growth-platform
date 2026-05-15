import { CTAButton, Section } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Kontakt", "Kontakt zu ReputationCloud fuer Reputation Check, Growth Paket oder Enterprise Beratung.", "/kontakt");

export default function ContactPage() {
  const input = "rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-trust-500 focus:ring-4 focus:ring-trust-500/10";
  return (
    <main>
      <section className="bg-navy-950 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-trust-500">Kontakt</p>
          <h1 className="text-5xl font-semibold tracking-tight">Lassen Sie uns ueber Reputation als Wachstumssystem sprechen.</h1>
          <p className="mt-5 leading-8 text-slate-300">
            Fuer Reputation Check, Pakete, Enterprise Planung oder technische Handoff-Gespraeche.
          </p>
        </div>
      </section>
      <Section>
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <div className="rounded-2xl bg-navy-950 p-7 text-white">
            <h2 className="text-2xl font-semibold">Passende Gespraechsanlaesse</h2>
            <ul className="mt-6 space-y-4 text-sm leading-6 text-slate-300">
              <li>Sie moechten einen kostenlosen Reputation Check.</li>
              <li>Sie brauchen eine Growth-Struktur fuer Feedback und Reviews.</li>
              <li>Sie planen Multi-Location Reporting oder Enterprise Logik.</li>
              <li>Sie wollen die Plattform technisch weiterentwickeln.</li>
            </ul>
            <div className="mt-8"><CTAButton href="/reputation-check">Zum Reputation Check</CTAButton></div>
          </div>
          <form className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-premium md:grid-cols-2">
            {["Name", "Unternehmen", "E-Mail", "Telefon"].map((label) => (
              <label key={label} className="grid gap-2 text-sm font-medium text-navy-950">
                {label}
                <input className={input} placeholder={label} />
              </label>
            ))}
            <label className="grid gap-2 text-sm font-medium text-navy-950 md:col-span-2">
              Anliegen
              <select className={input} defaultValue="">
                <option value="" disabled>Anliegen waehlen</option>
                <option>Reputation Check</option>
                <option>Standard / Growth Paket</option>
                <option>Enterprise Beratung</option>
                <option>Technischer Handoff</option>
              </select>
            </label>
            <label className="grid gap-2 text-sm font-medium text-navy-950 md:col-span-2">
              Nachricht
              <textarea className={`${input} min-h-36`} placeholder="Worum geht es?" />
            </label>
            <button className="rounded-lg bg-navy-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-navy-800 md:col-span-2">
              Anfrage senden
            </button>
          </form>
        </div>
      </Section>
    </main>
  );
}

