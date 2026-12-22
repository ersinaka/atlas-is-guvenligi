"use client";

import { useState, type FormEvent } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Navigation,
  MessageCircle,
  Send,
  CheckCircle2,
  Star,
} from "lucide-react";
import { COMPANY, PRODUCT_GROUPS } from "@/data/catalog";

interface ContactLocationSectionProps {
  preselectedGroup: string;
}

export function ContactLocationSection({ preselectedGroup }: ContactLocationSectionProps) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [selectedGroup, setSelectedGroup] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const activeGroup = selectedGroup || preselectedGroup || PRODUCT_GROUPS[0].title;

  const buildSummary = () =>
    `Atlas İş Güvenliği Kurumsal Teklif Talebi\nAd Soyad: ${name}\nFirma: ${
      company || "Bireysel"
    }\nTelefon: ${phone}\nE-posta: ${email}\nÜrün Grubu: ${activeGroup}\n\nTalep Detayı:\n${
      message || "-"
    }`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="iletisim" className="py-20 bg-[#F6F8FA] scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <div className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-3">
            İletişim ve Teklif Talebi
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A]">
            Kartal Merkez Mağazamız ve Kurumsal İletişim
          </h2>
          <p className="mt-3 text-slate-600 leading-relaxed">
            Toptan fiyat, kurumsal iskonto ve teklif usulü sipariş talepleriniz için formu
            doldurabilir veya doğrudan telefon ve WhatsApp hattımızdan bize ulaşabilirsiniz.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Corporate Contact & Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-lg border border-slate-200 p-6 space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div>
                  <h3 className="text-base font-bold text-[#0B1F3A]">{COMPANY.name}</h3>
                  <p className="text-xs text-slate-500">İstanbul Merkez Mağaza &amp; Toptan Satış</p>
                </div>
                <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  {COMPANY.rating} ({COMPANY.reviewCount})
                </div>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                  <div>
                    <div className="text-xs font-semibold text-slate-400">Adres</div>
                    <div className="font-medium text-slate-800">{COMPANY.address}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                  <div>
                    <div className="text-xs font-semibold text-slate-400">Telefon &amp; WhatsApp</div>
                    <a
                      href={COMPANY.phoneHref}
                      className="block font-semibold text-[#0B1F3A] hover:text-amber-700"
                    >
                      {COMPANY.phoneDisplay}
                    </a>
                    <a
                      href={`https://wa.me/${COMPANY.whatsappDigits}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-xs text-slate-600 hover:text-emerald-700 mt-0.5"
                    >
                      WhatsApp: {COMPANY.whatsappDisplay}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                  <div>
                    <div className="text-xs font-semibold text-slate-400">E-posta</div>
                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="font-medium text-slate-800 hover:text-amber-700"
                    >
                      {COMPANY.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                  <div>
                    <div className="text-xs font-semibold text-slate-400">Çalışma Saatleri</div>
                    <div className="font-medium text-slate-800">{COMPANY.hours}</div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-3">
                <a
                  href={COMPANY.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded bg-[#0B1F3A] hover:bg-[#163661] text-white text-xs font-semibold transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  Yol Tarifi Al
                </a>
                <a
                  href={`https://wa.me/${COMPANY.whatsappDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Clean Natural Google Map */}
            <div className="rounded-lg overflow-hidden border border-slate-200 bg-slate-200 h-64">
              <iframe
                title="Atlas İş Güvenliği Kartal İstanbul Haritası"
                src={COMPANY.mapEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: Corporate Quote & Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-lg border border-slate-200 p-6 sm:p-8">
            <h3 className="text-xl font-bold text-[#0B1F3A]">Kurumsal Teklif ve İletişim Formu</h3>
            <p className="mt-1.5 text-sm text-slate-500 mb-6">
              İhtiyaç duyduğunuz ürün gruplarını ve adet bilgilerini paylaşın, ekibimiz aynı gün
              dönüş yapsın.
            </p>

            {submitted ? (
              <div className="p-6 rounded-lg bg-[#F6F8FA] border border-emerald-200 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-[#0B1F3A]">Teklif Talebiniz Hazır</h4>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Hazırlanan mesajı tek tıkla kurumsal WhatsApp hattımıza veya e-posta adresimize
                  iletebilirsiniz.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={`https://wa.me/${COMPANY.whatsappDigits}?text=${encodeURIComponent(
                      buildSummary()
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp ile Gönder
                  </a>
                  <a
                    href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(
                      `Kurumsal Teklif Talebi - ${company || name}`
                    )}&body=${encodeURIComponent(buildSummary())}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#0B1F3A] hover:bg-[#163661] text-white text-sm font-semibold"
                  >
                    <Send className="w-4 h-4" />
                    E-posta ile Gönder
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs text-slate-500 hover:text-slate-800 underline cursor-pointer pt-2"
                >
                  Formu düzenle
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Ad Soyad *
                    </label>
                    <input
                      id="c-name"
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Adınız ve soyadınız"
                      className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#0B1F3A]"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-company" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Firma Adı
                    </label>
                    <input
                      id="c-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Kurum veya firma unvanı"
                      className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#0B1F3A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Telefon *
                    </label>
                    <input
                      id="c-phone"
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="05XX XXX XX XX"
                      className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#0B1F3A]"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      E-posta *
                    </label>
                    <input
                      id="c-email"
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ornek@firma.com"
                      className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#0B1F3A]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="c-group" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    İlgilenilen Ürün Grubu
                  </label>
                  <select
                    id="c-group"
                    value={activeGroup}
                    onChange={(e) => setSelectedGroup(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm text-slate-900 bg-white focus:outline-none focus:border-[#0B1F3A]"
                  >
                    {PRODUCT_GROUPS.map((g) => (
                      <option key={g.id} value={g.title}>
                        {g.title}
                      </option>
                    ))}
                    <option value="Tüm KKD Grupları / Genel Kurumsal Tedarik">
                      Tüm KKD Grupları / Genel Kurumsal Tedarik
                    </option>
                  </select>
                </div>

                <div>
                  <label htmlFor="c-msg" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Talep Detayları (Ürün, Marka, Adet)
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Örn: 3M baret, UVEX kesilmeye dirençli eldiven veya SARA Hi-Vis iş kıyafeti için adet ve teslimat bilgisi..."
                    className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-[#0B1F3A]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded bg-[#0B1F3A] hover:bg-amber-600 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Teklif Talebi Oluştur
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
