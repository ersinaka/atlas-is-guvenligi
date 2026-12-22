import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, Navigation, MessageCircle, Star, ArrowRight } from "lucide-react";
import { COMPANY } from "@/data/catalog";

export const metadata: Metadata = {
  title: "İletişim & Kartal Merkez Mağaza",
  description:
    "Atlas İş Güvenliği Kartal/İstanbul merkez adresi (Cumhuriyet, Önal Sk. No:12), telefon, WhatsApp, çalışma saatleri ve yol tarifi.",
};

export default function IletisimPage() {
  return (
    <main>
      <section className="relative bg-[#071426] bg-corp-grid text-white py-16 lg:py-22 overflow-hidden">
        <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-amber-500/12 blur-[120px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-amber-400 mb-3">
            <span className="w-6 h-0.5 bg-amber-400" />
            İletişim
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight max-w-3xl">
            Kartal Merkez Mağazamız ve İletişim Bilgileri
          </h1>
          <p className="mt-4 text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            Ürünlerimizi yerinde incelemek, mağazadan teslim almak veya kurumsal satın alma
            ekibimizle görüşmek için bize ulaşabilirsiniz.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F6F8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Details */}
          <div className="lg:col-span-5 bg-white rounded-lg border border-slate-200 p-7 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-5 border-b border-slate-100">
                <div>
                  <h2 className="text-lg font-extrabold text-[#0B1F3A]">{COMPANY.name}</h2>
                  <p className="text-xs text-slate-500">İstanbul Merkez Mağaza &amp; Toptan Satış</p>
                </div>
                <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  {COMPANY.ratingDisplay} ({COMPANY.reviewCount})
                </div>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                  <div>
                    <div className="text-xs font-semibold text-slate-400">Adres</div>
                    <div className="font-semibold text-[#0B1F3A]">{COMPANY.address}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{COMPANY.addressNote}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                  <div>
                    <div className="text-xs font-semibold text-slate-400">Telefon &amp; WhatsApp</div>
                    <a
                      href={COMPANY.phoneHref}
                      className="block font-bold text-[#0B1F3A] hover:text-amber-700"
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
                      className="font-semibold text-[#0B1F3A] hover:text-amber-700"
                    >
                      {COMPANY.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                  <div>
                    <div className="text-xs font-semibold text-slate-400">Çalışma Saatleri</div>
                    <div className="font-semibold text-[#0B1F3A]">{COMPANY.hours}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-5 border-t border-slate-100">
              <div className="grid grid-cols-2 gap-3">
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
              <Link
                href="/teklif"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold transition-colors"
              >
                Kurumsal Teklif Oluştur
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Interactive Google Map */}
          <div className="lg:col-span-7 rounded-lg overflow-hidden border border-slate-200 bg-slate-200 min-h-[460px]">
            <iframe
              title="Atlas İş Güvenliği Kartal İstanbul Haritası"
              src={COMPANY.mapEmbedUrl}
              className="w-full h-full min-h-[460px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
