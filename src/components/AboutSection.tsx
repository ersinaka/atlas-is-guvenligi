import { CheckCircle2 } from "lucide-react";

const PILLARS = [
  {
    title: "CE ve EN Mevzuatına Tam Uyum",
    desc: "Tedarik ettiğimiz tüm kişisel koruyucu donanımlar ilgili Avrupa standartları ve CE uygunluk belgeleriyle sunulur.",
  },
  {
    title: "Geniş Stok ve Orijinal Marka Güvencesi",
    desc: "3M, UVEX ve SARA başta olmak üzere sektörde kendini kanıtlamış markaların güncel ürün gruplarını stoktan sağlıyoruz.",
  },
  {
    title: "Bireysel ve Kurumsal Toptan Çözümler",
    desc: "Tekli mağaza alımlarının yanında fabrika, şantiye ve işletmeler için özel iskonto ve teklif usulü sipariş desteği veriyoruz.",
  },
  {
    title: "Kartal Merkezden Hızlı Erişim",
    desc: "İstanbul Kartal'daki merkez adresimizde ürünleri yerinde inceleme, numune temini ve hızlı teslimat imkânı sunuyoruz.",
  },
];

export function AboutSection() {
  return (
    <section id="kurumsal" className="py-20 bg-white border-b border-slate-200 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Company Profile */}
          <div className="lg:col-span-5">
            <div className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-3">
              Kurumsal Profil
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A] leading-tight">
              Çalışma Sahalarında Güvenlik Standartlarını Yükseltiyoruz
            </h2>
            <p className="mt-5 text-slate-600 leading-relaxed">
              <strong>Atlas İş Güvenliği</strong>, İstanbul Kartal merkezli faaliyet gösteren; CE ve
              ilgili EN standartlarına uygun kişisel koruyucu donanım (KKD) ile iş güvenliği
              ekipmanları tedarik eden kurumsal bir çözüm ortağıdır.
            </p>
            <p className="mt-4 text-slate-600 leading-relaxed">
              İnşaat, üretim, lojistik, enerji, metal işleme ve bakım ekipleri için baştan ayağa
              koruma sağlayan ürün yelpazemizi; teknik iş kıyafetleri, trafik malzemeleri ve
              kilitleme-etiketleme (LOTO) çözümleriyle tamamlıyoruz.
            </p>
          </div>

          {/* Right: 4 Structured Corporate Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {PILLARS.map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-lg bg-[#F6F8FA] border border-slate-200/90"
              >
                <CheckCircle2 className="w-5 h-5 text-[#0B1F3A] mb-3" />
                <h3 className="text-base font-bold text-[#0B1F3A]">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
