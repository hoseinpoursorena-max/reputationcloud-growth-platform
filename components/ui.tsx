import Link from "next/link";
import type { ComponentType, ReactNode } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Image as ImageIcon,
  Menu,
  ShieldAlert,
  Star
} from "lucide-react";
import {
  actions,
  competitors,
  dashboardMetrics,
  industries,
  locations,
  navItems,
  packages,
  productPillars,
  reviews
} from "@/lib/data";

type Icon = ComponentType<{ className?: string }>;

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07111f] shadow-[0_1px_0_rgba(255,255,255,0.04)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 text-white">
          <span className="grid h-9 w-9 place-items-center rounded-lg border border-trust-500/50 bg-trust-500/15 text-sm font-semibold text-trust-500">
            RC
          </span>
          <span className="text-lg font-semibold tracking-wide">ReputationCloud</span>
        </Link>
        <nav className="hidden items-center gap-1 text-sm text-slate-200 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-lg px-3 py-2 transition hover:bg-white/[0.06] hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Link href="/kontakt" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/[0.06] hover:text-white">
            Kontakt
          </Link>
          <CTAButton href="/reputation-check" size="sm">
            Reputation Check
          </CTAButton>
        </div>
        <button className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 text-white lg:hidden" aria-label="Navigation">
          <Menu className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <div className="mb-4 text-xl font-semibold text-white">ReputationCloud</div>
          <p className="max-w-md text-sm leading-6">
            Reputation Intelligence, Review Monitoring, Wettbewerbsvergleich, Alerting und Reporting fuer Unternehmen,
            die Vertrauen als Management-Thema behandeln.
          </p>
        </div>
        <FooterList title="Plattform" links={[["Funktionen", "/funktionen"], ["Dashboard", "/dashboard"], ["Reports", "/reports"], ["Methode", "/methode"]]} />
        <FooterList title="Branchen" links={industries.map((item) => [item.title, item.href])} />
        <FooterList title="Commercial" links={[["Pakete", "/pakete"], ["Enterprise", "/enterprise"], ["Reputation Check", "/reputation-check"], ["Kontakt", "/kontakt"]]} />
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-slate-500">
        © 2026 ReputationCloud. Keine Fake-Bewertungen. Keine Loeschgarantie. Fokus auf Sichtbarkeit, Analyse und Handlung.
      </div>
    </footer>
  );
}

