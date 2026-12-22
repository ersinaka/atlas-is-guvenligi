"use client";

import { X, Trash2, Plus, Minus, MessageCircle, ArrowRight } from "lucide-react";
import { COMPANY, type CatalogItem } from "@/data/catalog";

export interface QuoteItem {
  item: CatalogItem;
  quantity: number;
}

interface QuoteDrawerProps {
  open: boolean;
  items: QuoteItem[];
  onClose: () => void;
  onUpdateQty: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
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
      (q, idx) => `${idx + 1}. ${q.item.name} (${q.item.sku}) - ${q.quantity} adet`
    );
    const text = `Merhaba Atlas İş Güvenliği,\nAşağıdaki ürünler için fiyat teklifi rica ediyorum:\n\n${lines.join(
      "\n"
    )}`;
    return `https://wa.me/${COMPANY.whatsappDigits}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#111214]/65"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md bg-[#F4F3EF] h-full border-l border-[#111214] flex flex-col"
        onClick={(e) => e.stopPropagation()}
        aria-label="Teklif Listesi"
      >
        {/* Header */}
        <div className="px-6 py-4 bg-[#111214] text-white flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold uppercase tracking-wide">
              TEKLİF LİSTESİ
            </h2>
            <p className="font-mono text-[11px] text-white/60">
              {items.length} KALEM · {totalUnits} ADET
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 border border-white/20 hover:bg-white hover:text-[#111214] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Kapat"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto divide-y divide-[#111214]/15">
          {items.length === 0 ? (
            <div className="p-10 text-center">
              <p className="font-mono text-xs uppercase font-bold text-[#111214]">
                Liste Henüz Boş
              </p>
              <p className="mt-2 text-sm text-[#111214]/65">
                Katalog tablosundan ihtiyacınız olan KKD ürünlerini seçip teklif listenize ekleyin.
              </p>
              <a
                href="#katalog-tablosu"
                onClick={onClose}
                className="inline-block mt-6 px-5 py-2.5 bg-[#111214] text-white font-mono text-xs font-semibold uppercase tracking-wider"
              >
                Kataloğa Git
              </a>
            </div>
          ) : (
            items.map(({ item, quantity }) => (
              <div key={item.id} className="p-5 bg-white">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-mono text-[11px] font-bold text-[#E63B1E]">
                      {item.brand} · {item.sku}
                    </div>
                    <div className="text-sm font-bold text-[#111214] mt-0.5 leading-snug">
                      {item.name}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    className="p-1 text-[#111214]/40 hover:text-[#E63B1E] cursor-pointer"
                    aria-label="Kaldır"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <span className="font-mono text-[11px] text-[#111214]/55">{item.standards}</span>
                  <div className="inline-flex items-center border border-[#111214]/25 bg-[#F4F3EF]">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, Math.max(1, quantity - 5))}
                      className="w-7 h-7 flex items-center justify-center hover:bg-[#111214] hover:text-white cursor-pointer"
                      aria-label="Azalt"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <input
                      type="number"
                      min={1}
                      value={quantity}
                      onChange={(e) =>
                        onUpdateQty(item.id, Math.max(1, Number(e.target.value) || 1))
                      }
                      className="w-12 text-center font-mono text-xs font-bold bg-transparent focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, quantity + 5)}
                      className="w-7 h-7 flex items-center justify-center hover:bg-[#111214] hover:text-white cursor-pointer"
                      aria-label="Artır"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-5 border-t border-[#111214]/15 bg-white space-y-2.5">
            <a
              href="#teklif"
              onClick={onClose}
              className="w-full h-11 bg-[#E63B1E] hover:bg-[#111214] text-white font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
            >
              Teklif Formuna Aktar
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-11 bg-[#111214] hover:bg-[#E63B1E] text-white font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp ile Gönder
            </a>
            <button
              type="button"
              onClick={onClear}
              className="w-full py-1 font-mono text-[11px] uppercase text-[#111214]/55 hover:text-[#E63B1E] cursor-pointer"
            >
              Listeyi Temizle
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
