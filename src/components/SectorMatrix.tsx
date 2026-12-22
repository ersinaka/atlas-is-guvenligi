"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";

interface SectorDetail {
  id: string;
  name: string;
  standards: string[];
  summary: string;
  recommended: string[];
  primarySlug: string;
}

const SECTOR_DETAILS: SectorDetail[] = [
  {
    id: "insaat",
    name: "İnşaat ve Altyapı",
    standards: ["EN 397", "EN 361", "EN ISO 20345 S3", "EN ISO 20471"],
    summary:
      "Şantiye sahalarında yüksekten düşme, darbe ve görünürlük risklerine karşı eksiksiz KKD setleri.",
    recommended: [
      "3M SecureFit havalandırmalı emniyet baretleri",
      "5 noktalı paraşüt tipi emniyet kemeri ve Y lanyard seti",
      "S3 suya dayanıklı kompozit/çelik burunlu iş botları",
      "SARA Sınıf 3 yüksek görünürlüklü (Hi-Vis) yelek ve parkalar",
    ],
    primarySlug: "yuksekte-calisma",
  },
  {
    id: "uretim",
    name: "Üretim ve Fabrika",
    standards: ["EN 166", "EN 388", "EN 352", "OSHA 1910.147"],
    summary:
      "Seri üretim hatları ve tesis bakım ekipleri için optik, mekanik, işitme ve enerji izolasyonu koruması.",
    recommended: [
      "UVEX Pheos buğu ve çizilme önleyici koruyucu gözlükler",
      "UVEX Phynomic kesilmeye dirençli montaj eldivenleri",
      "3M Peltor yüksek gürültü sönümleyici kulaklıklar",
      "Bakım ekipleri için duvar tipi LOTO kilitleme-etiketleme istasyonları",
    ],
    primarySlug: "is-eldivenleri",
  },
  {
    id: "enerji",
    name: "Enerji ve Petrokimya",
    standards: ["EN ISO 11612", "EN 1149-5", "EN 140", "EN 374"],
    summary:
      "Yüksek ısı, alev, ark, elektrostatik deşarj ve kimyasal buhar riski taşıyan kritik tesisler için.",
    recommended: [
      "SARA alev almaz ve antistatik çoklu koruma iş elbiseleri",
      "3M 6200 yarım yüz ABEK1 gaz ve buhar maskesi setleri",
      "Kimyasal ve solvent bariyerli uzun manşet nitril eldivenler",
      "Dielektrik gövdeli LOTO şalter ve vana kilitleme sistemleri",
    ],
    primarySlug: "is-kiyafetleri",
  },
  {
    id: "lojistik",
    name: "Lojistik ve Liman",
    standards: ["EN ISO 20471", "EN ISO 20345 S1P/S3", "EN 13422"],
    summary:
      "Gece/gündüz yoğun araç trafiği bulunan depo, liman ve aktarma merkezleri için tam görünürlük ve zemin güvenliği.",
    recommended: [
      "SARA 4'ü 1 arada reflektörlü Hi-Vis yağmurluk ve parkalar",
      "UVEX Xenova SRC kaymaz tabanlı hafif iş ayakkabıları",
      "Mekanik aşınmaya dayanıklı lojistik yükleme eldivenleri",
      "Reflektif PVC trafik konileri ve saha yönlendirme bariyerleri",
    ],
    primarySlug: "trafik-ve-loto",
  },
  {
    id: "metal",
    name: "Metal ve Otomotiv",
    standards: ["EN 388: C-F", "EN 149 FFP3", "EN 407", "ESD"],
    summary:
      "Sac, cam, kaynak ve talaşlı imalat süreçlerinde yüksek kesilme, kıvılcım ve ince toz koruması.",
    recommended: [
      "EN 388 Seviye C-F yüksek kesilme dirençli iş eldivenleri",
      "3M Aura 9332+ ventilli FFP3 kaynak ve taşlama maskeleri",
      "Kaynak ve yüksek ısı koruyucu Kevlar dikişli deri eldivenler",
      "ESD elektrostatik deşarj korumalı S1P / S3 iş ayakkabıları",
    ],
    primarySlug: "kafa-goz-kulak-solunum",
  },
  {
    id: "tersane",
    name: "Tersane ve Denizcilik",
    standards: ["EN 361", "EN 140", "EN 343", "EN 397"],
    summary:
      "Zorlu iklim koşulları, kapalı alan boyama ve yüksek iskele operasyonlarına özel ağır hizmet KKD.",
    recommended: [
      "Yüksekte çalışma kemerleri, geri sarmalı düşüş durdurucular",
      "Boyahane ve raspa için çift filtreli gaz/partikül maskeleri",
      "Su ve rüzgar geçirmez (EN 343) teknik outdoor/softshell ceketler",
      "Kaymaz tabanlı, su geçirmez tam cilt deri S3 iş botları",
    ],
    primarySlug: "is-ayakkabilari",
  },
];

export function SectorMatrix() {
  const [activeId, setActiveId] = useState(SECTOR_DETAILS[0].id);
  const active = SECTOR_DETAILS.find((s) => s.id === activeId) ?? SECTOR_DETAILS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Sector Tabs */}
      <div className="lg:col-span-4 flex flex-col gap-2">
        {SECTOR_DETAILS.map((sec) => {
          const isCurrent = sec.id === active.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => setActiveId(sec.id)}
              className={`w-full text-left px-5 py-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                isCurrent
                  ? "bg-[#0B1F3A] text-white border-[#0B1F3A] shadow-lg shadow-[#0B1F3A]/15"
                  : "bg-white text-[#071426] border-slate-200 hover:border-[#0B1F3A]/40 hover:bg-[#F7F9FC]"
              }`}
            >
              <div>
                <div className="text-sm font-bold">{sec.name}</div>
                <div
                  className={`text-[11px] font-mono mt-0.5 ${
                    isCurrent ? "text-amber-300" : "text-slate-500"
                  }`}
                >
                  {sec.standards.slice(0, 3).join(" · ")}
                </div>
              </div>
              <ArrowRight
                className={`w-4 h-4 shrink-0 transition-transform ${
                  isCurrent ? "text-amber-400 translate-x-0.5" : "text-slate-400"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Active Sector Detail Panel */}
      <div className="lg:col-span-8 bg-[#F7F9FC] rounded-2xl border border-slate-200/90 p-7 sm:p-9 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-4">
            {active.standards.map((std) => (
              <span
                key={std}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-slate-200 text-xs font-mono font-semibold text-[#0B1F3A]"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
                {std}
              </span>
            ))}
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#071426] tracking-tight">
            {active.name} İçin KKD Paketi
          </h3>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
            {active.summary}
          </p>

          <div className="mt-6 pt-6 border-t border-slate-200/80">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 mb-3.5">
              Önerilen Temel Ekipmanlar
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {active.recommended.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white border border-slate-200/80 text-sm text-slate-700"
                >
                  <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
          <Link
            href={`/urunler/${active.primarySlug}`}
            className="text-sm font-bold text-[#0B1F3A] hover:text-amber-700 transition-colors"
          >
            İlgili ürün grubunu incele →
          </Link>
          <Link
            href={`/teklif?grup=${active.primarySlug}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B1F3A] hover:bg-amber-600 text-white text-sm font-semibold transition-colors"
          >
            Bu Sektör İçin Teklif Al
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
