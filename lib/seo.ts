import type { Metadata } from "next";
import { site } from "./data";

export function pageMetadata(title: string, description: string, path = ""): Metadata {
  const url = `${site.url}${path}`;
  return {
    title: `${title} | ${site.name}`,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url,
      siteName: site.name,
      locale: "de_DE",
      type: "website"
    }
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    description: site.description,
    areaServed: "DE",
    knowsAbout: ["Reputation Management", "Review Monitoring", "Competitor Benchmarking", "Reputation Reporting"]
  };
}

export function serviceSchema(name = "Reputation Intelligence Plattform") {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    provider: { "@type": "Organization", name: site.name },
    serviceType: "Reputation Intelligence, Review Monitoring und Reporting",
    areaServed: "DE"
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url
    }))
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer }
    }))
  };
}

export function offerCatalogSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "ReputationCloud Pakete",
    itemListElement: ["Standard", "Growth", "Enterprise"].map((name) => ({
      "@type": "Offer",
      name,
      itemOffered: { "@type": "Service", name: `ReputationCloud ${name}` }
    }))
  };
}
