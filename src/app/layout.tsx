import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { COMPANY } from "@/data/catalog";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.siteUrl),
  title: {
    default: "Atlas İş Güvenliği | Kurumsal KKD ve İş Güvenliği Ekipmanları — İstanbul",
    template: "%s | Atlas İş Güvenliği",
  },
  description:
    "İstanbul Kartal merkezli Atlas İş Güvenliği; 3M, UVEX ve SARA başta olmak üzere CE ve EN standartlarına uygun kişisel koruyucu donanım (KKD), iş kıyafetleri, yüksekte çalışma ve LOTO ekipmanlarında bireysel ve kurumsal toptan tedarik sunar.",
  openGraph: {
    title: "Atlas İş Güvenliği | Kurumsal KKD ve İş Güvenliği Ekipmanları",
    description:
      "CE ve EN standartlarına uygun KKD, iş kıyafetleri, yüksekte çalışma, trafik ve LOTO çözümlerinde İstanbul Kartal merkezli kurumsal tedarik.",
    locale: "tr_TR",
    type: "website",
    siteName: COMPANY.name,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: COMPANY.name,
  description: COMPANY.tagline,
  url: COMPANY.siteUrl,
  telephone: COMPANY.phoneDisplay,
  email: COMPANY.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: COMPANY.street,
    addressLocality: COMPANY.district,
    addressRegion: COMPANY.city,
    postalCode: COMPANY.postalCode,
    addressCountry: "TR",
  },
  openingHours: "Mo-Sa 08:30-18:30",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: COMPANY.rating,
    reviewCount: COMPANY.reviewCount,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${jakarta.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="font-sans antialiased bg-white text-[#0F172A] selection:bg-[#0B1F3A] selection:text-white min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
