"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  Search,
  Plus,
  Check,
  SlidersHorizontal,
  X,
  ShieldCheck,
  Building2,
  Eye,
} from "lucide-react";
import {
  CATEGORIES,
  PRODUCTS,
  type CategoryId,
  type Product,
} from "@/data/catalog";

interface CatalogSectionProps {
  quoteIds: string[];
  onAddToQuote: (product: Product, quantity?: number) => void;
}

const BRANDS = ["Tümü", "3M", "UVEX", "SARA", "Atlas Pro"] as const;

export function CatalogSection({ quoteIds, onAddToQuote }: CatalogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>("all");
  const [selectedBrand, setSelectedBrand] = useState<(typeof BRANDS)[number]>("Tümü");
  const [query, setQuery] = useState("");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [modalQty, setModalQty] = useState(10);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const catMatch = selectedCategory === "all" || product.category === selectedCategory;
      const brandMatch = selectedBrand === "Tümü" || product.brand === selectedBrand;
      const searchMatch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.sku.toLowerCase().includes(q) ||
        product.summary.toLowerCase().includes(q) ||
        product.brand.toLowerCase().includes(q) ||
        product.standards.some((s) => s.toLowerCase().includes(q));
      return catMatch && brandMatch && searchMatch;
    });
  }, [selectedCategory, selectedBrand, query]);

  const openModal = (product: Product) => {
    setActiveProduct(product);
    setModalQty(10);
  };

  return (
    <section id="katalog" className="py-20 bg-[#F8F9FA] scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-block font-mono text-xs font-semibold uppercase tracking-widest text-orange-600 mb-2">
              KKD Ürün Kataloğu
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0E1116]">
              Geniş Ürün Yelpazesiyle Tam Saha Koruması
            </h2>
            <p className="mt-3 text-slate-600 text-base leading-relaxed">
              Kafa, göz/yüz, kulak ve solunum koruyuculardan iş eldivenlerine, iş ayakkabılarından
              yüksekte çalışma, trafik ve kilitleme-etiketleme (LOTO) sistemlerine kadar tüm
              ihtiyaçlarınızı seçip tek tıkla teklif listenize ekleyin.
            </p>
          </div>

          {/* Search Input */}
          <div className="w-full lg:w-80 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ürün, marka veya EN kodu ara (örn. EN 388)..."
              className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500 transition-all"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                aria-label="Aramayı temizle"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-5">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer border ${
                  active
                    ? "bg-[#0E1116] text-white border-[#0E1116] shadow-sm"
                    : "bg-white text-slate-700 border-slate-200 hover:border-orange-400 hover:text-orange-600"
                }`}
              >
                {cat.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Brand Filter Strip & Result Count */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-slate-200">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Marka:
            </span>
            {BRANDS.map((brand) => {
              const active = selectedBrand === brand;
              return (
                <button
                  key={brand}
                  type="button"
                  onClick={() => setSelectedBrand(brand)}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-orange-600 text-white"
                      : "bg-slate-200/70 text-slate-700 hover:bg-slate-300/70"
                  }`}
                >
                  {brand}
                </button>
              );
            })}
          </div>
          <div className="text-xs font-mono text-slate-500">
            {filteredProducts.length} ürün listeleniyor
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">
            <p className="text-slate-700 font-semibold">
              Seçtiğiniz filtrelere uygun ürün bulunamadı.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                setSelectedBrand("Tümü");
                setQuery("");
              }}
              className="mt-4 px-4 py-2 rounded-lg bg-[#0E1116] text-white text-sm font-semibold hover:bg-orange-600 transition-colors cursor-pointer"
            >
              Filtreleri Sıfırla
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => {
              const inQuote = quoteIds.includes(product.id);
              return (
                <article
                  key={product.id}
                  className="group bg-white rounded-2xl border border-slate-200/90 hover:border-orange-400/80 shadow-xs hover:shadow-lg transition-all duration-200 flex flex-col overflow-hidden"
                >
                  {/* Image Header */}
                  <div
                    onClick={() => openModal(product)}
                    className="relative aspect-[4/3] bg-slate-900 overflow-hidden cursor-pointer"
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/15" />

                    {/* Brand Badge */}
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#0E1116]/90 backdrop-blur-sm text-white text-xs font-mono font-bold tracking-wide">
                      {product.brand}
                    </span>

                    {/* SKU */}
                    <span className="absolute top-3 right-3 px-2 py-1 rounded-md bg-white/90 text-slate-800 text-[11px] font-mono font-semibold">
                      {product.sku}
                    </span>

                    {/* Quick Preview Overlay */}
                    <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/95 text-[#0E1116] text-xs font-semibold shadow-sm">
                        <Eye className="w-3.5 h-3.5 text-orange-600" />
                        Detay
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex-1 flex flex-col">
                    {/* EN Standards */}
                    <div className="flex flex-wrap gap-1.5 mb-2.5">
                      {product.standards.map((std) => (
                        <span
                          key={std}
                          className="px-2 py-0.5 rounded bg-orange-50 border border-orange-200/80 text-orange-800 text-[11px] font-mono font-semibold"
                        >
                          {std}
                        </span>
                      ))}
                    </div>

                    <h3
                      onClick={() => openModal(product)}
                      className="text-base font-bold text-[#0E1116] group-hover:text-orange-600 transition-colors cursor-pointer leading-snug"
                    >
                      {product.name}
                    </h3>

                    <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2">
                      {product.summary}
                    </p>

                    <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1 font-medium text-slate-600">
                        <Building2 className="w-3.5 h-3.5 text-orange-500" />
                        {product.minWholesale}
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="mt-4 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onAddToQuote(product, 10)}
                        className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                          inQuote
                            ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                            : "bg-[#0E1116] hover:bg-orange-600 text-white"
                        }`}
                      >
                        {inQuote ? (
                          <>
                            <Check className="w-4 h-4" />
                            Listede (+10 Ekle)
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4" />
                            Teklif Listesine Ekle
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => openModal(product)}
                        className="px-3 py-2.5 rounded-xl border border-slate-200 hover:border-slate-400 text-slate-700 text-sm font-semibold transition-colors cursor-pointer"
                      >
                        İncele
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Product Technical Detail Modal */}
      {activeProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs"
          onClick={() => setActiveProduct(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 sm:h-64 bg-slate-900 shrink-0">
              <Image
                src={activeProduct.image}
                alt={activeProduct.name}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <button
                type="button"
                onClick={() => setActiveProduct(null)}
                className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Kapat"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-5 right-5">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="px-2.5 py-0.5 rounded bg-orange-600 text-white text-xs font-mono font-bold">
                    {activeProduct.brand}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-white/20 backdrop-blur-sm text-white text-xs font-mono">
                    {activeProduct.sku}
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-white leading-snug">
                  {activeProduct.name}
                </h3>
              </div>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              {/* Standards */}
              <div className="flex flex-wrap gap-1.5">
                {activeProduct.standards.map((std) => (
                  <span
                    key={std}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-orange-50 border border-orange-200 text-orange-800 text-xs font-mono font-semibold"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {std}
                  </span>
                ))}
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">{activeProduct.summary}</p>

              {/* Technical Specs */}
              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                  Teknik Özellikler
                </h4>
                <ul className="space-y-2">
                  {activeProduct.specs.map((spec) => (
                    <li key={spec} className="flex items-start gap-2 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Usage Areas */}
              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Kullanım Alanları
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeProduct.usageAreas.map((area) => (
                    <span
                      key={area}
                      className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              {/* Wholesale CTA Bar */}
              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <label htmlFor="modal-qty" className="text-xs font-semibold text-slate-600">
                    Talep Adedi:
                  </label>
                  <input
                    id="modal-qty"
                    type="number"
                    min={1}
                    value={modalQty}
                    onChange={(e) => setModalQty(Math.max(1, Number(e.target.value) || 1))}
                    className="w-20 px-2.5 py-1.5 rounded-lg border border-slate-300 text-sm font-mono font-semibold text-center"
                  />
                  <span className="text-xs text-slate-500">{activeProduct.minWholesale}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onAddToQuote(activeProduct, modalQty);
                    setActiveProduct(null);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Teklif Listesine Ekle
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
