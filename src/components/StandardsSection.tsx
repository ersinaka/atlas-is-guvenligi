import { ShieldCheck, FileCheck2 } from "lucide-react";
import { EN_STANDARDS } from "@/data/catalog";

export function StandardsSection() {
  return (
    <section id="standartlar" className="py-20 bg-[#F1F3F5] bg-tech-grid-light scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-orange-600 mb-2">
              <FileCheck2 className="w-4 h-4" />
              Mevzuat &amp; Sertifikasyon Rehberi
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0E1116]">
              CE &amp; EN Standartlarına Tam Uyumlu Tedarik
            </h2>
            <p className="mt-3 text-slate-600 text-base leading-relaxed">
              Tüm kişisel koruyucu donanımlarımız ilgili Avrupa Birliği (CE) uygunluk beyanı ve EN
              test belgeleriyle birlikte sevk edilir. İSG uzmanlarınız için teknik şartname ve ürün
              seçim desteği sunuyoruz.
            </p>
          </div>
          <div className="inline-flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white border border-slate-200 shadow-xs shrink-0">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <div className="text-xs">
              <div className="font-bold text-[#0E1116]">AB 2016/425 KKD Yönetmeliği</div>
              <div className="text-slate-500">Kategori I · II · III Sertifikalı Ürünler</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {EN_STANDARDS.map((std) => (
            <div
              key={std.code}
              className="p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-orange-400 transition-colors shadow-xs"
            >
              <div className="inline-block px-2.5 py-1 rounded-md bg-[#0E1116] text-orange-400 font-mono text-xs font-bold mb-3">
                {std.code}
              </div>
              <h3 className="text-sm font-bold text-[#0E1116]">{std.title}</h3>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{std.scope}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
