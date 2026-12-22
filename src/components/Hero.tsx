import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Building2, Award, Star } from "lucide-react";
import { COMPANY } from "@/data/catalog";

export function Hero() {
  return (
    <section className="relative bg-[#0B1F3A] text-white overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-safety.jpg"
          alt="Atlas İş Güvenliği kurumsal KKD ve iş güvenliği çözümleri"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center lg:object-[78%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3A] via-[#0B1F3A]/92 lg:via-[#0B1F3A]/82 to-[#0B1F3A]/30" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-wider uppercase text-amber-400 mb-4">
            <span className="w-8 h-px bg-amber-400" />
            İstanbul Kartal Merkezli Kurumsal KKD Tedarikçisi
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.14] text-white">
            İş Güvenliğinde Güvenilir Kurumsal Çözüm Ortağınız
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
            Atlas İş Güvenliği; CE ve ilgili EN standartlarına uygun kişisel koruyucu donanım
            (KKD), teknik iş kıyafetleri, yüksekte çalışma, trafik ve LOTO ekipmanlarında bireysel
            ve kurumsal toptan tedarik sunar.
          </p>

          <div className="mt-8 flex flex-wrap gap-3.5">
            <Link
              href="/urunler"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold transition-colors"
            >
              Ürün Gruplarını İncele
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/teklif"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors"
            >
              Kurumsal Teklif Oluştur
            </Link>
          </div>
        </div>
      </div>

      {/* Corporate Trust Bar */}
      <div className="relative border-t border-white/15 bg-[#08172B]/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
            <div>
              <div className="text-sm font-bold text-white">CE &amp; EN Standartları</div>
              <div className="text-xs text-slate-300">AB 2016/425 uyumlu belgeli stok</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Award className="w-5 h-5 text-amber-400 shrink-0" />
            <div>
              <div className="text-sm font-bold text-white">3M · UVEX · SARA</div>
              <div className="text-xs text-slate-300">Öne çıkan global KKD markaları</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Building2 className="w-5 h-5 text-amber-400 shrink-0" />
            <div>
              <div className="text-sm font-bold text-white">Kurumsal &amp; Toptan</div>
              <div className="text-xs text-slate-300">Özel iskonto ve teklif usulü</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Star className="w-5 h-5 text-amber-400 fill-amber-400 shrink-0" />
            <div>
              <div className="text-sm font-bold text-white">
                {COMPANY.ratingDisplay} / 5 Google Puanı
              </div>
              <div className="text-xs text-slate-300">{COMPANY.reviewCount} doğrulanmış değerlendirme</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
