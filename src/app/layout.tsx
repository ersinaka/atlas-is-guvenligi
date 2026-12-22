import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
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
  title: "Atlas İş Güvenliği | CE & EN Standartlı KKD ve İş Güvenliği Ekipmanları — Kartal, İstanbul",
  description:
    "İstanbul Kartal merkezli Atlas İş Güvenliği; 3M, UVEX ve SARA başta olmak üzere CE ve EN standartlarına uygun kişisel koruyucu donanım (KKD), iş kıyafetleri, yüksekte çalışma ve LOTO ekipmanlarında bireysel ve kurumsal toptan tedarik sunar.",
  keywords: [
    "Atlas İş Güvenliği",
    "iş güvenliği ekipmanları",
    "KKD",
    "kişisel koruyucu donanım",
    "Kartal iş güvenliği",
    "3M",
    "UVEX",
    "SARA iş kıyafetleri",
    "LOTO kilitleme etiketleme",
    "yüksekte çalışma ekipmanları",
    "iş ayakkabısı S3",
    "toptan iş güvenliği",
  ],
  openGraph: {
    title: "Atlas İş Güvenliği | CE & EN Standartlı KKD Tedarikçisi",
    description:
      "Kafa, göz/yüz, kulak, solunum koruyucular, iş eldivenleri, iş ayakkabıları, yüksekte çalışma, Hi-Vis / alev almaz iş kıyafetleri ve LOTO sistemlerinde kurumsal ve toptan tedarik.",
    locale: "tr_TR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${plusJakarta.variable} ${jetbrainsMono.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-[#F8F9FA] text-[#0E1116] selection:bg-orange-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
