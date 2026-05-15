import {
  Activity,
  AlertTriangle,
  BarChart3,
  Bell,
  Building2,
  ClipboardCheck,
  FileText,
  LineChart,
  MapPinned,
  MessageSquare,
  Radar,
  ShieldCheck,
  Sparkles,
  Star,
  Users
} from "lucide-react";

export const site = {
  name: "ReputationCloud",
  url: "https://reputationcloud.de",
  description:
    "ReputationCloud ist ein Reputation Intelligence, Review Monitoring, Competitor Benchmarking, Alerting und Reporting System fuer vertrauenssensitive Unternehmen."
};

export const navItems = [
  { href: "/funktionen", label: "Funktionen" },
  { href: "/branchen", label: "Branchen" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/reports", label: "Reports" },
  { href: "/pakete", label: "Pakete" },
  { href: "/enterprise", label: "Enterprise" }
];

export const productPillars = [
  {
    title: "Monitoring",
    text: "Bewertungen, Portale, Feedback und lokale Sichtbarkeit werden in einer Lageansicht gebuendelt.",
    icon: Radar
  },
  {
    title: "Benchmarking",
    text: "Wettbewerberdruck, Bewertungsdynamik und Sichtbarkeitsluecken werden vergleichbar.",
    icon: BarChart3
  },
  {
    title: "Alerting",
    text: "Kritische Signale werden priorisiert, bevor einzelne Bewertungen zu operativen Risiken werden.",
    icon: Bell
  },
  {
    title: "Reporting",
    text: "Management Reports uebersetzen Reputation in klare Lagebilder, Empfehlungen und naechste Schritte.",
    icon: FileText
  }
];

export const features = [
  "Review Monitoring",
  "Portal- und Plattformanalyse",
  "Competitor Gap View",
  "Survey- und Feedback Management",
  "Sentiment- und Signalueberwachung",
  "Email-, SMS- und Alert-Konzept",
  "Reputation Reporting",
  "Enterprise Custom Logic",
  "Reputation Score",
  "Multi-Location Cockpit",
  "Critical Alert Center",
  "Response Workflow Support",
  "Feedback Request Templates",
  "Management Empfehlungen",
  "KI-ready Report Interpretation",
  "Local Presence Konzept",
  "Trendvergleich ueber Zeit",
  "Monatliche Action Checklist",
  "Rollenbasierte Szenarien",
  "Branchenspezifische Monitoring-Logik"
];

export const industries = [
  {
    slug: "healthcare",
    href: "/branchen/healthcare",
    title: "Healthcare",
    label: "Praxen, Kliniken, Dentisten",
    headline: "Patienten entscheiden Vertrauen oft vor dem ersten Termin.",
    description:
      "ReputationCloud zeigt Praxen, Kliniken und medizinischen Einrichtungen, wie sie online wahrgenommen werden, wo Kritik Vertrauen belastet und welche Signale Patienten vor der Kontaktaufnahme sehen.",
    signals: ["Patientenvertrauen", "Terminbereitschaft", "Wartezeit-Kritik", "Praxiswahrnehmung", "Bewertungsprofil", "Standortvergleich"],
    pains: [
      "Negative Bewertungen zu Wartezeiten und telefonischer Erreichbarkeit",
      "Beschwerden über Empfang, Kommunikation oder unklare Abläufe",
      "Schwächeres Bewertungsprofil als nahe Praxen oder Kliniken",
      "Mehrere Ärzte, Abteilungen oder Standorte ohne einheitliches Lagebild"
    ],
    scenario:
      "Eine Praxis hat gute medizinische Qualität, aber wiederkehrende Kritik zu Wartezeiten und telefonischer Erreichbarkeit. ReputationCloud zeigt, dass nicht die Behandlung, sondern der erste Kontakt das Vertrauen belastet.",
    answerTitle: "Was bringt ReputationCloud für Praxen und Kliniken?",
    answer:
      "ReputationCloud hilft medizinischen Einrichtungen, Patientenbewertungen, Wartezeit-Kritik, Vertrauenssignale und Wettbewerberwahrnehmung früher zu erkennen und strukturiert darauf zu reagieren.",
    accent: "Patienten vergleichen Sicherheit, Kompetenz und Auftreten lange bevor sie anrufen."
  },
  {
    slug: "hotels-restaurants",
    href: "/branchen/hotels-restaurants",
    title: "Hotels & Restaurants",
    label: "Hospitality, Food, Guest Experience",
    headline: "Buchungen beginnen oft mit Bewertungen.",
    description:
      "ReputationCloud hilft Hotels und Restaurants, Gästefeedback, Bewertungsplattformen, Servicekritik und Wettbewerberwahrnehmung schneller zu verstehen und gezielter zu reagieren.",
    signals: ["Buchungen", "Reservierungen", "Service Recovery", "Sauberkeit", "Food Quality", "Personal-Freundlichkeit"],
    pains: [
      "Druck durch Google, Booking, TripAdvisor und lokale Plattformen",
      "Öffentliche Gästebeschwerden zu Service, Wartezeit oder Sauberkeit",
      "Zu langsame Reaktion auf negative Bewertungen",
      "Lokale Wettbewerber wirken aktueller, aktiver oder vertrauenswürdiger"
    ],
    scenario:
      "Ein Restaurant bekommt viele gute Bewertungen, verliert aber Vertrauen durch wiederkehrende Kritik zu Wartezeiten und Service. ReputationCloud macht sichtbar, welches Thema wirklich schadet.",
    answerTitle: "Warum ist Reputation Management für Hotels und Restaurants wichtig?",
    answer:
      "Weil Gäste Buchungen und Reservierungen oft anhand öffentlicher Bewertungen, Serviceerfahrungen und Plattformwahrnehmung entscheiden.",
    accent: "Scattered Feedback wird zu einem klaren Lagebild für Betrieb, Service und Management."
  },
  {
    slug: "autohaus-werkstatt",
    href: "/branchen/autohaus-werkstatt",
    title: "Autohaus & Werkstatt",
    label: "Dealer, Werkstatt, Service",
    headline: "Vertrauen entsteht, bevor Kunden Ihr Autohaus oder Ihre Werkstatt betreten.",
    description:
      "ReputationCloud zeigt Autohäusern und Werkstätten, wie Kunden Servicequalität, Preisgefühl, Kommunikation und lokale Wettbewerber online wahrnehmen.",
    signals: ["Werkstattvertrauen", "Servicequalität", "Preisgefühl", "Terminverlässlichkeit", "Serviceberater-Kommunikation", "Lokaler Vergleich"],
    pains: [
      "Google Bewertungen prägen den ersten Eindruck vor Termin oder Probefahrt",
      "Beschwerden über Preisgefühl, Wartezeit oder Rückmeldung bleiben sichtbar",
      "Service und Verkauf werden online oft gemeinsam wahrgenommen",
      "Nahe Wettbewerber gewinnen Vertrauen durch bessere Antwort- und Bewertungsdynamik"
    ],
    scenario:
      "Ein Autohaus investiert in Servicequalität, aber online dominieren alte Beschwerden zu Kommunikation und Wartezeit. ReputationCloud zeigt, welche Signale den ersten Eindruck belasten.",
    answerTitle: "Was bringt ReputationCloud für Autohäuser und Werkstätten?",
    answer:
      "Es macht sichtbar, wie Kunden Service, Kommunikation, Preisgefühl und lokale Wettbewerber online wahrnehmen.",
    accent: "Einzelne schlechte Serviceerfahrungen können lokale Nachfrage direkt verschieben."
  },
  {
    slug: "immobilien",
    href: "/branchen/immobilien",
    title: "Immobilien",
    label: "Makler, Agenturen, Property",
    headline: "Bei Immobilienentscheidungen beginnt Vertrauen lange vor dem ersten Gespräch.",
    description:
      "ReputationCloud hilft Immobilienunternehmen, Maklern und Agenturen, öffentliche Wahrnehmung, Bewertungen und lokale Vertrauenssignale besser zu verstehen.",
    signals: ["High-Value Trust", "Lokale Glaubwürdigkeit", "Professionalität", "Kommunikation", "Verlässlichkeit", "Anfragevertrauen"],
    pains: [
      "Kunden prüfen Glaubwürdigkeit vor dem ersten Kontakt",
      "Wenige oder veraltete Bewertungen schwächen den professionellen Eindruck",
      "Kommunikationskritik kann Verkäufer und Käufer verunsichern",
      "Wettbewerber wirken lokaler, sichtbarer oder vertrauenswürdiger"
    ],
    scenario:
      "Ein Makler wirkt fachlich stark, aber online fehlen aktuelle Vertrauenssignale. Wettbewerber mit klareren Bewertungen und besserer Sichtbarkeit bekommen eher die Anfrage.",
    answerTitle: "Warum zählt Reputation im Immobilienmarkt?",
    answer:
      "Weil Kunden bei hohen finanziellen Entscheidungen Vertrauen, Professionalität und lokale Glaubwürdigkeit vor dem ersten Kontakt prüfen.",
    accent: "Reputation ist oft der stille Faktor zwischen Anfrage und Absprung."
  }
];

export const commandMetrics = [
  { label: "Reputation Score", value: "82/100", context: "+4 Punkte, aber zwei Standorte ziehen nach unten", level: "stabil" },
  { label: "Risk Level", value: "mittel", context: "3 kritische Signale brauchen Management-Aufmerksamkeit", level: "warning" },
  { label: "Competitor Gap", value: "-4", context: "Wettbewerber A wirkt aktiver und reagiert schneller", level: "critical" },
  { label: "Response Health", value: "68%", context: "Antworttempo fällt unter den Zielwert", level: "warning" }
];

export const signalFeed = [
  { source: "Google", sentiment: "kritisch", topic: "Wartezeit", urgency: "hoch", action: "Heute antworten und Standortleitung informieren" },
  { source: "Booking", sentiment: "positiv", topic: "Servicequalität", urgency: "niedrig", action: "Thema als positives Muster im Report markieren" },
  { source: "Portal", sentiment: "neutral", topic: "Kommunikation", urgency: "mittel", action: "Antwortvorlage prüfen und Rückfrage stellen" },
  { source: "Internal Feedback", sentiment: "kritisch", topic: "Telefonische Erreichbarkeit", urgency: "hoch", action: "Ursache mit Operations klären" },
  { source: "Social Mention", sentiment: "neutral", topic: "Preisgefühl", urgency: "mittel", action: "Wettbewerbervergleich ergänzen" }
];

export const competitorIntelligence = [
  { name: "Ihr Unternehmen", score: 82, volume: 34, response: "68%", praise: "Professionalität", criticism: "Wartezeit", advantage: "Starke Servicequalität" },
  { name: "Wettbewerber A", score: 86, volume: 51, response: "91%", praise: "Schnelle Antwort", criticism: "Preis", advantage: "Mehr Aktualität und höhere Antwortquote" },
  { name: "Wettbewerber B", score: 78, volume: 29, response: "54%", praise: "Freundlichkeit", criticism: "Organisation", advantage: "Geringerer Druck" }
];

export const locationRisks = [
  { name: "Berlin Mitte", score: 88, risk: "stable", issue: "stabile Service-Signale", action: "Positive Themen in Review Requests nutzen" },
  { name: "Hamburg Nord", score: 74, risk: "observe", issue: "Antwortquote fällt", action: "Antwortprozess diese Woche prüfen" },
  { name: "München Ost", score: 68, risk: "urgent", issue: "Wartezeit-Kritik wiederholt sich", action: "Standortgespräch und Recovery-Plan" },
  { name: "Köln Zentrum", score: 84, risk: "stable", issue: "gutes Bewertungsprofil", action: "Benchmark als internes Beispiel nutzen" },
  { name: "Frankfurt West", score: 72, risk: "observe", issue: "Kommunikation uneinheitlich", action: "Antwortvorlagen und Empfangsprozess prüfen" },
  { name: "Stuttgart Süd", score: 64, risk: "urgent", issue: "kritische Servicekommentare", action: "Management-Eskalation auslösen" }
];

export const actionBoard = [
  {
    title: "Jetzt reagieren",
    items: [
      "Kritische Google-Bewertung zu Wartezeit beantworten",
      "München Ost mit Standortleitung eskalieren",
      "Beschwerdecluster Telefonie im Management Summary markieren"
    ]
  },
  {
    title: "Diese Woche prüfen",
    items: [
      "Antwortquote Hamburg Nord mit Zielwert vergleichen",
      "Review Request Vorlage nach positiven Kontakten aktivieren",
      "Wettbewerber A bei Volumen und Antworttempo beobachten"
    ]
  },
  {
    title: "Strategisch verbessern",
    items: [
      "Monatliches Standort-Ranking in Führungstermin aufnehmen",
      "Service Recovery Prozess standardisieren",
      "KI-Brief für Marketing und Operations getrennt nutzen"
    ]
  }
];

export const reportBlocks = {
  positives: ["Servicequalität wird häufiger positiv erwähnt", "Berlin Mitte steigt auf 88/100", "Bewertungsvolumen wächst um 18 Prozent"],
  critical: ["Wartezeit-Kritik wiederholt sich", "Antwortgeschwindigkeit fällt", "München Ost und Stuttgart Süd brauchen Aufmerksamkeit"],
  competitor: ["Wettbewerber A hat mehr neue Bewertungen", "Antwortquote liegt 23 Punkte höher", "Lokale Sichtbarkeit wirkt aktueller"],
  priorities: ["Kritische Bewertungen innerhalb von 24 Stunden beantworten", "Standortgespräch München Ost", "Feedback-Anfragen nach positiven Kontakten auslösen"]
};

export const featureSystemSteps = [
  {
    title: "Daten sammeln",
    text: "Reviews, Portale, Feedback, Wettbewerber-Signale und Standortdaten werden in eine zentrale Struktur gebracht.",
    detail: "Quellen: Google, Branchenportale, Buchungsplattformen, interne Feedbackkanäle, Wettbewerberprofile."
  },
  {
    title: "Signale bewerten",
    text: "Sentiment, Dringlichkeit, Thema, Wiederholung und Risiko werden eingeordnet.",
    detail: "Nicht jede negative Bewertung ist gleich kritisch. Wiederholung und Business-Kontext entscheiden."
  },
  {
    title: "Wettbewerber vergleichen",
    text: "Ratings, Review-Volumen, Antwortverhalten und lokale Sichtbarkeit werden vergleichbar.",
    detail: "So wird sichtbar, wo Wettbewerber stärker wirken, auch wenn die eigene Bewertung gut aussieht."
  },
  {
    title: "Warnungen priorisieren",
    text: "Kritische Signale werden nach Auswirkung, Standort und Verantwortlichkeit sortiert.",
    detail: "Das System trennt Rauschen von Risiken, die Management-Aufmerksamkeit brauchen."
  },
  {
    title: "Maßnahmen ableiten",
    text: "Aus Signalen entstehen Tasks, Empfehlungen, Reports und nächste Schritte.",
    detail: "Reputation wird nicht nur beobachtet, sondern operativ steuerbar."
  },
  {
    title: "KI-Brief erzeugen",
    text: "Reports werden in strukturierte Prompts für Management, Marketing, Operations oder Customer Experience übersetzt.",
    detail: "Das macht Interpretation schneller und hilft Teams, aus Daten Entscheidungen abzuleiten."
  }
];

export const homeFaqs = [
  {
    question: "Was ist ReputationCloud?",
    answer:
      "ReputationCloud ist ein Reputation-Intelligence-System für Unternehmen, die Bewertungen, Feedback, Wettbewerberdruck und Vertrauensrisiken zentral sehen, verstehen und in Maßnahmen übersetzen möchten."
  },
  {
    question: "Welche Plattformen kann ReputationCloud beobachten?",
    answer:
      "ReputationCloud kann Signale aus Google Business, Bewertungsplattformen, Social Media, Branchenportalen, Pressequellen, Blogs und internen Feedbackprozessen zusammenführen."
  },
  {
    question: "Sind alle Quellen in jedem Paket enthalten?",
    answer:
      "Nein. Welche Quellen genutzt werden, hängt von Branche, Paket, Verfügbarkeit und individuellem Setup ab."
  },
  {
    question: "Was ist der Unterschied zwischen Monitoring und Reputationssteuerung?",
    answer:
      "Monitoring zeigt, was passiert. Reputationssteuerung bewertet Muster, priorisiert Risiken und übersetzt Signale in Prozesse, Reports und Maßnahmen."
  },
  {
    question: "Ist ReputationCloud nur ein Review Monitoring Tool?",
    answer:
      "Nein. Review Monitoring ist nur ein Teil. ReputationCloud verbindet Signale, Wettbewerber, Standorte, Risiko-Frühwarnung, Reports und Maßnahmenlisten zu einem Management-Lagebild."
  },
  {
    question: "Löscht ReputationCloud negative Bewertungen?",
    answer:
      "Nein. ReputationCloud gibt keine Löschgarantie und arbeitet nicht mit Fake-Bewertungen. Der Fokus liegt auf früher Erkennung, besserer Einordnung und schnellerer Reaktion."
  },
  {
    question: "Für wen eignet sich ReputationCloud?",
    answer:
      "Für vertrauenssensitive Unternehmen, bei denen Bewertungen, lokale Sichtbarkeit, Wettbewerberwahrnehmung oder Standortleistung direkte Wirkung auf Anfragen, Buchungen, Termine oder Umsatz haben."
  },
  {
    question: "Warum ist Enterprise individuell?",
    answer:
      "Enterprise hängt von Standortanzahl, Datenquellen, Integrationen, Rollen, Reporting-Anforderungen und Onboarding-Umfang ab und wird deshalb individuell geplant."
  }
];

export const packages = [
  {
    name: "Standard",
    setup: "250 EUR Setup",
    price: "250 EUR / Monat",
    fit: "Monitoring-Grundlage",
    description: "Für Unternehmen, die endlich zentral sehen möchten, was öffentlich über sie sichtbar ist.",
    value: "Monitoring-Grundlage für Bewertungen, Plattformen und erste Warnsignale.",
    includesLabel: "Enthält:",
    includes: [
      "Reputation Dashboard",
      "Review Monitoring",
      "Google Business Monitoring",
      "Social Mention Monitoring",
      "Portal- und Branchenquellen Monitoring",
      "Neue Bewertungen im Überblick",
      "Basis Alerts für kritische Signale",
      "Einfache Wettbewerberübersicht",
      "Monatliche Zusammenfassung",
      "Feedback-Anfrage Vorlagen",
      "Basis Maßnahmenliste"
    ]
  },
  {
    name: "Growth",
    setup: "990 EUR Setup",
    price: "500 EUR / Monat",
    highlight: true,
    fit: "Aktive Reputationssteuerung",
    description: "Für Unternehmen, die Reputation nicht nur beobachten, sondern aktiv verbessern und strukturieren möchten.",
    value: "Aus Bewertungen und Feedback werden Prozesse, Reports und konkrete Maßnahmen.",
    includesLabel: "Alles aus Standard plus:",
    includes: [
      "Erweiterter Wettbewerbervergleich",
      "Review-Response-Workflow",
      "Feedback-Sammelprozess",
      "Multi-Plattform Signalbewertung",
      "Themen- und Sentimentanalyse",
      "Monatlicher Reputation Report",
      "Management Empfehlungen",
      "KI-Brief für Reports",
      "Priorisierte Maßnahmenliste",
      "Review- und Feedback-Prozess Empfehlungen",
      "Operative Follow-up Aufgaben"
    ]
  },
  {
    name: "Enterprise",
    setup: "Initial Setup ab 50.000 EUR",
    price: "ab 500 EUR / Monat",
    fit: "Individuelles Enterprise-System",
    description: "Für größere Unternehmen, Filialstrukturen und komplexe Reputationsumgebungen mit individuellen Anforderungen.",
    value: "Reputation wird als Managementsystem über Standorte, Teams und Risiken gesteuert.",
    includesLabel: "Alles aus Growth plus:",
    includes: [
      "Individuelles Setup",
      "Multi-Location Reputation Cockpit",
      "Standortvergleich",
      "Custom Alerts",
      "Management Dashboards",
      "Rollen- und Verantwortlichkeitslogik",
      "Integrationsplanung",
      "Reporting-Strukturen",
      "Enterprise Support Konzept",
      "Individuelle Workflows",
      "Onboarding und Training",
      "Custom Data Sources",
      "Management- und Standortberichte"
    ]
  }
];

export const dashboardMetrics = [
  { label: "Reputation Score", value: "82/100", delta: "+4", icon: ShieldCheck },
  { label: "Neue Bewertungen", value: "34", delta: "+18%", icon: Star },
  { label: "Kritische Signale", value: "3", delta: "hoch", icon: AlertTriangle },
  { label: "Wettbewerberdruck", value: "hoch", delta: "2 Luecken", icon: LineChart },
  { label: "Standorte mit Risiko", value: "2", delta: "priorisiert", icon: MapPinned }
];

export const reviews = [
  { source: "Google", rating: 2, text: "Lange Wartezeit, keine Rueckmeldung nach Beschwerde.", tone: "kritisch" },
  { source: "Booking", rating: 5, text: "Sehr professioneller Service, schnelle Loesung vor Ort.", tone: "positiv" },
  { source: "Portal", rating: 3, text: "Gute Leistung, aber Kommunikation koennte klarer sein.", tone: "neutral" }
];

export const competitors = [
  { name: "Ihr Unternehmen", score: 82, reviews: 34, trend: "+4" },
  { name: "Wettbewerber A", score: 86, reviews: 51, trend: "+2" },
  { name: "Wettbewerber B", score: 78, reviews: 29, trend: "-3" }
];

export const locations = [
  { name: "Berlin Mitte", score: 88, status: "stabil", risk: "niedrig" },
  { name: "Hamburg Nord", score: 71, status: "beobachten", risk: "mittel" },
  { name: "Muenchen Ost", score: 68, status: "kritisch", risk: "hoch" },
  { name: "Koeln Zentrum", score: 84, status: "stabil", risk: "niedrig" }
];

export const actions = [
  "Antwortprozess fuer kritische Google-Bewertungen innerhalb von 24 Stunden definieren.",
  "Feedback-Anfrage nach positivem Servicekontakt automatisiert anstossen.",
  "Wettbewerber A bei Bewertungsvolumen und Antwortquote gezielt beobachten.",
  "Standort Muenchen Ost in den naechsten 14 Tagen operativ nachfassen."
];

export const processSteps = [
  { title: "Monitor", text: "Relevante Bewertungen, Portale, Wettbewerber und Feedbackkanaele werden laufend beobachtet.", icon: Radar },
  { title: "Understand", text: "Signale werden nach Ursache, Tonalitaet, Plattform, Standort und Business-Kontext eingeordnet.", icon: Activity },
  { title: "Prioritize", text: "Nicht jede Bewertung ist gleich wichtig. ReputationCloud trennt Rauschen von Risiko.", icon: ClipboardCheck },
  { title: "Respond", text: "Teams erhalten Struktur fuer Antworten, Eskalationen und Service Recovery.", icon: MessageSquare },
  { title: "Improve", text: "Wiederkehrende Muster werden in Massnahmen uebersetzt, die Vertrauen planbarer verbessern.", icon: Sparkles },
  { title: "Report", text: "Reports machen Fortschritt, Luecken und naechste Entscheidungen managementfaehig.", icon: FileText }
];

export const faqs = [
  {
    question: "Was ist ReputationCloud?",
    answer:
      "ReputationCloud ist ein Reputation- und Wettbewerbsbeobachtungssystem fuer Unternehmen, die Bewertungen, Feedback, Vertrauenssignale und Risiken zentral sehen und schneller darauf reagieren moechten."
  },
  {
    question: "Loescht ReputationCloud negative Bewertungen?",
    answer:
      "Nein. ReputationCloud ist kein Loeschversprechen und kein Fake-Bewertungsdienst. Der Fokus liegt auf Monitoring, Analyse, Priorisierung, Reaktion und Reporting."
  },
  {
    question: "Fuer wen eignet sich ReputationCloud?",
    answer:
      "Fuer Unternehmen, bei denen Vertrauen direkte Auswirkungen auf Anfragen, Buchungen, Termine, Filialleistung oder lokale Wettbewerbsfaehigkeit hat."
  },
  {
    question: "Was macht den KI-Brief besonders?",
    answer:
      "Der KI-Brief bereitet Reportdaten so auf, dass ein KI-Assistent die Lage, Risiken, Wettbewerberluecken und naechsten Massnahmen strukturiert analysieren kann."
  }
];

export const roleScenarios = [
  { role: "Inhaber", need: "sieht Risiken, Umsatzwirkung und Prioritaeten ohne Plattformwechsel.", icon: Building2 },
  { role: "Marketing Lead", need: "versteht Sichtbarkeit, Wettbewerberdruck und Kampagnenhebel.", icon: Users },
  { role: "Standortleitung", need: "bekommt klare Aufgaben fuer Feedback, Antworten und lokale Verbesserung.", icon: ClipboardCheck }
];
