import type { Metadata } from "next";
import { Barlow_Condensed, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ATLAS İŞ GÜVENLİĞİ | CE & EN Standartlı KKD Tedarikçisi · Kartal, İstanbul",
  description:
    "İstanbul Kartal merkezli Atlas İş Güvenliği. 3M, UVEX ve SARA başta olmak üzere CE ve EN standartlı KKD, iş kıyafetleri, yüksekte çalışma, trafik ve LOTO ekipmanlarında bireysel ve kurumsal toptan tedarik.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${barlowCondensed.variable} ${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="font-sans antialiased bg-[#F4F3EF] text-[#111214] selection:bg-[#E63B1E] selection:text-white">
        {children}
      </body>
    </html>
  );
}
