import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Atlas İş Güvenliği | Kurumsal KKD ve İş Güvenliği Ekipmanları — İstanbul",
  description:
    "İstanbul Kartal merkezli Atlas İş Güvenliği, CE ve EN standartlarına uygun kişisel koruyucu donanım (KKD), iş kıyafetleri, yüksekte çalışma ve LOTO ekipmanlarında kurumsal ve toptan tedarik sunar.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${jakarta.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-white text-[#0F172A] selection:bg-[#0B1F3A] selection:text-white">
        {children}
      </body>
    </html>
  );
}
