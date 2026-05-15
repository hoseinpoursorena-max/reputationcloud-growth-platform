"use client";

import { useMemo, useState } from "react";
import { Check, Copy, RefreshCw, Sparkles, X } from "lucide-react";

export function AIBriefGenerator({ company = "Beispiel Unternehmen", panel = false }: { company?: string; panel?: boolean }) {
  const [open, setOpen] = useState(panel);
  const [copied, setCopied] = useState(false);
  const [variant, setVariant] = useState(1);
  const [briefType, setBriefType] = useState("Management Brief");

  const prompt = useMemo(() => {
    return `Titel: ReputationCloud ${briefType} - ${company}

Rolle:
Du bist ein strategischer Reputation- und Customer-Experience-Analyst. Analysiere den folgenden ReputationCloud Monatsreport und erstelle einen ${briefType} mit klaren Entscheidungen, Risiken und nächsten Maßnahmen.

Aktuelle Gesamtlage:
- Reputation Score: 82/100, Trend positiv gegenueber dem Vormonat.
- Neue Bewertungen: 34, davon 6 mit kritischen Signalen.
- Kritische Signale konzentrieren sich auf Antwortgeschwindigkeit, Wartezeit und Standort Muenchen Ost.
- Wettbewerberdruck ist hoch, weil Wettbewerber A mehr Bewertungsvolumen und eine hoehere Antwortquote erzielt.

Positive Entwicklungen:
- Mehr positive Rueckmeldungen zur Servicequalitaet und Professionalitaet.
- Standort Berlin Mitte stabilisiert sich mit Score 88/100.
- Bewertungsvolumen steigt um 18 Prozent.

Kritische Themen:
- 3 Themen brauchen kurzfristige Aufmerksamkeit: Antwortquote, wiederkehrende Wartezeit-Kritik, Wettbewerbervorsprung.
- Standort Muenchen Ost liegt bei 68/100 und sollte operativ priorisiert werden.
- Kritische Bewertungen bleiben teilweise zu lange unbeantwortet.

Wettbewerbervergleich:
- Unser Score: 82/100.
- Wettbewerber A: 86/100 und staerkeres Bewertungsvolumen.
- Wettbewerber B: 78/100, aber geringerer Druck.

Risiken mit Prioritaet:
1. Oeffentlich sichtbare Kritik ohne schnelle Antwort.
2. Standortbezogene Vertrauensluecken.
3. Wettbewerber wirkt aktiver und praesenter.

Empfehlungen fuer die naechsten 30 Tage:
- Antwortprozess fuer kritische Bewertungen innerhalb von 24 Stunden verbindlich machen.
- Feedback-Anfragen nach positiven Kontakten systematisch ausloesen.
- Muenchen Ost mit Standortleitung und Service-Team nachfassen.
- Wettbewerber A bei Bewertungsvolumen, Antwortquote und Themenschwerpunkten beobachten.
- Monatliche Massnahmenliste im Management-Meeting pruefen.

Fragen, die du beantworten sollst:
- Welche 3 Massnahmen haben die hoechste Wirkung auf Vertrauen und Conversion?
- Welche Risiken sollten sofort eskaliert werden?
- Welche Muster deuten auf operative Ursachen hin?
- Wie sollte ein Management Summary in 6 Saetzen lauten?
- Welche Antwort- und Feedbackprozesse sollten standardisiert werden?

Erstelle bitte:
1. Eine knappe Management-Zusammenfassung.
2. Eine priorisierte Handlungsliste.
3. Eine Risikoanalyse nach Dringlichkeit.
4. Vorschlaege fuer Antwort- und Feedbackprozesse.
5. Drei Fragen, die das Team intern klaeren sollte.

Brief-Fokus:
${briefType === "Management Brief" ? "- Verdichte die Lage für Geschäftsführung und Standortleitung.\n- Zeige finanzielle und operative Risiken ohne Dramatisierung.\n- Priorisiere Entscheidungen." : ""}
${briefType === "Marketing Brief" ? "- Erkläre, welche Vertrauenssignale Kommunikation, Sichtbarkeit und Positionierung verbessern können.\n- Leite Themen für Website, Review Requests und lokale Präsenz ab.\n- Vergleiche Wettbewerberwirkung." : ""}
${briefType === "Operations Brief" ? "- Übersetze kritische Signale in operative Ursachen, Verantwortlichkeiten und Abläufe.\n- Fokussiere Antwortgeschwindigkeit, Wartezeit, Erreichbarkeit und Service Recovery.\n- Schlage konkrete Prozessänderungen vor." : ""}
${briefType === "Customer Experience Brief" ? "- Analysiere, welche Kontaktpunkte Vertrauen stärken oder brechen.\n- Unterscheide erste Wahrnehmung, Serviceerlebnis und Nachkontakt.\n- Formuliere Verbesserungen aus Kundensicht." : ""}${variant > 1 ? "\n\nHinweis: Formuliere besonders umsetzungsorientiert und mit klarer Verantwortlichkeit." : ""}`;
  }, [company, variant, briefType]);

  async function copyPrompt() {
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  const content = (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-premium">
      <div className="flex items-start justify-between gap-4 border-b border-slate-200 p-5">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-trust-600">KI-Brief Generator</p>
          <h3 className="mt-2 text-2xl font-semibold text-navy-950">Report als KI-Brief aufbereiten</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Erzeugt einen strukturierten deutschen Prompt, der Reportdaten in Lagebild, Risiken, Wettbewerberluecken und Massnahmen uebersetzt.
          </p>
        </div>
        {!panel ? (
          <button onClick={() => setOpen(false)} className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:text-navy-950" aria-label="Schliessen">
            <X className="h-5 w-5" />
          </button>
        ) : null}
      </div>
      <div className="p-5">
        <div className="mb-4 flex flex-wrap gap-2">
          {["Management Brief", "Marketing Brief", "Operations Brief", "Customer Experience Brief"].map((type) => (
            <button
              key={type}
              onClick={() => setBriefType(type)}
              className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                briefType === type ? "border-navy-950 bg-navy-950 text-white" : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
        <pre className="max-h-[54vh] overflow-auto whitespace-pre-wrap rounded-xl bg-navy-950 p-5 text-sm leading-6 text-slate-200">
          {prompt}
        </pre>
        <div className="mt-4 flex flex-wrap gap-3">
          <button onClick={copyPrompt} className="inline-flex items-center gap-2 rounded-lg bg-trust-500 px-4 py-3 text-sm font-semibold text-navy-950 transition hover:bg-trust-600 hover:text-white">
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Kopiert" : "Prompt kopieren"}
          </button>
          <button onClick={() => setVariant((value) => value + 1)} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-3 text-sm font-semibold text-navy-950 transition hover:bg-slate-50">
            <RefreshCw className="h-4 w-4" />
            Neu aufbereiten
          </button>
        </div>
      </div>
    </div>
  );

  if (panel) return content;

  return (
    <>
      <button onClick={() => setOpen(true)} className="inline-flex items-center gap-2 rounded-lg bg-trust-500 px-5 py-3 text-sm font-semibold text-navy-950 shadow-glow transition hover:bg-trust-600 hover:text-white">
        <Sparkles className="h-4 w-4" />
        KI-Brief generieren
      </button>
      {open ? (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-navy-950/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-4xl">{content}</div>
        </div>
      ) : null}
    </>
  );
}
