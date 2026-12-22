"use client";

import Image from "next/image";
import { ArrowRight, ShieldCheck, Star, Building2, Truck, Award } from "lucide-react";
import { COMPANY } from "@/data/catalog";

export function Hero() {
  return (
    <section className="relative bg-[#0E1116] text-white overflow-hidden">
      {/* Background Hero Photo */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-safety.jpg"
          alt="Atlas İş Güvenliği — Endüstriyel KKD ve iş güvenliği uzmanı"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center lg:object-[75%_center]"
        />
        {/* Crisp Left-to-Right Editorial Scrim */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E1116] via-[#0E1116]/90 lg:via-[#0E1116]/75 to-[#0E1116]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E1116] via-transparent to-[#0E1116]/30" />
      </div>

      {/* Main Hero Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
        <div className="max-w-2xl">
          {/* Trust & Location Badge */}
          <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 mb-6">
            <span className="inline-flex items-center gap-1 text-amber-400 font-bold text-xs">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              {COMPANY.rating}
            </span>
            <span className="text-xs text-slate-300">
              ({COMPANY.reviewCount} Google Değerlendirmesi)
            </span>
            <span className="text-white/25">•</span>
            <span className="text-xs font-mono text-orange-300">Kartal / İstanbul</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight leading-[1.1] text-white">
            Sahada Sıfır Taviz:{" "}
            <span className="text-orange-400">CE &amp; EN Standartlı</span> İş Güvenliği Ekipmanları
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
            İstanbul merkezli <strong className="text-white font-semibold">Atlas İş Güvenliği</strong>;
            3M, UVEX ve SARA başta olmak üzere sertifikalı kişisel koruyucu donanım (KKD), iş
            kıyafetleri, yüksekte çalışma, trafik ve LOTO çözümlerinde bireysel ve kurumsal toptan
            tedarik sağlar.
          </p>

          {/* EN Standard Pills */}
          <div className="mt-6 flex flex-wrap gap-2">
            {["CE Sertifikalı", "EN 397", "EN 166", "EN 149", "EN 388", "EN ISO 20345", "EN 361"].map(
              (code) => (
                <span
                  key={code}
                  className="px-2.5 py-1 rounded bg-white/10 border border-white/15 text-xs font-mono text-slate-200"
                >
                  {code}
                </span>
              )
            )}
          </div>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#katalog"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-semibold text-sm sm:text-base shadow-lg shadow-orange-600/25 transition-all"
            >
              Ürün Kataloğunu İncele
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#kurumsal-teklif"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white font-semibold text-sm sm:text-base transition-all"
            >
              Toptan &amp; Kurumsal Teklif Al
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Metric / Capability Strip */}
      <div className="relative border-t border-white/10 bg-[#0E1116]/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-bold text-white">CE &amp; EN Uyumlu Stok</div>
              <div className="text-xs text-slate-400">İSG denetimlerine tam uyumlu belgeli ürünler</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Award className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-bold text-white">3M · UVEX · SARA</div>
              <div className="text-xs text-slate-400">Dünya standartlarında orijinal marka tedariki</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Building2 className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-bold text-white">Kurumsal &amp; Toptan Satış</div>
              <div className="text-xs text-slate-400">Özel iskonto, teklif usulü ve düzenli sevkiyat</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Truck className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-bold text-white">Kartal / İstanbul Merkez</div>
              <div className="text-xs text-slate-400">Mağazadan teslim ve Türkiye geneli hızlı kargo</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
