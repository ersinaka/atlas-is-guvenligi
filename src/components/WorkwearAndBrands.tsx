import { CORPORATE_SERVICES, FEATURED_BRANDS } from "@/data/catalog";

export function WorkwearAndBrands() {
  return (
    <>
      {/* Kurumsal & Toptan Satış Hizmetleri */}
      <section id="hizmetler" className="py-20 bg-white border-b border-slate-200 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-3">
                Kurumsal ve Toptan Satış
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A]">
                İşletmelere Özel Tedarik ve Teklif Desteği
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md leading-relaxed">
              Bireysel alımların yanında düzenli KKD tedarikine ihtiyaç duyan tüm firmalara özel
              fiyatlandırma ve hızlı sevkiyat çözümleri sunuyoruz.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORPORATE_SERVICES.map((svc) => (
              <div
                key={svc.step}
                className="p-6 rounded-lg border border-slate-200 bg-white hover:border-[#0B1F3A]/40 transition-colors"
              >
                <div className="text-2xl font-extrabold text-amber-600/90 mb-4">{svc.step}</div>
                <h3 className="text-base font-bold text-[#0B1F3A]">{svc.title}</h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Öne Çıkan Markalar */}
      <section id="markalar" className="py-20 bg-[#0B1F3A] text-white scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-3">
              Öne Çıkan Markalarımız
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Global Standartlarda Güvenilir Ürün Portföyü
            </h2>
            <p className="mt-3 text-slate-300 leading-relaxed">
              Kataloğumuzda 3M, UVEX ve SARA başta olmak üzere uluslararası iş güvenliği
              standartlarına sahip markaların ürünleri öne çıkar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURED_BRANDS.map((brand) => (
              <div
                key={brand.name}
                className="p-7 rounded-lg bg-white/[0.05] border border-white/15 flex flex-col"
              >
                <div className="text-3xl font-extrabold tracking-tight text-white">
                  {brand.name}
                </div>
                <div className="text-xs font-semibold uppercase tracking-wider text-amber-400 mt-1.5">
                  {brand.subtitle}
                </div>
                <p className="mt-4 text-sm text-slate-300 leading-relaxed">{brand.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
