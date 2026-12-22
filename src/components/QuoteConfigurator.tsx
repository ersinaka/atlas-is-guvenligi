"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { Check, MessageCircle, Send, Printer, CheckCircle2 } from "lucide-react";
import { COMPANY, PRODUCT_GROUPS } from "@/data/catalog";

interface GroupSelection {
  selected: boolean;
  quantity: number;
}

export function QuoteConfigurator() {
  const searchParams = useSearchParams();
  const initialSlug = searchParams.get("grup") || "";

  const [selections, setSelections] = useState<Record<string, GroupSelection>>(() => {
    const init: Record<string, GroupSelection> = {};
    for (const g of PRODUCT_GROUPS) {
      init[g.slug] = {
        selected: initialSlug ? g.slug === initialSlug : g.slug === "kafa-goz-kulak-solunum",
        quantity: 25,
      };
    }
    return init;
  });

  const [logoPrint, setLogoPrint] = useState(false);
  const [ceDocs, setCeDocs] = useState(true);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [ready, setReady] = useState(false);

  const selectedGroups = PRODUCT_GROUPS.filter((g) => selections[g.slug]?.selected);

  const toggleGroup = (slug: string) => {
    setSelections((prev) => ({
      ...prev,
      [slug]: { ...prev[slug], selected: !prev[slug].selected },
    }));
  };

  const updateQty = (slug: string, qty: number) => {
    setSelections((prev) => ({
      ...prev,
      [slug]: { ...prev[slug], quantity: Math.max(1, qty) },
    }));
  };

  const buildSummaryText = () => {
    const itemsBlock =
      selectedGroups.length > 0
        ? selectedGroups
            .map(
              (g, idx) =>
                `${idx + 1}. ${g.title} — Tahmini ${selections[g.slug].quantity} adet/takım`
            )
            .join("\n")
        : "Genel kurumsal KKD tedarik talebi";

    return [
      "ATLAS İŞ GÜVENLİĞİ — KURUMSAL TEKLİF TALEBİ",
      `Ad Soyad: ${name || "-"}`,
      `Firma: ${company || "Bireysel"}`,
      `Telefon: ${phone || "-"}`,
      `E-posta: ${email || "-"}`,
      "",
      "Talep Edilen Ürün Grupları:",
      itemsBlock,
      "",
      `Kurumsal Logo Baskı / Nakış: ${logoPrint ? "Evet, talep ediliyor" : "Hayır"}`,
      `CE / EN Uygunluk Belgeleri: ${ceDocs ? "Evet, teklif ekinde talep ediliyor" : "Standart"}`,
      `Ek Notlar: ${notes || "-"}`,
    ].join("\n");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setReady(true);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left: Multi-Group Selector & Corporate Details */}
      <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-6 print:hidden">
        {/* Step 1: Select Product Groups & Quantities */}
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-[#0B1F3A]">
            1. İhtiyaç Duyduğunuz Ürün Gruplarını Seçin
          </h2>
          <p className="text-xs text-slate-500 mt-1 mb-5">
            Birden fazla ürün grubu işaretleyebilir ve tahmini personel/adet sayısını belirtebilirsiniz.
          </p>

          <div className="space-y-3">
            {PRODUCT_GROUPS.map((g) => {
              const st = selections[g.slug];
              return (
                <div
                  key={g.slug}
                  className={`p-4 rounded-lg border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    st.selected
                      ? "border-[#0B1F3A] bg-[#F6F8FA]"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleGroup(g.slug)}
                    className="flex items-start gap-3 text-left cursor-pointer flex-1"
                  >
                    <span
                      className={`w-5 h-5 rounded flex items-center justify-center shrink-0 mt-0.5 border ${
                        st.selected
                          ? "bg-[#0B1F3A] border-[#0B1F3A] text-white"
                          : "border-slate-300 bg-white"
                      }`}
                    >
                      {st.selected && <Check className="w-3.5 h-3.5" />}
                    </span>
                    <div>
                      <div className="text-sm font-bold text-[#0B1F3A]">{g.title}</div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {g.brands.join(" · ")} — {g.standards.slice(0, 3).join(", ")}
                      </div>
                    </div>
                  </button>

                  {st.selected && (
                    <div className="flex items-center gap-2 pl-8 sm:pl-0 shrink-0">
                      <label htmlFor={`qty-${g.slug}`} className="text-xs font-semibold text-slate-600">
                        Adet:
                      </label>
                      <input
                        id={`qty-${g.slug}`}
                        type="number"
                        min={1}
                        value={st.quantity}
                        onChange={(e) => updateQty(g.slug, Number(e.target.value) || 1)}
                        className="w-20 px-2.5 py-1.5 rounded border border-slate-300 bg-white text-sm font-bold text-center text-[#0B1F3A]"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Extra Corporate Options */}
          <div className="mt-5 pt-5 border-t border-slate-100 flex flex-wrap gap-5">
            <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={logoPrint}
                onChange={(e) => setLogoPrint(e.target.checked)}
                className="w-4 h-4 accent-[#0B1F3A]"
              />
              <span>Kurumsal firma logo baskı / nakış talep ediyorum</span>
            </label>
            <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={ceDocs}
                onChange={(e) => setCeDocs(e.target.checked)}
                className="w-4 h-4 accent-[#0B1F3A]"
              />
              <span>CE &amp; EN uygunluk belgelerini ek olarak istiyorum</span>
            </label>
          </div>
        </div>

        {/* Step 2: Corporate Contact Info */}
        <div className="bg-white rounded-lg border border-slate-200 p-6 space-y-4">
          <h2 className="text-lg font-bold text-[#0B1F3A]">2. Kurumsal İletişim Bilgileri</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="q-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Ad Soyad *
              </label>
              <input
                id="q-name"
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Adınız ve soyadınız"
                className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm focus:outline-none focus:border-[#0B1F3A]"
              />
            </div>
            <div>
              <label htmlFor="q-company" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Firma / Kurum Unvanı
              </label>
              <input
                id="q-company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Örn: Anadolu Sanayi A.Ş."
                className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm focus:outline-none focus:border-[#0B1F3A]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="q-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Telefon / WhatsApp *
              </label>
              <input
                id="q-phone"
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="05XX XXX XX XX"
                className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm focus:outline-none focus:border-[#0B1F3A]"
              />
            </div>
            <div>
              <label htmlFor="q-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                E-posta Adresi *
              </label>
              <input
                id="q-email"
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="satinalma@firma.com"
                className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm focus:outline-none focus:border-[#0B1F3A]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="q-notes" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Marka Tercihi, Beden Dağılımı veya Teslimat Notları
            </label>
            <textarea
              id="q-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Örn: 3M Aura FFP3 maske, UVEX S3 41-44 numara, Kartal şantiye teslim..."
              className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm focus:outline-none focus:border-[#0B1F3A]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded bg-[#0B1F3A] hover:bg-amber-600 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Teklif Özetini Hazırla ve Gönder
          </button>
        </div>
      </form>

      {/* Right: Live Printable Official RFQ Summary */}
      <div className="lg:col-span-5 bg-white rounded-lg border border-slate-200 p-6 sticky top-28">
        <div className="flex items-center justify-between pb-4 border-b border-slate-200">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-amber-600">
              Canlı Teklif Özeti
            </div>
            <h3 className="text-base font-extrabold text-[#0B1F3A] mt-0.5">{COMPANY.name}</h3>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-slate-300 hover:border-[#0B1F3A] text-xs font-semibold text-slate-700 cursor-pointer print:hidden"
          >
            <Printer className="w-3.5 h-3.5" />
            Yazdır / PDF
          </button>
        </div>

        <div className="py-4 space-y-3 text-sm">
          <div className="flex justify-between text-xs text-slate-500">
            <span>Firma / Yetkili:</span>
            <span className="font-semibold text-[#0B1F3A]">
              {company || name || "Henüz girilmedi"}
            </span>
          </div>

          <div className="pt-2 border-t border-slate-100">
            <div className="text-xs font-bold uppercase text-slate-500 mb-2">
              Seçili Ürün Grupları ({selectedGroups.length})
            </div>
            {selectedGroups.length === 0 ? (
              <p className="text-xs text-slate-500">En az bir ürün grubu seçiniz.</p>
            ) : (
              <ul className="space-y-2">
                {selectedGroups.map((g) => (
                  <li
                    key={g.slug}
                    className="flex items-center justify-between gap-2 text-xs py-1.5 border-b border-slate-100 last:border-0"
                  >
                    <span className="font-semibold text-slate-800">{g.shortTitle}</span>
                    <span className="font-bold text-[#0B1F3A] shrink-0">
                      {selections[g.slug].quantity} adet
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="pt-2 border-t border-slate-100 text-xs text-slate-600 space-y-1">
            <div>Logo Baskı / Nakış: {logoPrint ? "Talep Ediliyor" : "Hayır"}</div>
            <div>CE / EN Belgeleri: {ceDocs ? "Teklif Ekinde" : "Standart"}</div>
          </div>
        </div>

        {ready && (
          <div className="mb-4 p-3 rounded bg-emerald-50 border border-emerald-200 flex items-center gap-2 text-xs font-semibold text-emerald-800 print:hidden">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            Teklif talebiniz hazır. Aşağıdan hemen iletebilirsiniz.
          </div>
        )}

        <div className="pt-4 border-t border-slate-200 space-y-2.5 print:hidden">
          <a
            href={`https://wa.me/${COMPANY.whatsappDigits}?text=${encodeURIComponent(
              buildSummaryText()
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-4 rounded bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp ile Gönder
          </a>
          <a
            href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(
              `Kurumsal Teklif Talebi - ${company || name || "Atlas Web"}`
            )}&body=${encodeURIComponent(buildSummaryText())}`}
            className="w-full py-3 px-4 rounded bg-[#0B1F3A] hover:bg-[#163661] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <Send className="w-4 h-4" />
            E-posta ile Gönder
          </a>
        </div>
      </div>
    </div>
  );
}
