import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { COMPANY, PRODUCT_GROUPS } from "@/data/catalog";

export function Footer() {
  return (
    <footer className="bg-[#0B1F3A] text-slate-300 border-t border-white/10 print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="text-lg font-extrabold text-white tracking-tight">
              ATLAS <span className="font-semibold text-amber-400">İş Güvenliği</span>
            </div>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed">
              İstanbul Kartal merkezli faaliyet gösteren, CE ve ilgili EN standartlarına uygun
              kişisel koruyucu donanım (KKD) ve iş güvenliği ekipmanları tedarikçisi.
            </p>
            <div className="mt-4 text-xs text-slate-400">
              Google Değerlendirmesi: <strong className="text-white">{COMPANY.ratingDisplay} / 5</strong> ({COMPANY.reviewCount} yorum)
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Kurumsal
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Ana Sayfa
                </Link>
              </li>
              <li>
                <Link href="/kurumsal" className="hover:text-white transition-colors">
                  Hakkımızda &amp; Standartlar
                </Link>
              </li>
              <li>
                <Link href="/urunler" className="hover:text-white transition-colors">
                  Ürün Grupları &amp; Katalog
                </Link>
              </li>
              <li>
                <Link href="/teklif" className="hover:text-white transition-colors">
                  Kurumsal Teklif Talebi
                </Link>
              </li>
              <li>
                <Link href="/iletisim" className="hover:text-white transition-colors">
                  İletişim &amp; Kartal Mağaza
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Ürün Grupları
            </h3>
            <ul className="space-y-2.5 text-sm">
              {PRODUCT_GROUPS.map((g) => (
                <li key={g.slug}>
                  <Link href={`/urunler/${g.slug}`} className="hover:text-white transition-colors">
                    {g.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Merkez İletişim
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{COMPANY.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={COMPANY.phoneHref} className="hover:text-white transition-colors">
                  {COMPANY.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`mailto:${COMPANY.email}`} className="hover:text-white transition-colors">
                  {COMPANY.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>© 2026 {COMPANY.name}. Tüm hakları saklıdır.</div>
          <div>CE &amp; EN Standartlı KKD Tedarikçisi · Kartal / İstanbul</div>
        </div>
      </div>
    </footer>
  );
}
