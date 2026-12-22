import { COMPANY } from "@/data/catalog";

export function Footer() {
  return (
    <footer className="bg-[#111214] text-[#D5D2C8]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 border-b border-white/10">
        <div>
          <div className="font-display text-3xl font-extrabold uppercase tracking-wide text-white">
            ATLAS <span className="text-[#E63B1E]">İŞ GÜVENLİĞİ</span>
          </div>
          <p className="text-xs font-mono text-white/55 mt-1">
            CE &amp; EN Standartlı Kişisel Koruyucu Donanım (KKD) Tedarikçisi
          </p>
        </div>

        <div className="flex flex-wrap gap-x-8 gap-y-2 font-mono text-xs uppercase">
          <a href="#urun-gruplari" className="hover:text-[#E63B1E] transition-colors">
            Ürün Grupları
          </a>
          <a href="#katalog-tablosu" className="hover:text-[#E63B1E] transition-colors">
            Katalog
          </a>
          <a href="#markalar" className="hover:text-[#E63B1E] transition-colors">
            Markalar
          </a>
          <a href="#teklif" className="hover:text-[#E63B1E] transition-colors">
            Toptan Teklif
          </a>
          <a href="#iletisim" className="hover:text-[#E63B1E] transition-colors">
            Kartal Mağaza
          </a>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-[11px] text-white/45">
        <div>© 2026 {COMPANY.name}. {COMPANY.address}</div>
        <div>{COMPANY.phoneDisplay} · {COMPANY.email}</div>
      </div>
    </footer>
  );
}
