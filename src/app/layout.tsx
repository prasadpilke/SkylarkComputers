import type { Metadata, Viewport } from "next";
import { FloatingStack } from "@/components/shell/FloatingStack";
import { FloatingWhatsAppButton } from "@/components/ui/FloatingWhatsAppButton";
import { Footer } from "@/components/shell/Footer";
import { Navbar } from "@/components/shell/Navbar";
import { Providers } from "@/components/shell/Providers";
import { SectionScroll } from "@/components/shell/SectionScroll";
import { UtilityBar } from "@/components/shell/UtilityBar";
import { JsonLd } from "@/components/ui/JsonLd";
import { site } from "@/data/site";
import { mono, outfit, playfair } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Programming, C++, DSA and Java Classes in Nigdi, Pune | Skylark Computer", template: "%s | Skylark Computer" },
  description: "C++, DSA, Java, Python, web, Android and SQL classes in Nigdi, near Akurdi, Pimpri-Chinchwad. Communication training and a domain internship included.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#060e1f",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`dark ${outfit.variable} ${mono.variable} ${playfair.variable}`}>
      <body>
        <JsonLd data={{
          "@context": "https://schema.org", "@type": ["EducationalOrganization", "LocalBusiness"], name: site.name, url: site.url,
          image: `${site.url}/opengraph-image`, hasMap: site.googleSearch, openingHours: "Mo-Sa 08:00-20:00",
          areaServed: ["Nigdi", "Akurdi", "Pimpri-Chinchwad", "Pune"],
          foundingDate: String(site.established), telephone: site.phone, email: site.email, sameAs: Object.values(site.social).filter(Boolean),
          address: { "@type": "PostalAddress", streetAddress: site.street, addressLocality: site.city, addressRegion: "Maharashtra", postalCode: site.postalCode, addressCountry: "IN" },
        }} />
        <Providers>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[80] focus:bg-navy focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
          <UtilityBar />
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <FloatingStack />
          <FloatingWhatsAppButton />
          <SectionScroll />
        </Providers>
      </body>
    </html>
  );
}
