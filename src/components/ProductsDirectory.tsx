"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, ArrowRight, X } from "lucide-react";
import { PRODUCT_GROUPS } from "@/data/catalog";

const BRAND_FILTERS = ["Tümü", "3M", "UVEX", "SARA", "Atlas"] as const;

export function ProductsDirectory() {
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState<(typeof BRAND_FILTERS)[number]>("Tümü");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCT_GROUPS.filter((g) => {
      const brandOk =
        brand === "Tümü" ||
        g.brands.some((b) => b.toLowerCase().includes(brand.toLowerCase()));
      const queryOk =
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.shortDesc.toLowerCase().includes(q) ||
        g.standards.some((s) => s.toLowerCase().includes(q)) ||
        g.lines.some(
          (l) =>
            l.name.toLowerCase().includes(q) ||
            l.standard.toLowerCase().includes(q) ||
            l.brand.toLowerCase().includes(q)
        );
      return brandOk && queryOk;
    });
  }, [query, brand]);

  return (
    <div>
      {/* Search & Brand Filter Bar */}
      <div className="bg-white rounded-lg border border-slate-200 p-4 mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ürün, marka veya EN standardı ara (örn. EN 388, S3, LOTO)..."
            className="w-full pl-10 pr-9 py-2.5 rounded border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#0B1F3A]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
              aria-label="Aramayı temizle"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 mr-1">Marka:</span>
          {BRAND_FILTERS.map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBrand(b)}
              className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
                brand === b
                  ? "bg-[#0B1F3A] text-white"
                  : "bg-[#F6F8FA] text-slate-700 hover:bg-slate-200"
              }`}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-lg border border-slate-200 p-12 text-center">
          <p className="text-slate-700 font-semibold">Aramanıza uygun ürün grubu bulunamadı.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setBrand("Tümü");
            }}
            className="mt-4 px-4 py-2 rounded bg-[#0B1F3A] text-white text-sm font-semibold cursor-pointer"
          >
            Filtreleri Temizle
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((group) => (
            <article
              key={group.slug}
              className="bg-white rounded-lg border border-slate-200 overflow-hidden flex flex-col hover:border-[#0B1F3A]/40 hover:shadow-md transition-all"
            >
              <Link
                href={`/urunler/${group.slug}`}
                className="relative aspect-[16/10] bg-slate-900 overflow-hidden block"
              >
                <Image
                  src={group.image}
                  alt={group.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded bg-[#0B1F3A]/90 text-white text-xs font-semibold">
                  {group.brands.join(" · ")}
                </span>
              </Link>

              <div className="p-6 flex-1 flex flex-col">
                <div className="text-xs font-semibold text-amber-700 mb-2">
                  {group.standards.slice(0, 4).join(" · ")}
                </div>
                <Link href={`/urunler/${group.slug}`}>
                  <h2 className="text-lg font-bold text-[#0B1F3A] hover:text-amber-700 transition-colors leading-snug">
                    {group.title}
                  </h2>
                </Link>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                  {group.shortDesc}
                </p>

                <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500">
                  {group.lines.length} öne çıkan ürün serisi · {group.wholesaleNote}
                </div>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <Link
                    href={`/urunler/${group.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] hover:text-amber-700 transition-colors"
                  >
                    Teknik Detaylar
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href={`/teklif?grup=${group.slug}`}
                    className="text-xs font-semibold text-slate-500 hover:text-[#0B1F3A] underline underline-offset-4"
                  >
                    Teklif İste
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
