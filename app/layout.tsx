import type { Metadata } from "next";
import { Crimson_Pro, Manrope } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SITE_URL, organization } from "@/content/site";
import "./globals.css";

const crimson = Crimson_Pro({ subsets: ["latin"], variable: "--font-crimson", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL), title: { default: "Peace Initiative Bhutan", template: "%s | Peace Initiative Bhutan" },
  description: organization.description, alternates: { canonical: "/" },
  openGraph: { type: "website", url: SITE_URL, siteName: organization.name, title: organization.name, description: organization.description },
  icons: { icon: "/brand/pib-logo.webp", shortcut: "/brand/pib-logo.webp", apple: "/brand/pib-logo.webp" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = { "@context": "https://schema.org", "@type": "Organization", name: organization.name, url: SITE_URL, email: organization.email, address: { "@type": "PostalAddress", addressLocality: "Columbus", addressRegion: "OH", addressCountry: "US" } };
  return <html lang="en" className={`${crimson.variable} ${manrope.variable}`}><body>
    <a href="#main-content" className="fixed left-4 top-3 z-[100] -translate-y-24 rounded-full bg-white px-5 py-3 font-semibold text-foreground shadow-xl transition-transform focus:translate-y-0">Skip to main content</a>
    <Header />{children}<Footer />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
  </body></html>;
}
