import { MapPin, Phone, Mail, Clock, Navigation, Star, MessageCircle } from "lucide-react";
import { COMPANY } from "@/data/catalog";

export function ContactLocationSection() {
  return (
    <section id="iletisim" className="py-20 bg-[#F8F9FA] border-t border-slate-200 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <span className="inline-block font-mono text-xs font-semibold uppercase tracking-widest text-orange-600 mb-2">
            Mağaza &amp; İletişim
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0E1116]">
            Kartal Merkez Mağazamız &amp; Kurumsal İletişim
          </h2>
          <p className="mt-3 text-slate-600 text-base">
            Ürünlerimizi yerinde incelemek, numune talep etmek veya doğrudan teslimat almak için
            Kartal / İstanbul adresimizi ziyaret edebilirsiniz.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Details Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between shadow-xs">
            <div className="space-y-6">
              {/* Rating Header */}
              <div className="flex items-center justify-between pb-5 border-b border-slate-100">
                <div>
                  <h3 className="text-lg font-extrabold text-[#0E1116]">{COMPANY.name}</h3>
                  <p className="text-xs text-slate-500">İş Güvenliği ve Sağlığı Tedarikçisi</p>
                </div>
                <div className="text-right">
                  <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-700 font-bold text-sm">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                    {COMPANY.rating}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    {COMPANY.reviewCount} Google yorumu
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-mono font-semibold uppercase text-slate-400">
                      Adres
                    </div>
                    <div className="text-sm font-semibold text-[#0E1116]">{COMPANY.address}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{COMPANY.addressNote}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-mono font-semibold uppercase text-slate-400">
                      Telefon &amp; Kurumsal Hat
                    </div>
                    <a
                      href={COMPANY.phoneHref}
                      className="block text-sm font-mono font-bold text-[#0E1116] hover:text-orange-600 transition-colors"
                    >
                      {COMPANY.phoneDisplay}
                    </a>
                    <a
                      href={`https://wa.me/${COMPANY.whatsappDigits}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-xs font-mono text-slate-600 hover:text-emerald-600 mt-0.5"
                    >
                      WhatsApp: {COMPANY.whatsappDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-mono font-semibold uppercase text-slate-400">
                      E-posta
                    </div>
                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="text-sm font-semibold text-[#0E1116] hover:text-orange-600 transition-colors"
                    >
                      {COMPANY.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-mono font-semibold uppercase text-slate-400">
                      Çalışma Saatleri
                    </div>
                    <div className="text-sm font-semibold text-[#0E1116]">{COMPANY.hours}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 grid grid-cols-2 gap-3">
              <a
                href={COMPANY.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#0E1116] hover:bg-orange-600 text-white text-sm font-semibold transition-colors"
              >
                <Navigation className="w-4 h-4" />
                Yol Tarifi Al
              </a>
              <a
                href={`https://wa.me/${COMPANY.whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-slate-200 shadow-xs min-h-[380px] bg-slate-200">
            <iframe
              title="Atlas İş Güvenliği Kartal İstanbul Haritası"
              src={COMPANY.mapEmbedUrl}
              className="w-full h-full min-h-[380px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
