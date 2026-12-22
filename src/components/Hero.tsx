import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Building2, Award, Star, MapPin } from "lucide-react";
import { COMPANY } from "@/data/catalog";

export function Hero() {
  return (
    <section className="relative bg-[#071426] text-white overflow-hidden">
      {/* Full-bleed Industrial Editorial Photo with Multi-Layer Executive Scrim */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-safety.jpg"
          alt="Atlas İş Güvenliği kurumsal KKD ve iş güvenliği çözümleri"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center lg:object-[76%_center] scale-[1.01]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071426] via-[#071426]/92 lg:via-[#071426]/80 to-[#071426]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071426] via-transparent to-[#071426]/35" />
        {/* Subtle Warm Executive Glow */}
        <div className="absolute -left-24 top-1/4 w-[480px] h-[480px] rounded-full bg-amber-500/10 blur-[120px] pointer-events-none" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-20 lg:pt-28 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7 animate-fade-up">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.08] backdrop-blur-md border border-white/15 mb-6">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span className="text-xs font-mono uppercase tracking-wider text-amber-300">
                CE &amp; EN Standartlı KKD Tedarikçisi
              </span>
              <span className="text-white/25">·</span>
              <span className="text-xs text-slate-300">Kartal / İstanbul</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-[-0.025em] leading-[1.08] text-white">
              İş Güvenliğinde Güvenilir{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500">
                Kurumsal Çözüm Ortağınız
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-200/90 leading-relaxed max-w-xl">
              İstanbul merkezli <strong className="text-white font-semibold">Atlas İş Güvenliği</strong>;
              3M, UVEX ve SARA başta olmak üzere sertifikalı kişisel koruyucu donanım, teknik iş
              kıyafetleri, yüksekte çalışma, trafik ve LOTO ekipmanlarında bireysel ve kurumsal
              toptan tedarik sunar.
            </p>

            {/* Primary CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link
                href="/urunler"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-[#071426] text-sm font-bold shadow-lg shadow-amber-500/20 transition-all"
              >
                Ürün Gruplarını İncele
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/teklif"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-white/25 bg-white/[0.08] hover:bg-white/[0.16] backdrop-blur-md text-white text-sm font-semibold transition-all"
              >
                Kurumsal Teklif Oluştur
              </Link>
            </div>
          </div>

          {/* Right Floating Executive Location / Rating Glass Card */}
          <div className="lg:col-span-5 hidden lg:flex justify-end">
            <div className="w-80 rounded-2xl bg-[#071426]/75 backdrop-blur-xl border border-white/15 p-5 shadow-2xl">
              <div className="flex items-center justify-between pb-3.5 border-b border-white/10">
                <span className="text-[11px] font-mono uppercase tracking-widest text-amber-400">
                  Kartal Merkez Mağaza
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-white">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  {COMPANY.ratingDisplay} ({COMPANY.reviewCount})
                </span>
              </div>
              <div className="py-3.5 space-y-2 text-xs text-slate-300">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span className="leading-relaxed text-white/90">{COMPANY.address}</span>
                </div>
                <div className="font-mono text-[11px] text-slate-400 pl-6">{COMPANY.hours}</div>
              </div>
              <Link
                href="/iletisim"
                className="mt-1 w-full py-2.5 rounded-lg bg-white/10 hover:bg-amber-500 hover:text-[#071426] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                Konum &amp; İletişim Bilgileri
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Corporate Metric Bar */}
      <div className="relative border-t border-white/10 bg-[#050E1B]/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">CE &amp; EN Standartları</div>
              <div className="text-xs text-slate-400">AB 2016/425 belgeli stok</div>
            </div>
          </div>
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">3M · UVEX · SARA</div>
              <div className="text-xs text-slate-400">Global KKD markaları</div>
            </div>
          </div>
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">Kurumsal &amp; Toptan</div>
              <div className="text-xs text-slate-400">Özel iskonto ve teklif usulü</div>
            </div>
          </div>
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0">
              <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">
                {COMPANY.ratingDisplay} / 5 Google
              </div>
              <div className="text-xs text-slate-400">{COMPANY.reviewCount} doğrulanmış yorum</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
