"use client";

import { useState, type FormEvent } from "react";
import { Send, MessageCircle, Check } from "lucide-react";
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
  "Otomotiv & Metal",
  "Bireysel Alım",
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

  const buildSummary = () => {
    const itemsText =
      quoteItems.length > 0
        ? quoteItems
            .map((i, idx) => `${idx + 1}. ${i.item.name} (${i.item.sku}) - ${i.quantity} adet`)
            .join("\n")
        : "Not bölümündeki talepler için fiyat teklifi isteniyor.";

    return `Atlas İş Güvenliği Teklif Talebi\nAd Soyad: ${name}\nFirma: ${company || "Bireysel"}\nTelefon: ${phone}\nE-posta: ${email}\nSektör: ${sector}\n\nÜrünler:\n${itemsText}\n\nNot: ${notes || "-"}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="teklif" className="bg-[#F4F3EF] border-b border-[#111214]/15 scroll-mt-24">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Wholesale Terms */}
        <div className="lg:col-span-5 px-4 sm:px-6 lg:px-10 py-16 lg:py-20 border-b lg:border-b-0 lg:border-r border-[#111214]/15 flex flex-col justify-between">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-[#E63B1E] font-semibold">
              04 / KURUMSAL &amp; TOPTAN SATIŞ
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#111214] mt-1">
              TEKLİF USULÜ SİPARİŞ VE ÖZEL İSKONTO
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#111214]/75 leading-relaxed">
              Bireysel mağaza satışlarının yanında fabrika, şantiye ve kurumsal satın alma
              ekiplerine koli bazlı iskonto, yazılı proforma ve düzenli KKD tedariki sağlıyoruz.
            </p>

            <dl className="mt-10 divide-y divide-[#111214]/15 border-y border-[#111214]/15">
              {[
                ["Fiyatlandırma", "Toptan adet ve koli bazlı özel kurumsal iskonto"],
                ["Belgelendirme", "CE uygunluk beyanı ve EN teknik föy teslimi"],
                ["Logo Uygulama", "Baret, Hi-Vis yelek ve iş elbisesinde baskı / nakış"],
                ["Teslimat", "Kartal mağazadan elden teslim veya Türkiye geneli sevkiyat"],
              ].map(([k, v]) => (
                <div key={k} className="py-4 grid grid-cols-12 gap-3">
                  <dt className="col-span-4 font-mono text-xs font-bold uppercase text-[#111214]">
                    {k}
                  </dt>
                  <dd className="col-span-8 text-sm text-[#111214]/75">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-8 pt-6 font-mono text-xs text-[#111214]/65">
            Doğrudan kurumsal hat:{" "}
            <a href={COMPANY.phoneHref} className="text-[#111214] font-bold underline">
              {COMPANY.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Right: Sharp RFQ Form */}
        <div className="lg:col-span-7 px-4 sm:px-6 lg:px-10 py-16 lg:py-20 bg-white">
          {/* Selected Items Bar */}
          <div className="mb-8 p-4 bg-[#F4F3EF] border border-[#111214]/15 flex flex-wrap items-center justify-between gap-3">
            <div className="font-mono text-xs">
              <span className="font-bold text-[#111214]">
                SEÇİLİ ÜRÜNLER: {quoteItems.length} KALEM
              </span>
              {quoteItems.length > 0 && (
                <span className="block text-[#111214]/60 mt-0.5">
                  {quoteItems
                    .slice(0, 2)
                    .map((i) => `${i.item.sku} (${i.quantity} ad.)`)
                    .join(" · ")}
                  {quoteItems.length > 2 ? ` +${quoteItems.length - 2} kalem` : ""}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={onOpenDrawer}
              className="px-3 py-1.5 border border-[#111214] bg-white hover:bg-[#111214] hover:text-white font-mono text-xs font-semibold uppercase transition-colors cursor-pointer"
            >
              Listeyi Aç
            </button>
          </div>

          {submitted ? (
            <div className="p-8 border border-[#111214] bg-[#F4F3EF] space-y-5">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase text-[#E63B1E]">
                <Check className="w-4 h-4" />
                TEKLİF ÖZETİ HAZIR
              </div>
              <h3 className="font-display text-3xl font-extrabold uppercase text-[#111214]">
                TALEBİNİZİ HEMEN İLETİN
              </h3>
              <p className="text-sm text-[#111214]/75">
                Hazırlanan teklif özetini WhatsApp veya e-posta üzerinden doğrudan satış ekibimize
                gönderin.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={`https://wa.me/${COMPANY.whatsappDigits}?text=${encodeURIComponent(
                    buildSummary()
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-11 px-5 bg-[#111214] hover:bg-[#E63B1E] text-white font-mono text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp ile Gönder
                </a>
                <a
                  href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(
                    `Teklif Talebi - ${company || name}`
                  )}&body=${encodeURIComponent(buildSummary())}`}
                  className="inline-flex items-center gap-2 h-11 px-5 border border-[#111214] bg-white hover:bg-[#111214] hover:text-white text-[#111214] font-mono text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  <Send className="w-4 h-4" />
                  E-posta ile Gönder
                </a>
              </div>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="font-mono text-xs underline text-[#111214]/60 hover:text-[#111214] cursor-pointer"
              >
                Formu düzenle
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="f-name" className="block font-mono text-[11px] uppercase font-bold text-[#111214] mb-1.5">
                    Ad Soyad *
                  </label>
                  <input
                    id="f-name"
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ahmet Yılmaz"
                    className="w-full h-11 px-3.5 border border-[#111214]/25 bg-[#F4F3EF]/50 text-sm text-[#111214] focus:outline-none focus:border-[#111214]"
                  />
                </div>
                <div>
                  <label htmlFor="f-company" className="block font-mono text-[11px] uppercase font-bold text-[#111214] mb-1.5">
                    Firma Adı
                  </label>
                  <input
                    id="f-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Firma / Şantiye Adı"
                    className="w-full h-11 px-3.5 border border-[#111214]/25 bg-[#F4F3EF]/50 text-sm text-[#111214] focus:outline-none focus:border-[#111214]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="f-phone" className="block font-mono text-[11px] uppercase font-bold text-[#111214] mb-1.5">
                    Telefon *
                  </label>
                  <input
                    id="f-phone"
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="05XX XXX XX XX"
                    className="w-full h-11 px-3.5 border border-[#111214]/25 bg-[#F4F3EF]/50 text-sm font-mono text-[#111214] focus:outline-none focus:border-[#111214]"
                  />
                </div>
                <div>
                  <label htmlFor="f-email" className="block font-mono text-[11px] uppercase font-bold text-[#111214] mb-1.5">
                    E-posta *
                  </label>
                  <input
                    id="f-email"
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="satinalma@firma.com"
                    className="w-full h-11 px-3.5 border border-[#111214]/25 bg-[#F4F3EF]/50 text-sm text-[#111214] focus:outline-none focus:border-[#111214]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="f-sector" className="block font-mono text-[11px] uppercase font-bold text-[#111214] mb-1.5">
                  Sektör
                </label>
                <select
                  id="f-sector"
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className="w-full h-11 px-3.5 border border-[#111214]/25 bg-[#F4F3EF]/50 text-sm text-[#111214] focus:outline-none focus:border-[#111214]"
                >
                  {SECTORS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="f-notes" className="block font-mono text-[11px] uppercase font-bold text-[#111214] mb-1.5">
                  Ürünler, Adetler veya Beden Dağılımı
                </label>
                <textarea
                  id="f-notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Örn: 50 adet 3M baret, 120 çift UVEX eldiven, 30 adet SARA Hi-Vis parka..."
                  className="w-full p-3.5 border border-[#111214]/25 bg-[#F4F3EF]/50 text-sm text-[#111214] focus:outline-none focus:border-[#111214]"
                />
              </div>

              <button
                type="submit"
                className="w-full h-12 bg-[#E63B1E] hover:bg-[#111214] text-white font-mono text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer"
              >
                Teklif Özeti Oluştur
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
