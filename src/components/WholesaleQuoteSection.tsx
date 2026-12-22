"use client";

import { useState, type FormEvent } from "react";
import {
  Building2,
  Percent,
  FileSpreadsheet,
  Truck,
  Send,
  CheckCircle2,
  MessageCircle,
  ClipboardList,
} from "lucide-react";
import { COMPANY } from "@/data/catalog";
import type { QuoteItem } from "./QuoteDrawer";

interface WholesaleQuoteSectionProps {
  quoteItems: QuoteItem[];
  onOpenDrawer: () => void;
}

const SECTORS = [
  "İnşaat & Taahhüt",
  "Üretim & Fabrika",
  "Lojistik & Depolama",
  "Enerji & Petrokimya",
  "Tersane & Denizcilik",
  "Otomotiv & Metal İşleme",
  "Diğer / Bireysel",
];

export function WholesaleQuoteSection({
  quoteItems,
  onOpenDrawer,
}: WholesaleQuoteSectionProps) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [sector, setSector] = useState(SECTORS[0]);
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const buildSummaryText = () => {
    const itemsText =
      quoteItems.length > 0
        ? quoteItems
            .map(
              (i, idx) =>
                `${idx + 1}. ${i.product.name} (${i.product.sku}) — ${i.quantity} adet`
            )
            .join("\n")
        : "Belirtilen ürün notu üzerinden teklif talep ediliyor.";

    return `Atlas İş Güvenliği Teklif Talebi\nAd Soyad: ${name}\nFirma: ${company || "Bireysel"}\nTelefon: ${phone}\nE-posta: ${email}\nSektör: ${sector}\n\nÜrünler:\n${itemsText}\n\nNotlar: ${notes || "-"}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="kurumsal-teklif" className="py-20 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: B2B Wholesale Value */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="inline-block font-mono text-xs font-semibold uppercase tracking-widest text-orange-600 mb-2">
                Kurumsal &amp; Toptan Satış
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0E1116]">
                Özel İskonto ve Teklif Usulü Sipariş Desteği
              </h2>
              <p className="mt-3 text-slate-600 text-base leading-relaxed">
                Bireysel mağaza alımlarının yanında fabrika, şantiye ve kurumsal satın alma
                departmanlarına özel toptan fiyatlandırma, düzenli KKD tedariki ve proje bazlı
                teklif çözümleri sunuyoruz.
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  icon: Percent,
                  title: "Adet & Koli Bazlı Özel İskonto",
                  desc: "3M, UVEX, SARA ve tüm stok gruplarında kurumsal hacme özel fiyat avantajı.",
                },
                {
                  icon: FileSpreadsheet,
                  title: "Aynı Gün Yazılı Proforma & Teklif",
                  desc: "EN/CE sertifika dosyaları ve teknik föylerle eksiksiz satın alma teklifi.",
                },
                {
                  icon: Building2,
                  title: "Kurumsal Logo Baskı & Nakış",
                  desc: "Baret, yelek, softshell ve iş elbiselerinde firma kurumsal kimlik uygulaması.",
                },
                {
                  icon: Truck,
                  title: "İstanbul İçi Hızlı Teslimat & Türkiye Geneli Kargo",
                  desc: "Kartal merkez depomuzdan aynı gün sevkiyat veya doğrudan mağaza teslimatı.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 p-4 rounded-xl bg-[#F8F9FA] border border-slate-200/80"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#0E1116] text-orange-400 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#0E1116]">{item.title}</h3>
                      <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Interactive RFQ Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-[#F8F9FA] p-6 sm:p-8 shadow-sm">
              {/* Synced Quote Items Banner */}
              <div className="mb-6 p-4 rounded-2xl bg-white border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
                    <ClipboardList className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#0E1116]">
                      Teklif Listenizdeki Ürünler ({quoteItems.length} kalem)
                    </div>
                    <div className="text-xs text-slate-500">
                      {quoteItems.length > 0
                        ? quoteItems
                            .slice(0, 2)
                            .map((i) => `${i.product.brand} ${i.product.sku} (${i.quantity} ad.)`)
                            .join(" · ") +
                          (quoteItems.length > 2 ? ` +${quoteItems.length - 2} kalem daha` : "")
                        : "Katalogdan ürün seçebilir veya doğrudan aşağıya ihtiyacınızı yazabilirsiniz."}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onOpenDrawer}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 hover:border-orange-500 text-xs font-semibold text-slate-700 hover:text-orange-600 transition-colors cursor-pointer"
                >
                  Listeyi Düzenle
                </button>
              </div>

              {submitted ? (
                <div className="p-6 sm:p-8 rounded-2xl bg-white border border-emerald-200 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-extrabold text-[#0E1116]">
                    Teklif Talebiniz Hazırlandı
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Talebinizi tek tıkla doğrudan WhatsApp hattımıza veya kurumsal e-posta
                    adresimize ileterek aynı gün fiyatlandırma alabilirsiniz.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={`https://wa.me/${COMPANY.whatsappDigits}?text=${encodeURIComponent(
                        buildSummaryText()
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      WhatsApp ile Gönder
                    </a>
                    <a
                      href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(
                        `Kurumsal KKD Teklif Talebi - ${company || name}`
                      )}&body=${encodeURIComponent(buildSummaryText())}`}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0E1116] hover:bg-orange-600 text-white text-sm font-semibold transition-colors"
                    >
                      <Send className="w-4 h-4" />
                      E-posta ile Gönder
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-medium text-slate-500 hover:text-slate-800 underline cursor-pointer pt-2"
                  >
                    Formu düzenle / yeni talep oluştur
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="rfq-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Ad Soyad *
                      </label>
                      <input
                        id="rfq-name"
                        required
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Örn. Ahmet Yılmaz"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500"
                      />
                    </div>
                    <div>
                      <label htmlFor="rfq-company" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Firma / Kurum Adı
                      </label>
                      <input
                        id="rfq-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Örn. Anadolu Makina A.Ş."
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="rfq-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Telefon / WhatsApp *
                      </label>
                      <input
                        id="rfq-phone"
                        required
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="05XX XXX XX XX"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500"
                      />
                    </div>
                    <div>
                      <label htmlFor="rfq-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        E-posta Adresi *
                      </label>
                      <input
                        id="rfq-email"
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="satinalma@firma.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="rfq-sector" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Faaliyet Sektörü
                    </label>
                    <select
                      id="rfq-sector"
                      value={sector}
                      onChange={(e) => setSector(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500"
                    >
                      {SECTORS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="rfq-notes" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Talep Detayları, Adetler veya Beden Dağılımı
                    </label>
                    <textarea
                      id="rfq-notes"
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Örn. 50 adet 3M baret, 100 çift UVEX kesilmeye dirençli eldiven, 30 takım logo baskılı Hi-Vis parka..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-semibold text-sm sm:text-base shadow-md shadow-orange-600/20 transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Teklif Talebi Oluştur
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
