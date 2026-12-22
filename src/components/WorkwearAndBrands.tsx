"use client";

import Image from "next/image";
import { CheckCircle2, Flame, Sun, Wind, Layers, Award, ArrowUpRight } from "lucide-react";
import { FEATURED_BRANDS } from "@/data/catalog";

const WORKWEAR_LINES = [
  {
    icon: Layers,
    title: "Standart İş Elbiseleri",
    standard: "EN ISO 13688",
    desc: "Üretim, bakım ve şantiye ekipleri için dayanıklı gabardin ve ripstop kumaşlı iş pantolonu, ceket ve tulum serileri.",
  },
  {
    icon: Sun,
    title: "Yüksek Görünürlüklü (Hi-Vis)",
    standard: "EN ISO 20471",
    desc: "Karayolu, liman, lojistik ve gece çalışmaları için Sınıf 2 & Sınıf 3 floresan ve segmentli reflektörlü yelek, parka ve pantolonlar.",
  },
  {
    icon: Flame,
    title: "Alev Almaz & Antistatik",
    standard: "EN ISO 11612 · EN 1149-5",
    desc: "Petrokimya, enerji ve kaynak sahaları için güç tutuşur, ark ve ısıya dayanıklı çoklu koruma iş kıyafetleri.",
  },
  {
    icon: Wind,
    title: "Outdoor & Teknik Softshell",
    standard: "Su İtici · Nefes Alabilir",
    desc: "Saha mühendisleri ve teknik ekipler için rüzgar kesici, TPU membranlı softshell ceketler ve kurumsal logo nakış desteği.",
  },
];

export function WorkwearAndBrands() {
  return (
    <section id="is-kiyafetleri" className="py-20 bg-white border-y border-slate-200 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Workwear Feature Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-20">
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-lg aspect-[4/3] bg-slate-900">
              <Image
                src="/images/cat-workwear.jpg"
                alt="Yüksek görünürlüklü Hi-Vis ve outdoor softshell iş kıyafetleri"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1116]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                <div>
                  <div className="text-xs font-mono text-orange-300">KURUMSAL BASKI &amp; NAKIŞ</div>
                  <div className="text-sm font-bold">S – 4XL Tam Beden Stok Desteği</div>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-orange-600 text-xs font-mono font-bold">
                  SARA · Hi-Vis
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="inline-block font-mono text-xs font-semibold uppercase tracking-widest text-orange-600 mb-2">
              İş Kıyafetleri Koleksiyonu
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0E1116]">
              Her İklim ve Risk Sınıfı İçin Teknik İş Kıyafetleri
            </h2>
            <p className="mt-3 text-slate-600 text-base leading-relaxed">
              Standart atölye elbiselerinden yüksek görünürlüklü (Hi-Vis), alev almaz ve teknik
              outdoor/softshell serilere kadar kurumsal kimliğinize uygun logo baskı ve nakış
              seçenekleriyle tedarik sağlıyoruz.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WORKWEAR_LINES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-4 rounded-xl bg-[#F8F9FA] border border-slate-200/80 hover:border-orange-300 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="w-9 h-9 rounded-lg bg-[#0E1116] text-orange-400 flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-mono font-semibold text-slate-500">
                        {item.standard}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-[#0E1116]">{item.title}</h3>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Featured Global Brands */}
        <div className="rounded-3xl bg-[#0E1116] bg-tech-grid text-white p-8 sm:p-10 lg:p-12 border border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-orange-400 mb-2">
                <Award className="w-4 h-4" />
                Öne Çıkan Markalar
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                3M, UVEX ve SARA Başta Olmak Üzere Güvenilir Markalar
              </h3>
            </div>
            <a
              href="#kurumsal-teklif"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-400 hover:text-orange-300 transition-colors shrink-0"
            >
              Marka bazlı fiyat listesi iste
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURED_BRANDS.map((brand) => (
              <div
                key={brand.name}
                className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-orange-500/50 transition-colors flex flex-col"
              >
                <div className="flex items-baseline justify-between gap-2 mb-1">
                  <div className="text-xl font-extrabold tracking-tight text-white">
                    {brand.name}
                  </div>
                  <span className="text-[11px] font-mono text-orange-400">{brand.origin}</span>
                </div>
                <div className="text-xs text-slate-300 font-medium mb-4">{brand.focus}</div>
                <ul className="space-y-2 mt-auto">
                  {brand.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-orange-400 shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
