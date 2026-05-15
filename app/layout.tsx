import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer, JsonLd } from "@/components/ui";
import { organizationSchema } from "@/lib/seo";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "ReputationCloud | Reputation Command Center",
    template: "%s | ReputationCloud"
  },
  description: site.description,
  openGraph: {
    title: "ReputationCloud",
    description: site.description,
    url: site.url,
    siteName: "ReputationCloud",
    locale: "de_DE",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" suppressHydrationWarning>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <JsonLd data={organizationSchema()} />
        <div className="page-shell">
          <Header />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
