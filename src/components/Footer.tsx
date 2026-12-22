import { ShieldCheck, MapPin, Phone, Mail } from "lucide-react";
import { COMPANY } from "@/data/catalog";

export function Footer() {
  return (
    <footer className="bg-[#0E1116] text-slate-400 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-orange-600 flex items-center justify-center text-white">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="text-lg font-extrabold text-white tracking-tight">
                ATLAS <span className="text-orange-400">İŞ GÜVENLİĞİ</span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              {COMPANY.description}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {["CE Sertifikalı", "3M", "UVEX", "SARA", "LOTO", "Toptan Satış"].map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-xs font-mono text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white mb-4">
              Hızlı Erişim
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#katalog" className="hover:text-orange-400 transition-colors">
                  KKD Ürün Kataloğu
                </a>
              </li>
              <li>
                <a href="#is-kiyafetleri" className="hover:text-orange-400 transition-colors">
                  İş Kıyafetleri &amp; Markalar
                </a>
              </li>
              <li>
                <a href="#standartlar" className="hover:text-orange-400 transition-colors">
                  CE &amp; EN Standartları
                </a>
              </li>
              <li>
                <a href="#kurumsal-teklif" className="hover:text-orange-400 transition-colors">
                  Kurumsal &amp; Toptan Teklif
                </a>
              </li>
              <li>
                <a href="#iletisim" className="hover:text-orange-400 transition-colors">
                  Kartal Mağaza &amp; Harita
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white mb-4">
              İletişim
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                <span>{COMPANY.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-orange-400 shrink-0" />
                <a href={COMPANY.phoneHref} className="font-mono hover:text-white transition-colors">
                  {COMPANY.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-orange-400 shrink-0" />
                <a href={`mailto:${COMPANY.email}`} className="hover:text-white transition-colors">
                  {COMPANY.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © 2026 {COMPANY.name}. Tüm hakları saklıdır.
          </div>
          <div className="font-mono">
            CE &amp; EN Standartlı Kişisel Koruyucu Donanım Tedarikçisi · Kartal / İstanbul
          </div>
        </div>
      </div>
    </footer>
  );
}