function FooterList({ title, links }: { title: string; links: string[][] }) {
  return (
    <div>
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-white/70">{title}</h3>
      <ul className="space-y-3 text-sm">
        {links.map(([label, href]) => (
          <li key={href}>
            <Link className="transition hover:text-white" href={href}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CTAButton({
  href,
  children,
  variant = "primary",
  size = "md",
  icon = true
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "dark";
  size?: "sm" | "md";
  icon?: boolean;
}) {
  const variants = {
    primary: "bg-trust-500 text-navy-950 hover:bg-trust-600 hover:text-white shadow-glow",
    secondary: "border border-white/15 bg-white/8 text-white hover:bg-white/14",
    dark: "border border-navy-900/10 bg-navy-950 text-white hover:bg-navy-800"
  };
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition ${variants[variant]} ${
        size === "sm" ? "px-4 py-2 text-sm" : "px-5 py-3 text-sm"
      }`}
    >
      {children}
      {icon ? <ArrowRight className="h-4 w-4" /> : null}
    </Link>
  );
}

export function Section({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`px-4 py-20 sm:px-6 lg:px-8 ${className}`}>{children}</section>;
}

export function SectionHeader({
  eyebrow,
  title,
  text,
  light = false
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  light?: boolean;
}) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      {eyebrow ? <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-trust-500">{eyebrow}</p> : null}
      <h2 className={`text-3xl font-semibold tracking-tight sm:text-4xl ${light ? "text-white" : "text-navy-950"}`}>{title}</h2>
      {text ? <p className={`mt-4 text-base leading-7 ${light ? "text-slate-300" : "text-slate-600"}`}>{text}</p> : null}
    </div>
  );
}

export function ImageSlot({ label, dark = false, className = "" }: { label: string; dark?: boolean; className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl border ${
        dark ? "border-white/10 bg-white/[0.04]" : "border-slate-200 bg-slate-50"
      } ${className}`}
    >
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(18,184,155,.18),transparent_42%,rgba(245,184,75,.16))]" />
      <div className="relative flex min-h-56 flex-col items-center justify-center gap-3 p-8 text-center">
        <ImageIcon className={`h-8 w-8 ${dark ? "text-trust-500" : "text-navy-700"}`} />
        <p className={`text-sm font-medium ${dark ? "text-slate-300" : "text-slate-600"}`}>{label}</p>
        <p className={`text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>Replaceable asset zone: /public/images</p>
      </div>
    </div>
  );
}

export function DashboardMock({ compact = false }: { compact?: boolean }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-navy-900 p-4 shadow-premium">
      <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-trust-500">Command Center</p>
          <h3 className="mt-1 text-lg font-semibold text-white">Reputation Lagebild</h3>
        </div>
        <span className="rounded-full bg-signal-400/15 px-3 py-1 text-xs font-semibold text-signal-400">3 Themen heute</span>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {dashboardMetrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </div>
      {!compact ? (
        <div className="mt-4 grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
          <ReviewFeedPreview />
          <CompetitorComparison />
        </div>
      ) : null}
      <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.04] p-4 text-white">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
          <ShieldAlert className="h-4 w-4 text-signal-400" />
          3 Themen brauchen heute Aufmerksamkeit
        </div>
        <div className="grid gap-2 text-sm text-slate-300 md:grid-cols-3">
          <span>Antwortquote faellt in Hamburg.</span>
          <span>Wettbewerber A gewinnt Bewertungsvolumen.</span>
          <span>Muenchen Ost zeigt wiederkehrende Kritik.</span>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ label, value, delta, icon: IconComponent }: { label: string; value: string; delta: string; icon: Icon }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.045] p-4">
      <div className="mb-4 flex items-center justify-between">
        <IconComponent className="h-5 w-5 text-trust-500" />
        <span className="rounded-full bg-white/8 px-2 py-1 text-[11px] text-slate-300">{delta}</span>
      </div>
      <div className="text-2xl font-semibold text-white">{value}</div>
      <div className="mt-1 text-xs text-slate-400">{label}</div>
    </div>
  );
}

export function PillarGrid() {
  return (
    <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2 lg:grid-cols-4">
      {productPillars.map((pillar) => (
        <div key={pillar.title} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <pillar.icon className="mb-5 h-7 w-7 text-trust-600" />
          <h3 className="text-lg font-semibold text-navy-950">{pillar.title}</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">{pillar.text}</p>
        </div>
      ))}
    </div>
  );
}

export function ReviewFeedPreview() {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
      <h3 className="mb-4 font-semibold text-white">Review Feed</h3>
      <div className="space-y-3">
        {reviews.map((review) => (
          <div key={review.text} className="rounded-lg border border-white/10 bg-navy-950/45 p-3">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="text-slate-400">{review.source}</span>
              <span className={review.tone === "kritisch" ? "text-signal-400" : "text-trust-500"}>{review.rating}/5 Sterne</span>
            </div>
            <p className="text-sm leading-5 text-slate-200">{review.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CompetitorComparison({ light = false }: { light?: boolean }) {
  return (
    <div className={`rounded-xl border p-4 ${light ? "border-slate-200 bg-white" : "border-white/10 bg-white/[0.04]"}`}>
      <h3 className={`mb-4 font-semibold ${light ? "text-navy-950" : "text-white"}`}>Competitor Benchmark</h3>
      <div className="space-y-4">
        {competitors.map((competitor) => (
          <div key={competitor.name}>
            <div className={`mb-1 flex justify-between text-sm ${light ? "text-slate-700" : "text-slate-300"}`}>
              <span>{competitor.name}</span>
              <span>{competitor.score}/100</span>
            </div>
            <div className={`h-2 overflow-hidden rounded-full ${light ? "bg-slate-100" : "bg-white/10"}`}>
              <div className="h-full rounded-full bg-trust-500" style={{ width: `${competitor.score}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function IndustryCards() {
  return (
    <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2 lg:grid-cols-4">
      {industries.map((industry) => (
        <Link key={industry.href} href={industry.href} className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-premium">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-trust-600">{industry.label}</p>
          <h3 className="text-xl font-semibold text-navy-950">{industry.title}</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">{industry.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {industry.signals.slice(0, 3).map((signal) => (
              <span key={signal} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">{signal}</span>
            ))}
          </div>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy-950">
            Branche ansehen <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </Link>
      ))}
    </div>
  );
}

export function PackageGrid() {
  return (
    <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-3">
      {packages.map((pkg) => (
        <div
          key={pkg.name}
          className={`rounded-xl border p-7 shadow-sm ${
            pkg.highlight ? "border-trust-500 bg-navy-950 text-white shadow-glow" : "border-slate-200 bg-white text-navy-950"
          }`}
        >
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-2xl font-semibold">{pkg.name}</h3>
            {pkg.highlight ? <span className="rounded-full bg-trust-500 px-3 py-1 text-xs font-semibold text-navy-950">Empfohlen</span> : null}
          </div>
          <p className={pkg.highlight ? "text-slate-300" : "text-slate-600"}>{pkg.description}</p>
          <p className={`mt-4 rounded-lg p-4 text-sm font-semibold leading-6 ${pkg.highlight ? "bg-white/8 text-white" : "bg-slate-50 text-navy-950"}`}>
            {pkg.name === "Standard"
              ? "Endlich sehen, was öffentlich über Ihr Unternehmen sichtbar ist."
              : pkg.name === "Growth"
                ? "Aus Bewertungen und Feedback werden Prozesse, Reports und Maßnahmen."
                : "Reputation wird als Managementsystem über Standorte, Teams und Risiken gesteuert."}
          </p>
          <div className="my-6">
            <div className={pkg.highlight ? "text-sm text-slate-400" : "text-sm text-slate-500"}>{pkg.setup}</div>
            <div className="text-3xl font-semibold">{pkg.price}</div>
          </div>
          <ul className="space-y-3 text-sm">
            {pkg.includes.map((item) => (
              <li key={item} className="flex gap-3">
                <Check className="mt-0.5 h-4 w-4 flex-none text-trust-500" />
                <span className={pkg.highlight ? "text-slate-200" : "text-slate-700"}>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function LeadForm() {
  const input = "rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-trust-500 focus:ring-4 focus:ring-trust-500/10";
  return (
    <form className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-premium md:grid-cols-2">
      {["Name", "Unternehmen", "Website", "E-Mail", "Telefon"].map((label) => (
        <label key={label} className="grid gap-2 text-sm font-medium text-navy-950">
          {label}
          <input className={input} placeholder={label} />
        </label>
      ))}
      <label className="grid gap-2 text-sm font-medium text-navy-950">
        Branche
        <select className={input} defaultValue="">
          <option value="" disabled>Branche waehlen</option>
          <option>Healthcare</option>
          <option>Hotels & Restaurants</option>
          <option>Autohaus & Werkstatt</option>
          <option>Immobilien</option>
          <option>Multi-Location</option>
        </select>
      </label>
      <label className="grid gap-2 text-sm font-medium text-navy-950">
        Anzahl Standorte
        <input className={input} placeholder="z. B. 1, 5, 50+" />
      </label>
      <label className="grid gap-2 text-sm font-medium text-navy-950">
        Hauptproblem
        <select className={input} defaultValue="">
          <option value="" disabled>Herausforderung waehlen</option>
          <option>Negative Bewertungen</option>
          <option>Zu wenige Bewertungen</option>
          <option>Wettbewerber wirken staerker</option>
          <option>Keine zentrale Uebersicht</option>
          <option>Mehrere Standorte im Blick behalten</option>
          <option>Langsame Reaktion auf Feedback</option>
          <option>Anderes</option>
        </select>
      </label>
      <label className="grid gap-2 text-sm font-medium text-navy-950 md:col-span-2">
        Nachricht
        <textarea className={`${input} min-h-32`} placeholder="Was sollen wir im Check besonders beachten?" />
      </label>
      <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-navy-800 md:col-span-2">
        Check anfordern <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}

export function TrendChartCard() {
  const bars = [62, 68, 71, 70, 76, 82];
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="mb-6 text-lg font-semibold text-navy-950">Trendvergleich</h3>
      <div className="flex h-44 items-end gap-3">
        {bars.map((bar, index) => (
          <div key={index} className="flex flex-1 flex-col items-center gap-2">
            <div className="w-full rounded-t-lg bg-trust-500" style={{ height: `${bar}%` }} />
            <span className="text-xs text-slate-500">M{index + 1}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function LocationOverview() {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {locations.map((location) => (
        <div key={location.name} className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-navy-950">{location.name}</h3>
            <span className={location.risk === "hoch" ? "text-sm font-semibold text-signal-500" : "text-sm font-semibold text-trust-600"}>
              {location.score}/100
            </span>
          </div>
          <p className="mt-2 text-sm text-slate-600">Status: {location.status} · Risiko: {location.risk}</p>
        </div>
      ))}
    </div>
  );
}

export function MonthlyActions() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold text-navy-950">Priorisierte Massnahmen</h3>
      <ul className="space-y-3">
        {actions.map((action) => (
          <li key={action} className="flex gap-3 text-sm leading-6 text-slate-700">
            <Check className="mt-1 h-4 w-4 flex-none text-trust-600" />
            {action}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function FAQ({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="mx-auto max-w-4xl divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
      {items.map((item) => (
        <details key={item.question} className="group p-6">
          <summary className="cursor-pointer list-none text-lg font-semibold text-navy-950">{item.question}</summary>
          <p className="mt-3 text-sm leading-6 text-slate-600">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

export function KurzErklaert({ title, text }: { title: string; text: string }) {
  return (
    <div className="mx-auto max-w-4xl rounded-xl border border-trust-500/20 bg-trust-500/8 p-6">
      <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-trust-700">Kurz erklaert</p>
      <h2 className="text-xl font-semibold text-navy-950">{title}</h2>
      <p className="mt-3 leading-7 text-slate-700">{text}</p>
    </div>
  );
}

export function FeatureGrid({ items }: { items: string[] }) {
  return (
    <div className="mx-auto grid max-w-7xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((feature) => (
        <div key={feature} className="rounded-lg border border-slate-200 bg-white p-4 text-sm font-medium text-navy-950">
          {feature}
        </div>
      ))}
    </div>
  );
}

export function ExternalSignal() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center gap-3">
        <ExternalLink className="h-5 w-5 text-trust-600" />
        <h3 className="text-lg font-semibold text-navy-950">Sichtbarkeit wird zum Vertrauenssignal</h3>
      </div>
      <p className="text-sm leading-6 text-slate-600">
        Kunden sehen nicht nur Sterne. Sie sehen Antwortverhalten, Aktualitaet, Plattformpraesenz, Wettbewerberdichte
        und wiederkehrende Themen. ReputationCloud bringt diese Signale in eine steuerbare Struktur.
      </p>
    </div>
  );
}

export function MiniStars({ count = 5 }: { count?: number }) {
  return (
    <span className="inline-flex gap-0.5 text-signal-400">
      {Array.from({ length: count }).map((_, index) => (
        <Star key={index} className="h-4 w-4 fill-current" />
      ))}
    </span>
  );
}
