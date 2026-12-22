"use client";

import { X, Trash2, Plus, Minus, MessageCircle, ArrowRight, ClipboardList } from "lucide-react";
import { COMPANY, type Product } from "@/data/catalog";

export interface QuoteItem {
  product: Product;
  quantity: number;
}

interface QuoteDrawerProps {
  open: boolean;
  items: QuoteItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
  onClear: () => void;
}

export function QuoteDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}: QuoteDrawerProps) {
  if (!open) return null;

  const totalUnits = items.reduce((sum, i) => sum + i.quantity, 0);

  const buildWhatsAppLink = () => {
    const lines = items.map(
      (item, idx) =>
        `${idx + 1}. ${item.product.name} (${item.product.sku}) — ${item.quantity} adet`
    );
    const text = `Merhaba Atlas İş Güvenliği,\nAşağıdaki KKD ürünleri için kurumsal/toptan fiyat teklifi rica ediyorum:\n\n${lines.join(
      "\n"
    )}`;
    return `https://wa.me/${COMPANY.whatsappDigits}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs" onClick={onClose}>
      <aside
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
        aria-label="Teklif Listesi"
      >
        {/* Header */}
        <div className="px-6 py-4 bg-[#0E1116] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ClipboardList className="w-5 h-5 text-orange-400" />
            <div>
              <h2 className="text-base font-bold">Teklif Listem</h2>
              <p className="text-xs text-slate-400 font-mono">
                {items.length} kalem · {totalUnits} adet
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Teklif listesini kapat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-6">
              <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
                <ClipboardList className="w-7 h-7 text-slate-400" />
              </div>
              <p className="font-bold text-slate-800">Teklif listeniz henüz boş</p>
              <p className="mt-1.5 text-sm text-slate-500">
                Katalogdan ihtiyacınız olan KKD ve iş kıyafeti ürünlerini ekleyerek hızlıca toptan
                teklif alabilirsiniz.
              </p>
              <a
                href="#katalog"
                onClick={onClose}
                className="mt-5 px-4 py-2.5 rounded-xl bg-[#0E1116] text-white text-sm font-semibold hover:bg-orange-600 transition-colors"
              >
                Kataloğa Göz At
              </a>
            </div>
          ) : (
            items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col gap-2.5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-mono font-bold text-orange-600">
                      {product.brand} · {product.sku}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 leading-snug">
                      {product.name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(product.id)}
                    className="p-1 text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                    aria-label="Ürünü kaldır"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500">{product.standards.slice(0, 2).join(" · ")}</span>
                  <div className="inline-flex items-center rounded-lg border border-slate-300 bg-white overflow-hidden">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(product.id, Math.max(1, quantity - 5))}
                      className="px-2 py-1 hover:bg-slate-100 text-slate-700 cursor-pointer"
                      aria-label="Adet azalt"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <input
                      type="number"
                      min={1}
                      value={quantity}
                      onChange={(e) =>
                        onUpdateQty(product.id, Math.max(1, Number(e.target.value) || 1))
                      }
                      className="w-14 text-center text-xs font-mono font-bold text-slate-900 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => onUpdateQty(product.id, quantity + 5)}
                      className="px-2 py-1 hover:bg-slate-100 text-slate-700 cursor-pointer"
                      aria-label="Adet artır"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Actions */}
        {items.length > 0 && (
          <div className="p-5 border-t border-slate-200 bg-white space-y-2.5">
            <a
              href="#kurumsal-teklif"
              onClick={onClose}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-sm font-semibold transition-colors"
            >
              Teklif Formuna Aktar
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp ile Hızlı Gönder
            </a>
            <button
              type="button"
              onClick={onClear}
              className="w-full text-center text-xs font-medium text-slate-500 hover:text-red-600 py-1 cursor-pointer"
            >
              Listeyi Temizle
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
