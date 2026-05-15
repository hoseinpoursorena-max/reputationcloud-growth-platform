import Link from "next/link";
import { AlertTriangle, ArrowRight, BarChart3, CheckCircle2, CircleDot, ClipboardList, Gauge, Layers3, LineChart, MapPinned, MessageSquareWarning, Radar, Sparkles, Target, Users } from "lucide-react";
import { siBookingdotcom, siFacebook, siGoogle, siInstagram, siKununu, siTiktok, siTripadvisor, siTrustpilot, siX, siYelp, siYoutube } from "simple-icons";
import { actionBoard, commandMetrics, competitorIntelligence, featureSystemSteps, locationRisks, reportBlocks, signalFeed } from "@/lib/data";
import { AIBriefGenerator } from "./AIBriefGenerator";
import { BrandLogoBadge } from "./BrandLogoBadge";

function riskClasses(risk: string) {
  if (risk === "urgent" || risk === "critical" || risk === "hoch") return "border-red-300 bg-red-50 text-red-700";
  if (risk === "observe" || risk === "warning" || risk === "mittel") return "border-signal-400/50 bg-signal-400/10 text-signal-500";
  return "border-trust-500/30 bg-trust-500/10 text-trust-700";
}

export function CommandCenterMock({ dense = false }: { dense?: boolean }) {
  const heroMetrics = [
    { label: "Reputation Score", value: "82/100", status: "stable", tone: "stable" },
    { label: "Risk Level", value: "mittel", status: "observe", tone: "warning" },
    { label: "Competitor Gap", value: "-4", status: "gap", tone: "critical" },
    { label: "Response Health", value: "68%", status: "watch", tone: "warning" }
  ];
  const heroSignals = [
    { source: "Google", topic: "Wartezeit", urgency: "hoch", action: "Heute antworten" },
    { source: "Booking", topic: "Servicequalität", urgency: "niedrig", action: "Positives Muster markieren" },
    { source: "Internal Feedback", topic: "Telefonische Erreichbarkeit", urgency: "hoch", action: "Ursache prüfen" }
  ];
  const heroActions = [
    "Kritische Google-Bewertung beantworten",
    "Standort München Ost prüfen",
    "Antwortprozess für Wartezeit-Kritik definieren"
  ];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#081525] p-5 shadow-[0_28px_80px_rgba(0,0,0,.28)]">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-trust-500">Reputation Command Center</p>
          <h2 className="mt-1 text-xl font-semibold text-white">Management-Lagebild, heute 09:30</h2>
        </div>
        <span className="text-sm font-medium text-slate-400">Executive Preview</span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {heroMetrics.map((metric) => (
          <div key={metric.label} className="rounded-xl bg-white/[0.055] p-4 ring-1 ring-white/10">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-slate-400">{metric.label}</span>
              <span className={`text-xs font-semibold ${metric.tone === "stable" ? "text-trust-500" : metric.tone === "critical" ? "text-red-300" : "text-signal-400"}`}>
                {metric.status}
              </span>
            </div>
            <div className="mt-3 text-2xl font-semibold text-white">{metric.value}</div>
          </div>
        ))}
      </div>

      <div className={`mt-4 grid gap-4 ${dense ? "lg:grid-cols-2" : "lg:grid-cols-[1.15fr_.85fr]"}`}>
        <div className="rounded-xl bg-white/[0.055] p-4 ring-1 ring-white/10">
          <div className="mb-4">
            <h3 className="font-semibold text-white">Signal Feed</h3>
          </div>
          <div className="space-y-3">
            {heroSignals.map((signal) => (
              <div key={`${signal.source}-${signal.topic}`} className="grid gap-2 rounded-lg bg-[#0b1b2f] p-3 md:grid-cols-[.9fr_1fr_.7fr_1.1fr]">
                <span className="text-sm font-medium text-white">{signal.source}</span>
                <span className="text-sm text-slate-300">{signal.topic}</span>
                <span className={`text-xs font-semibold ${signal.urgency === "hoch" ? "text-red-300" : "text-trust-500"}`}>
                  {signal.urgency}
                </span>
                <span className="text-sm text-slate-400">{signal.action}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-white/[0.055] p-4 ring-1 ring-white/10">
          <h3 className="mb-4 font-semibold text-white">Next Best Actions</h3>
          <ul className="space-y-3 text-sm text-slate-300">
            {heroActions.map((item) => (
              <li key={item} className="flex gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-trust-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {!dense ? (
        <div className="mt-4 rounded-xl bg-trust-500/10 p-4 ring-1 ring-trust-500/20">
          <p className="text-sm font-semibold text-white">Management Summary</p>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Die größten Risiken liegen nicht in der Gesamtbewertung, sondern in wiederkehrender Kritik zu Antwortgeschwindigkeit und Wartezeit.
          </p>
        </div>
      ) : (
        <div className="mt-4 rounded-xl bg-trust-500/10 p-4 ring-1 ring-trust-500/20">
          <p className="text-sm leading-6 text-slate-300">
            Die größten Risiken liegen in wiederkehrender Kritik zu Antwortgeschwindigkeit und Wartezeit.
          </p>
        </div>
      )}
    </div>
  );
}

export function ThreeStepExplanation() {
  const steps = [
    ["Sehen", "Bewertungen, Feedback, Portale, Wettbewerber und Standorte werden zentral sichtbar.", Radar],
    ["Verstehen", "Kritische Muster, Vertrauenslücken und Wettbewerbervorteile werden eingeordnet.", BarChart3],
    ["Handeln", "Reports, Alerts und Maßnahmenlisten zeigen, was als Nächstes wichtig ist.", ClipboardList]
  ] as const;
  return (
    <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
      {steps.map(([title, text, Icon], index) => (
        <div key={title} className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
          <div className="absolute right-5 top-5 text-6xl font-semibold text-slate-100">0{index + 1}</div>
          <Icon className="mb-6 h-8 w-8 text-trust-600" />
          <h2 className="text-2xl font-semibold text-navy-950">{title}</h2>
          <p className="mt-3 leading-7 text-slate-600">{text}</p>
        </div>
      ))}
    </div>
  );
}

export function MonitoringSourcesSection({ compact = false }: { compact?: boolean }) {
  const groups = [
    {
      title: "Reviews & Local Search",
      sources: [
        { name: "Google", category: "Search Signal", iconData: siGoogle },
        { name: "Google Business Profile", category: "Local Presence", iconData: siGoogle },
        { name: "Google Reviews", category: "Review Source", iconData: siGoogle },
        { name: "Yelp", category: "Review Source", iconData: siYelp },
        { name: "Trustpilot", category: "Review Source", iconData: siTrustpilot },
        { name: "ProvenExpert", category: "Review Portal" }
      ]
    },
    {
      title: "Social Media",
      sources: [
        { name: "Facebook", category: "Social Signal", iconData: siFacebook },
        { name: "Instagram", category: "Social Signal", iconData: siInstagram },
        { name: "TikTok", category: "Social Signal", iconData: siTiktok },
        { name: "X", category: "Social Signal", iconData: siX },
        { name: "YouTube", category: "Video Signal", iconData: siYoutube }
      ]
    },
    {
      title: "Travel, Commerce & Industry Platforms",
      sources: [
        { name: "TripAdvisor", category: "Travel Review", iconData: siTripadvisor },
        { name: "Booking.com", category: "Travel Review", iconData: siBookingdotcom },
        { name: "Amazon", category: "Commerce Signal" },
        { name: "Jameda", category: "Healthcare Portal" },
        { name: "Kununu", category: "Employer Reputation", iconData: siKununu }
      ]
    },
    {
      title: "Market & Feedback Signals",
      sources: [
        { name: "News / Presse", category: "Market Signal" },
        { name: "Blogs", category: "Web Signal" },
        { name: "Branchenportale", category: "Industry Signal" },
        { name: "Internal Feedback", category: "Customer Signal" },
        { name: "Surveys", category: "Feedback Source" }
      ]
    }
  ];

  return (
    <div className="mx-auto max-w-7xl">
      <div className={`${compact ? "mb-8" : "mb-10"} max-w-4xl`}>
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-trust-600">Monitoring-Quellen</p>
        <h2 className={`${compact ? "text-3xl" : "text-4xl"} font-semibold tracking-tight text-navy-950`}>
          ReputationCloud beobachtet die Orte, an denen Vertrauen entsteht oder bricht.
        </h2>
        <p className="mt-4 leading-8 text-slate-600">
          Bewertungen, Social Media, Suchergebnisse, Branchenportale, Presse und Feedbackquellen werden zu einem gemeinsamen Lagebild zusammengeführt.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-4">
        {groups.map((group) => (
          <div key={group.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm">
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-navy-950">{group.title}</h3>
            <div className="mt-4 grid gap-3">
              {group.sources.map((source) => (
                <BrandLogoBadge key={source.name} {...source} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[.9fr_1.1fr]">
        <p className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-600">
          Welche Quellen angebunden oder beobachtet werden, hängt vom Paket, der Branche und dem individuellen Setup ab.
        </p>
        <p className="rounded-xl border border-trust-500/20 bg-trust-500/10 p-4 text-sm font-medium leading-6 text-navy-950">
          Der Wert entsteht nicht nur durch das Sammeln der Signale. Entscheidend ist, dass ReputationCloud Muster, Risiken, Wettbewerberdruck und nächste Maßnahmen daraus ableitet.
        </p>
      </div>
    </div>
  );
}

export function DifferentiatorGrid() {
  const items = [
    ["Nicht nur Monitoring", "ReputationCloud zeigt nicht nur neue Bewertungen, sondern welche Signale Umsatz, Vertrauen und Risiko beeinflussen.", Layers3],
    ["Nicht nur Antworten", "Antworten sind wichtig, aber das System erkennt Muster, Ursachen und Eskalationsbedarf dahinter.", MessageSquareWarning],
    ["Nicht nur Reports", "Reports werden in Management Summary, Prioritäten und KI-Briefs übersetzt.", LineChart],
    ["Nicht nur Dashboard", "Das Lagebild verbindet Signale, Kontext, Wettbewerberdruck und konkrete Aktionen.", Target]
  ] as const;
  return (
    <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2 lg:grid-cols-4">
      {items.map(([title, text, Icon]) => (
        <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.045] p-6">
          <Icon className="mb-5 h-7 w-7 text-trust-500" />
          <h3 className="text-xl font-semibold text-white">{title}</h3>
          <p className="mt-3 text-sm leading-6 text-slate-300">{text}</p>
        </div>
      ))}
    </div>
  );
}

export function PillarStoryGrid() {
  const pillars = [
    ["Reputation Lagebild", "Ein zentraler Blick auf Bewertungen, Plattformen, Feedback, Standorte und Management-Relevanz.", Gauge],
    ["Wettbewerberdruck", "Erkennen, wo Wettbewerber stärker wirken: Volumen, Antworttempo, Themen und lokale Sichtbarkeit.", Users],
    ["Risiko-Frühwarnung", "Kritische Muster werden priorisiert, bevor sie die öffentliche Wahrnehmung dauerhaft prägen.", AlertTriangle],
    ["Maßnahmen & KI-Brief", "Reports werden in Aufgaben, Empfehlungen und strukturierte KI-Briefs übersetzt.", Sparkles]
  ] as const;
  return (
    <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-4">
      {pillars.map(([title, text, Icon]) => (
        <div key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <Icon className="mb-5 h-8 w-8 text-trust-600" />
          <h3 className="text-xl font-semibold text-navy-950">{title}</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
        </div>
      ))}
    </div>
  );
}

export function SignalFeedTable() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-navy-950">Signal Feed</h2>
      <p className="mt-2 text-sm text-slate-600">Jedes Signal erhält Quelle, Thema, Dringlichkeit und vorgeschlagene Aktion.</p>
      <div className="mt-6 overflow-hidden rounded-xl border border-slate-200">
        {signalFeed.map((signal) => (
          <div key={`${signal.source}-${signal.topic}`} className="grid gap-3 border-b border-slate-200 p-4 last:border-b-0 md:grid-cols-[.8fr_.8fr_.7fr_1.4fr]">
            <span className="font-semibold text-navy-950">{signal.source}</span>
            <span className="text-slate-700">{signal.topic}</span>
            <span className={`w-fit rounded-full border px-2 py-1 text-xs font-semibold ${riskClasses(signal.urgency === "hoch" ? "urgent" : signal.urgency === "mittel" ? "observe" : "stable")}`}>{signal.urgency}</span>
            <span className="text-sm leading-6 text-slate-600">{signal.action}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CompetitorIntelTable() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-navy-950">Competitor Intelligence</h2>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="text-xs uppercase tracking-[0.14em] text-slate-500">
            <tr>
              <th className="border-b border-slate-200 py-3">Profil</th>
              <th className="border-b border-slate-200 py-3">Score</th>
              <th className="border-b border-slate-200 py-3">Volumen</th>
              <th className="border-b border-slate-200 py-3">Antworttempo</th>
              <th className="border-b border-slate-200 py-3">Vorteil</th>
            </tr>
          </thead>
          <tbody>
            {competitorIntelligence.map((row) => (
              <tr key={row.name}>
                <td className="border-b border-slate-100 py-4 font-semibold text-navy-950">{row.name}</td>
                <td className="border-b border-slate-100 py-4">{row.score}/100</td>
                <td className="border-b border-slate-100 py-4">{row.volume}</td>
                <td className="border-b border-slate-100 py-4">{row.response}</td>
                <td className="border-b border-slate-100 py-4 text-slate-600">{row.advantage}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function LocationRiskMatrix() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-navy-950">Location Risk Matrix</h2>
          <p className="mt-2 text-sm text-slate-600">Grün: stabil. Gelb: beobachten. Rot: dringend.</p>
        </div>
        <div className="flex gap-2 text-xs">
          <span className="rounded-full bg-trust-500/10 px-3 py-1 text-trust-700">stable</span>
          <span className="rounded-full bg-signal-400/10 px-3 py-1 text-signal-500">observe</span>
          <span className="rounded-full bg-red-50 px-3 py-1 text-red-700">urgent</span>
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {locationRisks.map((location) => (
          <div key={location.name} className={`rounded-xl border p-4 ${riskClasses(location.risk)}`}>
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">{location.name}</h3>
              <span className="font-semibold">{location.score}/100</span>
            </div>
            <p className="mt-3 text-sm leading-6">{location.issue}</p>
            <p className="mt-3 border-t border-current/15 pt-3 text-xs font-semibold">{location.action}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ActionBoard() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {actionBoard.map((column) => (
        <div key={column.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-navy-950">{column.title}</h2>
          <ul className="mt-5 space-y-3">
            {column.items.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700">
                <CircleDot className="mt-1 h-4 w-4 flex-none text-trust-600" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function ReportInsightGrid() {
  const groups = [
    ["Was hat sich verbessert?", reportBlocks.positives, "trust"],
    ["Was ist kritisch?", reportBlocks.critical, "warning"],
    ["Wo sind Wettbewerber stärker?", reportBlocks.competitor, "critical"],
    ["Welche Maßnahmen haben Priorität?", reportBlocks.priorities, "trust"]
  ] as const;
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {groups.map(([title, items, tone]) => (
        <div key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-navy-950">{title}</h2>
          <ul className="mt-5 space-y-3">
            {items.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700">
                <span className={`mt-2 h-2 w-2 flex-none rounded-full ${tone === "warning" ? "bg-signal-400" : tone === "critical" ? "bg-red-500" : "bg-trust-500"}`} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function MonthlyScoreMovement() {
  const values = [74, 76, 75, 79, 78, 82];
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-semibold text-navy-950">Monthly Score Movement</h2>
          <p className="mt-2 text-sm text-slate-600">Score steigt, Risiko bleibt wegen Standortthemen relevant.</p>
        </div>
        <span className="rounded-full bg-trust-500/10 px-3 py-1 text-sm font-semibold text-trust-700">+4</span>
      </div>
      <div className="mt-8 flex h-44 items-end gap-3">
        {values.map((value, index) => (
          <div key={index} className="flex flex-1 flex-col items-center gap-2">
            <div className="w-full rounded-t-xl bg-gradient-to-t from-trust-700 to-trust-500" style={{ height: `${value}%` }} />
            <span className="text-xs text-slate-500">M{index + 1}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FeatureSystemSteps() {
  return (
    <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2 lg:grid-cols-3">
      {featureSystemSteps.map((step, index) => (
        <div key={step.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg bg-navy-950 text-sm font-semibold text-white">{index + 1}</div>
          <h2 className="text-xl font-semibold text-navy-950">{step.title}</h2>
          <p className="mt-3 leading-7 text-slate-600">{step.text}</p>
          <p className="mt-4 rounded-lg bg-slate-50 p-4 text-sm leading-6 text-slate-600">{step.detail}</p>
        </div>
      ))}
    </div>
  );
}

export function IndustrySignalPanel({ industry }: { industry: { signals: string[]; pains?: string[]; scenario?: string } }) {
  return (
    <div className="grid gap-5 lg:grid-cols-[.95fr_1.05fr]">
      <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
        <h2 className="text-2xl font-semibold text-navy-950">Typische Vertrauenssignale</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {industry.signals.map((signal) => (
            <div key={signal} className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm font-semibold text-navy-950">{signal}</div>
          ))}
        </div>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-navy-950 p-7 text-white shadow-premium">
        <h2 className="text-2xl font-semibold">Branchenszenario</h2>
        <p className="mt-4 leading-8 text-slate-300">{industry.scenario}</p>
        <div className="mt-6 space-y-3">
          {(industry.pains ?? []).map((pain) => (
            <div key={pain} className="rounded-lg border border-white/10 bg-white/[0.04] p-3 text-sm text-slate-300">{pain}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ReportBriefProductBlock() {
  return (
    <div className="grid gap-6 lg:grid-cols-[.78fr_1.22fr]">
      <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-trust-600">Warum nützlich?</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy-950">Reports bleiben liegen, wenn sie nicht in Entscheidungen übersetzt werden.</h2>
        <p className="mt-5 leading-8 text-slate-600">
          Der KI-Brief macht aus Reportdaten einen klaren Analyseauftrag für Management, Marketing, Operations oder Customer Experience. So wird ein Monatsreport nicht nur gelesen, sondern weiterverarbeitet.
        </p>
        <Link href="/pakete" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-950">
          Pakete mit KI-Brief ansehen <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <AIBriefGenerator company="ReputationCloud Demo GmbH" panel />
    </div>
  );
}
