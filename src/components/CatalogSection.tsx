"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Check, X } from "lucide-react";
import { PRODUCT_GROUPS, type ProductGroup } from "@/data/catalog";

interface CatalogSectionProps {
  onRequestQuoteForGroup: (groupTitle: string) => void;
}

export function CatalogSection({ onRequestQuoteForGroup }: CatalogSectionProps) {
  const [selectedGroup, setSelectedGroup] = useState<ProductGroup | null>(null);

  return (
    <section id="urun-gruplari" className="py-20 bg-[#F6F8FA] border-b border-slate-200 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <div className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-3">
            Ürün Gruplarımız
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A]">
            Sertifikalı KKD ve İş Güvenliği Çözümleri
          </h2>
          <p className="mt-3 text-slate-600 leading-relaxed">
            Kafa koruyuculardan yüksekte çalışma ekipmanlarına, teknik iş kıyafetlerinden LOTO
            sistemlerine kadar tüm ana ürün gruplarımızı inceleyin.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {PRODUCT_GROUPS.map((group) => (
            <article
              key={group.id}
              className="bg-white rounded-lg border border-slate-200 overflow-hidden flex flex-col hover:border-[#0B1F3A]/40 hover:shadow-md transition-all"
            >
              <div
                onClick={() => setSelectedGroup(group)}
                className="relative aspect-[16/10] bg-slate-900 overflow-hidden cursor-pointer"
              >
                <Image
                  src={group.image}
                  alt={group.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded bg-[#0B1F3A]/90 text-white text-xs font-semibold">
                  {group.brands}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <div className="text-xs font-semibold text-amber-700 mb-2">{group.standards}</div>
                <h3
                  onClick={() => setSelectedGroup(group)}
                  className="text-lg font-bold text-[#0B1F3A] hover:text-amber-700 transition-colors cursor-pointer leading-snug"
                >
                  {group.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                  {group.shortDesc}
                </p>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedGroup(group)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] hover:text-amber-700 transition-colors cursor-pointer"
                  >
                    Ürün Detayları
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onRequestQuoteForGroup(group.title)}
                    className="text-xs font-semibold text-slate-500 hover:text-[#0B1F3A] underline underline-offset-4 cursor-pointer"
                  >
                    Teklif İste
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Corporate Product Group Detail Modal */}
      {selectedGroup && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1F3A]/60 backdrop-blur-xs"
          onClick={() => setSelectedGroup(null)}
        >
          <div
            className="bg-white rounded-lg max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52 bg-slate-900 shrink-0">
              <Image
                src={selectedGroup.image}
                alt={selectedGroup.title}
                fill
                sizes="672px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/90 via-[#0B1F3A]/30 to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedGroup(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded bg-black/50 hover:bg-black/80 text-white flex items-center justify-center cursor-pointer"
                aria-label="Kapat"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <div className="text-xs font-semibold text-amber-400">{selectedGroup.standards}</div>
                <h3 className="text-xl font-extrabold mt-0.5">{selectedGroup.title}</h3>
              </div>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              <p className="text-sm text-slate-600 leading-relaxed">{selectedGroup.shortDesc}</p>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Bu Gruptaki Başlıca Ürünler
                </h4>
                <ul className="space-y-2.5">
                  {selectedGroup.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-800">
                      <Check className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded bg-[#F6F8FA] border border-slate-200 text-xs text-slate-600">
                <strong className="text-[#0B1F3A]">Başlıca Kullanım Alanları:</strong>{" "}
                {selectedGroup.sectors}
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  Öne çıkan markalar: <strong className="text-[#0B1F3A]">{selectedGroup.brands}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedGroup.title;
                    setSelectedGroup(null);
                    onRequestQuoteForGroup(title);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#0B1F3A] hover:bg-amber-600 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Bu Grup İçin Teklif İste
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
