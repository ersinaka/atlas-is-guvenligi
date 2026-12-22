import { BRAND_COLUMNS, EN_MATRIX } from "@/data/catalog";

export function WorkwearAndBrands() {
  return (
    <section id="markalar" className="bg-[#111214] text-[#F4F3EF] border-b border-white/15 scroll-mt-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24">
        {/* Top Row: Brands */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-white/15">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-[#E63B1E] font-semibold">
              03 / MARKALAR &amp; İŞ KIYAFETLERİ
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white mt-1">
              3M, UVEX VE SARA YETKİLİ TEDARİK
            </h2>
          </div>
          <p className="text-sm text-white/65 max-w-md">
            Standart iş elbiseleri, yüksek görünürlüklü (Hi-Vis), alev almaz ve outdoor/softshell
            gruplarında orijinal marka stoğu ve kurumsal baskı desteği.
          </p>
        </div>

        {/* 3 Brand Typographic Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/15 border-b border-white/15">
          {BRAND_COLUMNS.map((brand) => (
            <div key={brand.name} className="py-8 md:px-8 first:md:pl-0 last:md:pr-0">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-display text-5xl font-extrabold tracking-tight text-white">
                  {brand.name}
                </span>
                <span className="font-mono text-[10px] tracking-widest text-[#E63B1E] uppercase">
                  {brand.tag}
                </span>
              </div>
              <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                {brand.lines.map((line) => (
                  <li
                    key={line}
                    className="flex items-center justify-between text-sm text-white/80 font-mono"
                  >
                    <span>{line}</span>
                    <span className="text-white/30">/</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Row: Compact CE & EN Compliance Matrix */}
        <div className="pt-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div className="font-mono text-xs uppercase tracking-widest text-white/60">
              CE &amp; EN STANDART REFERANS TABLOSU (AB 2016/425 KKD YÖNETMELİĞİ)
            </div>
            <div className="font-mono text-xs text-[#E63B1E]">
              TÜM ÜRÜNLER UYGUNLUK BELGESİ İLE SEVK EDİLİR
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/15 border border-white/15">
            {EN_MATRIX.map((std) => (
              <div key={std.code} className="bg-[#17191C] p-5">
                <div className="font-mono text-sm font-bold text-[#E63B1E]">{std.code}</div>
                <div className="text-sm font-semibold text-white mt-1">{std.label}</div>
                <div className="text-xs text-white/55 mt-1">{std.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
