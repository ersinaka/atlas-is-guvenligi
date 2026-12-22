"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Plus, Check, Search, X, ChevronDown, ChevronUp, ArrowUpRight } from "lucide-react";
import {
  DIVISIONS,
  CATALOG_ITEMS,
  type DivisionId,
  type CatalogItem,
} from "@/data/catalog";

interface CatalogSectionProps {
  quoteIds: string[];
  onAddToQuote: (item: CatalogItem, quantity?: number) => void;
}

const BRAND_FILTERS = ["Tümü", "3M", "UVEX", "SARA", "Atlas"] as const;

export function CatalogSection({ quoteIds, onAddToQuote }: CatalogSectionProps) {
  const [selectedDivision, setSelectedDivision] = useState<DivisionId>("all");
  const [selectedBrand, setSelectedBrand] = useState<(typeof BRAND_FILTERS)[number]>("Tümü");
  const [query, setQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CATALOG_ITEMS.filter((item) => {
      const divOk = selectedDivision === "all" || item.division === selectedDivision;
      const brandOk = selectedBrand === "Tümü" || item.brand === selectedBrand;
      const qOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.standards.toLowerCase().includes(q) ||
        item.specLine.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q);
      return divOk && brandOk && qOk;
    });
  }, [selectedDivision, selectedBrand, query]);

  const jumpToDivision = (id: Exclude<DivisionId, "all">) => {
    setSelectedDivision(id);
    const el = document.getElementById("katalog-tablosu");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* 01: Visual 6-Division Architectural Index (6 Unique Photos, Zero Repeats) */}
      <section id="urun-gruplari" className="bg-[#F4F3EF] border-b border-[#111214]/15 scroll-mt-24">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#111214]/15">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-[#E63B1E] font-semibold">
                01 / ÜRÜN GRUPLARI
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#111214] mt-1">
                6 ANA KKD VE EKİPMAN GRUBU
              </h2>
            </div>
            <p className="text-sm text-[#111214]/70 max-w-md">
              İlgili ürün grubunu seçerek aşağıdaki teknik katalog tablosunu doğrudan filtreleyin.
            </p>
          </div>

          {/* Hairline Architectural Grid */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#111214]/15 border border-[#111214]/15">
            {DIVISIONS.map((div) => {
              const active = selectedDivision === div.id;
              return (
                <button
                  key={div.id}
                  type="button"
                  onClick={() => jumpToDivision(div.id)}
                  className="group text-left bg-white hover:bg-[#111214] transition-colors duration-200 flex flex-col cursor-pointer"
                >
                  {/* Unique Photo per Division */}
                  <div className="relative aspect-[16/10] w-full bg-[#111214] overflow-hidden border-b border-[#111214]/15">
                    <Image
                      src={div.image}
                      alt={div.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-0 left-0 bg-[#111214] text-white font-mono text-xs font-bold px-3 py-1.5">
                      {div.index}
                    </div>
                    <div className="absolute top-0 right-0 bg-[#F4F3EF]/95 text-[#111214] font-mono text-[11px] font-semibold px-2.5 py-1.5">
                      {div.brands}
                    </div>
                  </div>

                  {/* Division Meta */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="font-mono text-[11px] text-[#E63B1E] font-semibold tracking-wide">
                        {div.standards}
                      </div>
                      <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#111214] group-hover:text-white mt-1.5 leading-tight transition-colors">
                        {div.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#111214]/70 group-hover:text-white/70 leading-relaxed transition-colors">
                        {div.summary}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#111214]/10 group-hover:border-white/15 flex items-center justify-between font-mono text-xs font-semibold uppercase tracking-wider text-[#111214] group-hover:text-[#E63B1E] transition-colors">
                      <span>{active ? "Seçili Grup" : "Ürünleri Listele"}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 02: Interactive B2B Technical Catalog Table (Real Industrial Procurement Sheet) */}
      <section id="katalog-tablosu" className="bg-white border-b border-[#111214]/15 scroll-mt-24">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#111214]/15">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-[#E63B1E] font-semibold">
                02 / TEKNİK STOK KATALOĞU
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#111214] mt-1">
                TEKLİF VE SİPARİŞ LİSTESİ
              </h2>
            </div>

            {/* Search Input */}
            <div className="w-full lg:w-96 relative">
              <Search className="w-4 h-4 text-[#111214]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="EN kodu, marka veya ürün ara (örn. EN 388, 3M, S3)..."
                className="w-full h-11 pl-10 pr-9 border border-[#111214]/25 bg-[#F4F3EF] text-sm text-[#111214] placeholder:text-[#111214]/45 focus:outline-none focus:border-[#111214] font-mono"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#111214]/50 hover:text-[#111214] cursor-pointer"
                  aria-label="Temizle"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Filter Bar */}
          <div className="py-5 border-b border-[#111214]/15 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Division Tabs */}
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedDivision("all")}
                className={`px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider border transition-colors cursor-pointer ${
                  selectedDivision === "all"
                    ? "bg-[#111214] text-white border-[#111214]"
                    : "bg-[#F4F3EF] text-[#111214] border-[#111214]/15 hover:border-[#111214]"
                }`}
              >
                Tümü ({CATALOG_ITEMS.length})
              </button>
              {DIVISIONS.map((div) => (
                <button
                  key={div.id}
                  type="button"
                  onClick={() => setSelectedDivision(div.id)}
                  className={`px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider border transition-colors cursor-pointer ${
                    selectedDivision === div.id
                      ? "bg-[#111214] text-white border-[#111214]"
                      : "bg-[#F4F3EF] text-[#111214] border-[#111214]/15 hover:border-[#111214]"
                  }`}
                >
                  {div.index} · {div.title.split(" ")[0]}
                </button>
              ))}
            </div>

            {/* Brand Filter */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-mono text-[11px] uppercase text-[#111214]/50 mr-1">Marka:</span>
              {BRAND_FILTERS.map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setSelectedBrand(b)}
                  className={`px-2.5 py-1 font-mono text-xs font-semibold border transition-colors cursor-pointer ${
                    selectedBrand === b
                      ? "bg-[#E63B1E] text-white border-[#E63B1E]"
                      : "bg-white text-[#111214] border-[#111214]/20 hover:border-[#111214]"
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>

          {/* Procurement Table */}
          <div className="border-x border-b border-[#111214]/15 divide-y divide-[#111214]/15">
            {/* Table Header (Desktop) */}
            <div className="hidden lg:grid grid-cols-12 gap-4 px-5 py-3 bg-[#F4F3EF] font-mono text-[11px] font-bold uppercase tracking-wider text-[#111214]/60">
              <div className="col-span-2">SKU / Marka</div>
              <div className="col-span-4">Ürün &amp; Teknik Özet</div>
              <div className="col-span-3">Standartlar</div>
              <div className="col-span-3 text-right">Teklif İşlemi</div>
            </div>

            {filteredItems.length === 0 ? (
              <div className="p-12 text-center bg-white">
                <p className="text-sm font-medium text-[#111214]">
                  Arama kriterlerine uygun ürün bulunamadı.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDivision("all");
                    setSelectedBrand("Tümü");
                    setQuery("");
                  }}
                  className="mt-4 px-4 py-2 bg-[#111214] text-white font-mono text-xs uppercase tracking-wider cursor-pointer"
                >
                  Filtreleri Sıfırla
                </button>
              </div>
            ) : (
              filteredItems.map((item) => {
                const inQuote = quoteIds.includes(item.id);
                const expanded = expandedId === item.id;
                return (
                  <div key={item.id} className="bg-white hover:bg-[#F4F3EF]/55 transition-colors">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 px-5 py-4 items-center">
                      {/* SKU & Brand */}
                      <div className="lg:col-span-2 flex lg:flex-col items-center lg:items-start gap-2 lg:gap-1">
                        <span className="font-mono text-xs font-bold text-[#111214] bg-[#F4F3EF] border border-[#111214]/15 px-2 py-0.5">
                          {item.brand}
                        </span>
                        <span className="font-mono text-xs text-[#111214]/55">{item.sku}</span>
                      </div>

                      {/* Name & Spec Line */}
                      <div className="lg:col-span-4">
                        <button
                          type="button"
                          onClick={() => setExpandedId(expanded ? null : item.id)}
                          className="text-left group cursor-pointer"
                        >
                          <div className="font-bold text-[#111214] group-hover:text-[#E63B1E] transition-colors text-base leading-snug flex items-center gap-2">
                            <span>{item.name}</span>
                            {expanded ? (
                              <ChevronUp className="w-4 h-4 shrink-0 text-[#111214]/50" />
                            ) : (
                              <ChevronDown className="w-4 h-4 shrink-0 text-[#111214]/50" />
                            )}
                          </div>
                          <div className="text-xs text-[#111214]/65 mt-1">{item.specLine}</div>
                        </button>
                      </div>

                      {/* EN Standards */}
                      <div className="lg:col-span-3">
                        <div className="font-mono text-xs font-semibold text-[#111214]">
                          {item.standards}
                        </div>
                        <div className="text-[11px] text-[#111214]/55 mt-0.5">
                          {item.wholesaleNote}
                        </div>
                      </div>

                      {/* Action */}
                      <div className="lg:col-span-3 flex items-center lg:justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setExpandedId(expanded ? null : item.id)}
                          className="h-9 px-3 border border-[#111214]/20 hover:border-[#111214] text-xs font-mono uppercase text-[#111214] cursor-pointer"
                        >
                          {expanded ? "Gizle" : "Detay"}
                        </button>
                        <button
                          type="button"
                          onClick={() => onAddToQuote(item, 10)}
                          className={`h-9 px-4 font-mono text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                            inQuote
                              ? "bg-[#111214] text-white"
                              : "bg-[#E63B1E] hover:bg-[#111214] text-white"
                          }`}
                        >
                          {inQuote ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              +10 Ekle
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" />
                              Teklife Ekle
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Inline Technical Spec Drawer */}
                    {expanded && (
                      <div className="px-5 pb-5 pt-2 bg-[#F4F3EF] border-t border-[#111214]/10 grid grid-cols-1 md:grid-cols-12 gap-4">
                        <div className="md:col-span-2 font-mono text-[11px] uppercase tracking-wider text-[#111214]/50">
                          Teknik Detaylar
                        </div>
                        <div className="md:col-span-10 grid grid-cols-1 sm:grid-cols-3 gap-3">
                          {item.details.map((d) => (
                            <div
                              key={d}
                              className="p-3 bg-white border border-[#111214]/10 text-xs text-[#111214]/85"
                            >
                              {d}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>
    </>
  );
}
