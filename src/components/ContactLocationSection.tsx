import { ArrowUpRight, Phone, MessageCircle, Star } from "lucide-react";
import { COMPANY } from "@/data/catalog";

export function ContactLocationSection() {
  return (
    <section id="iletisim" className="bg-white border-b border-[#111214]/15 scroll-mt-24">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Kartal Showroom Details */}
        <div className="lg:col-span-5 px-4 sm:px-6 lg:px-10 py-16 lg:py-20 border-b lg:border-b-0 lg:border-r border-[#111214]/15 flex flex-col justify-between">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-[#E63B1E] font-semibold">
              05 / MAĞAZA &amp; KONUM
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#111214] mt-1">
              KARTAL / İSTANBUL MERKEZ
            </h2>

            <div className="mt-8 divide-y divide-[#111214]/15 border-y border-[#111214]/15 text-sm">
              <div className="py-4">
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#111214]/50">
                  Adres
                </div>
                <div className="font-semibold text-[#111214] mt-1">{COMPANY.address}</div>
              </div>

              <div className="py-4 grid grid-cols-2 gap-4">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#111214]/50">
                    Telefon
                  </div>
                  <a
                    href={COMPANY.phoneHref}
                    className="font-mono font-bold text-[#111214] hover:text-[#E63B1E] mt-1 block"
                  >
                    {COMPANY.phoneDisplay}
                  </a>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#111214]/50">
                    WhatsApp
                  </div>
                  <a
                    href={`https://wa.me/${COMPANY.whatsappDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono font-bold text-[#111214] hover:text-[#E63B1E] mt-1 block"
                  >
                    {COMPANY.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="py-4 grid grid-cols-2 gap-4">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#111214]/50">
                    E-posta
                  </div>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="font-medium text-[#111214] hover:text-[#E63B1E] mt-1 block break-all"
                  >
                    {COMPANY.email}
                  </a>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#111214]/50">
                    Çalışma Saatleri
                  </div>
                  <div className="font-mono font-medium text-[#111214] mt-1">{COMPANY.hours}</div>
                </div>
              </div>

              <div className="py-4 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#111214]/50">
                  Google Değerlendirmesi
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#111214]">
                  <Star className="w-3.5 h-3.5 fill-[#E63B1E] text-[#E63B1E]" />
                  {COMPANY.rating} / 5 ({COMPANY.reviewCount} yorum)
                </span>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-2">
            <a
              href={COMPANY.mapDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="h-11 bg-[#111214] hover:bg-[#E63B1E] text-white font-mono text-xs font-semibold uppercase flex items-center justify-center gap-1.5 transition-colors"
            >
              Yol Tarifi
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={COMPANY.phoneHref}
              className="h-11 border border-[#111214] hover:bg-[#111214] hover:text-white text-[#111214] font-mono text-xs font-semibold uppercase flex items-center justify-center gap-1.5 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              Ara
            </a>
            <a
              href={`https://wa.me/${COMPANY.whatsappDigits}`}
              target="_blank"
              rel="noopener noreferrer"
              className="h-11 border border-[#111214] hover:bg-[#111214] hover:text-white text-[#111214] font-mono text-xs font-semibold uppercase flex items-center justify-center gap-1.5 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp
            </a>
          </div>
        </div>

        {/* Right: Full-Bleed Industrial Map */}
        <div className="lg:col-span-7 min-h-[420px] bg-[#E5E3DC] relative">
          <iframe
            title="Atlas İş Güvenliği Kartal İstanbul Haritası"
            src={COMPANY.mapEmbedUrl}
            className="w-full h-full min-h-[420px] border-0 map-industrial"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
