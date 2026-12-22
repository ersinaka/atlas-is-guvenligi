import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, Phone, ShieldCheck } from "lucide-react";
import {
  COMPANY,
  PRODUCT_GROUPS,
  CORPORATE_SERVICES,
  FEATURED_BRANDS,
} from "@/data/catalog";
import { Hero } from "@/components/Hero";
import { SectorMatrix } from "@/components/SectorMatrix";
import { FaqAccordion } from "@/components/FaqAccordion";

export default function HomePage() {
  const featuredGroups = [PRODUCT_GROUPS[0], PRODUCT_GROUPS[4]]; // Head/Respiratory + Workwear
  const standardGroups = [
    PRODUCT_GROUPS[1],
    PRODUCT_GROUPS[2],
    PRODUCT_GROUPS[3],
    PRODUCT_GROUPS[5],
  ];

  return (
    <main>
      <Hero />

      {/* 1. Kurumsal Profil Özeti */}
      <section className="py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-amber-600 mb-3">
              <span className="w-6 h-0.5 bg-amber-500" />
              Kurumsal Profil
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] text-[#071426] leading-[1.15]">
              Çalışma Sahalarında Mevzuata Tam Uyumlu KKD Tedariki
            </h2>
            <p className="mt-5 text-slate-600 text-base leading-relaxed">
              İstanbul Kartal merkezli <strong className="text-[#071426]">Atlas İş Güvenliği</strong>,
              6331 Sayılı İSG Kanunu ve AB 2016/425 KKD Yönetmeliği standartlarına uygun kişisel
              koruyucu donanımları hem bireysel kullanıcılara hem de kurumsal satın alma
              departmanlarına kesintisiz sunar.
            </p>
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm text-slate-700">
              {[
                "CE ve EN sertifikalı orijinal stok",
                "3M, UVEX ve SARA yetkili tedarik",
                "Toptan fiyat ve özel kurumsal iskonto",
                "Kartal merkez teslimat ve Türkiye geneli kargo",
              ].map((pt) => (
                <div key={pt} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                  <span className="font-medium">{pt}</span>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Link
                href="/kurumsal"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 hover:border-[#0B1F3A] text-sm font-bold text-[#0B1F3A] hover:bg-[#F7F9FC] transition-all"
              >
                Kurumsal profil ve CE/EN standartları rehberi
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            {[
              {
                num: "01",
                value: "6 Ana Grup",
                label: "Baştan ayağa KKD, iş kıyafeti ve LOTO tedariki",
              },
              {
                num: "02",
                value: "CE & EN",
                label: "AB 2016/425 standartlarına tam belgeli ürünler",
              },
              {
                num: "03",
                value: "3M · UVEX · SARA",
                label: "Global iş güvenliği markalarında güncel stok",
              },
              {
                num: "04",
                value: `${COMPANY.ratingDisplay} / 5 ★`,
                label: `${COMPANY.reviewCount} Google müşteri değerlendirmesi`,
              },
            ].map((stat) => (
              <div
                key={stat.num}
                className="p-6 rounded-2xl bg-[#F7F9FC] border border-slate-200/90 card-executive"
              >
                <div className="text-[11px] font-mono font-bold text-amber-600 mb-3">
                  {stat.num}
                </div>
                <div className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#071426]">
                  {stat.value}
                </div>
                <div className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Asymmetric Executive Product Portfolio */}
      <section className="py-24 bg-[#F7F9FC] bg-corp-dots border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-amber-600 mb-3">
                <span className="w-6 h-0.5 bg-amber-500" />
                Ürün Gruplarımız
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] text-[#071426]">
                Sertifikalı KKD ve İş Güvenliği Portföyü
              </h2>
            </div>
            <Link
              href="/urunler"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white border border-slate-200 hover:border-[#0B1F3A] text-sm font-bold text-[#0B1F3A] shadow-xs transition-all shrink-0"
            >
              Tüm Kataloğu İncele
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Top Row: 2 Flagship Wide Feature Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {featuredGroups.map((group) => (
              <article
                key={group.slug}
                className="group relative rounded-2xl overflow-hidden bg-[#071426] text-white min-h-[340px] flex flex-col justify-end card-executive border border-slate-900/10"
              >
                <Image
                  src={group.image}
                  alt={group.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071426] via-[#071426]/65 to-[#071426]/15" />

                <div className="relative p-7 sm:p-8">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-md bg-amber-500 text-[#071426] text-[11px] font-mono font-bold">
                      {group.brands.join(" · ")}
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-white/15 backdrop-blur-md text-white text-[11px] font-mono">
                      {group.standards.slice(0, 3).join(" · ")}
                    </span>
                  </div>
                  <Link href={`/urunler/${group.slug}`}>
                    <h3 className="text-2xl font-extrabold tracking-tight text-white group-hover:text-amber-300 transition-colors">
                      {group.title}
                    </h3>
                  </Link>
                  <p className="mt-2 text-sm text-slate-200/90 leading-relaxed max-w-lg">
                    {group.shortDesc}
                  </p>
                  <div className="mt-5 flex items-center gap-5">
                    <Link
                      href={`/urunler/${group.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-400 hover:text-amber-300 transition-colors"
                    >
                      Grubu İncele
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <Link
                      href={`/teklif?grup=${group.slug}`}
                      className="text-xs font-semibold text-white/80 hover:text-white underline underline-offset-4"
                    >
                      Teklif İste
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom Row: 4 Precision Corporate Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {standardGroups.map((group) => (
              <article
                key={group.slug}
                className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden flex flex-col card-executive"
              >
                <Link
                  href={`/urunler/${group.slug}`}
                  className="relative aspect-[16/11] bg-slate-900 overflow-hidden block"
                >
                  <Image
                    src={group.image}
                    alt={group.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 right-3 px-2 py-0.5 rounded bg-[#071426]/90 text-white text-[10px] font-mono font-semibold">
                    {group.brands[0]}
                  </span>
                </Link>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="text-[11px] font-mono font-semibold text-amber-700 mb-1.5">
                    {group.standards.slice(0, 2).join(" · ")}
                  </div>
                  <Link href={`/urunler/${group.slug}`}>
                    <h3 className="text-base font-bold text-[#071426] group-hover:text-amber-700 transition-colors leading-snug">
                      {group.shortTitle}
                    </h3>
                  </Link>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed flex-1">
                    {group.shortDesc}
                  </p>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <Link
                      href={`/urunler/${group.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0B1F3A] hover:text-amber-700"
                    >
                      İncele
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href={`/teklif?grup=${group.slug}`}
                      className="text-[11px] font-semibold text-slate-500 hover:text-[#0B1F3A]"
                    >
                      Teklif Al
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Interactive Sector Matrix */}
      <section className="py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-amber-600 mb-3">
              <span className="w-6 h-0.5 bg-amber-500" />
              Sektörel Çözümler
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] text-[#071426]">
              Sektörünüze Göre Önerilen KKD Standartları
            </h2>
            <p className="mt-3 text-slate-600 leading-relaxed">
              Faaliyet gösterdiğiniz sektörü seçerek temel EN standartlarını ve önerilen kişisel
              koruyucu donanım paketini görüntüleyin.
            </p>
          </div>

          <SectorMatrix />
        </div>
      </section>

      {/* 4. Kurumsal Satın Alma Süreci */}
      <section className="py-24 bg-[#F7F9FC] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-amber-600 mb-3">
                <span className="w-6 h-0.5 bg-amber-500" />
                Kurumsal ve Toptan Satış
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] text-[#071426]">
                İşletmelere Özel Satın Alma Süreci
              </h2>
            </div>
            <Link
              href="/teklif"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0B1F3A] hover:bg-amber-600 text-white text-sm font-semibold shadow-sm transition-all shrink-0"
            >
              Kurumsal Teklif Oluştur
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORPORATE_SERVICES.map((svc) => (
              <div
                key={svc.step}
                className="p-7 rounded-2xl bg-white border border-slate-200/90 card-executive relative overflow-hidden"
              >
                <div className="text-xs font-mono font-bold text-amber-600 bg-amber-50 border border-amber-200/80 inline-block px-2.5 py-1 rounded-md mb-5">
                  ADIM {svc.step}
                </div>
                <h3 className="text-base font-bold text-[#071426]">{svc.title}</h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Flagship Brand Showcase */}
      <section className="py-24 bg-[#071426] bg-corp-grid text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 w-[500px] h-[500px] rounded-full bg-amber-500/10 blur-[140px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-amber-400 mb-3">
                <ShieldCheck className="w-4 h-4" />
                Öne Çıkan Markalarımız
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] text-white">
                Global Standartlarda Güvenilir Ürün Portföyü
              </h2>
            </div>
            <Link
              href="/urunler"
              className="text-sm font-semibold text-amber-400 hover:text-amber-300 inline-flex items-center gap-1.5 shrink-0"
            >
              Marka bazlı ürünleri incele
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURED_BRANDS.map((brand) => (
              <div
                key={brand.name}
                className="p-8 rounded-2xl bg-white/[0.04] hover:bg-white/[0.07] backdrop-blur-sm border border-white/12 hover:border-amber-400/50 transition-all flex flex-col"
              >
                <div className="text-4xl font-extrabold tracking-tight text-white">
                  {brand.name}
                </div>
                <div className="text-xs font-mono uppercase tracking-wider text-amber-400 mt-2">
                  {brand.subtitle}
                </div>
                <p className="mt-4 text-sm text-slate-300 leading-relaxed flex-1">{brand.desc}</p>
                <div className="mt-6 pt-4 border-t border-white/10">
                  <Link
                    href="/urunler"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/80 hover:text-amber-300 transition-colors"
                  >
                    {brand.name} ürünlerini gör
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SSS & Kartal Merkez Executive CTA */}
      <section className="py-24 bg-[#F7F9FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-amber-600 mb-3">
              <span className="w-6 h-0.5 bg-amber-500" />
              Sıkça Sorulan Sorular
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#071426] mb-6">
              Kurumsal Satın Alma ve Tedarik Hakkında
            </h2>
            <FaqAccordion />
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#071426] text-white p-8 shadow-xl relative overflow-hidden">
            <div className="absolute -right-12 -bottom-12 w-48 h-48 rounded-full bg-amber-500/15 blur-3xl pointer-events-none" />
            <div className="relative space-y-5">
              <div className="text-xs font-mono font-bold uppercase tracking-widest text-amber-400">
                Kartal / İstanbul Merkez
              </div>
              <h3 className="text-2xl font-extrabold leading-snug">
                Hızlı Teklif veya Mağaza Ziyareti İçin Bize Ulaşın
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Ürünlerimizi yerinde incelemek, numune talep etmek veya kurumsal toptan fiyat almak
                için ekibimizle doğrudan iletişime geçebilirsiniz.
              </p>
              <div className="space-y-3 text-sm pt-4 border-t border-white/10">
                <div className="flex items-start gap-2.5 text-slate-200">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
                  <span>{COMPANY.address}</span>
                </div>
                <div className="flex items-center gap-2.5 text-slate-200">
                  <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                  <a
                    href={COMPANY.phoneHref}
                    className="font-mono font-bold text-white hover:text-amber-400 transition-colors"
                  >
                    {COMPANY.phoneDisplay}
                  </a>
                </div>
              </div>
              <div className="pt-3 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/teklif"
                  className="flex-1 text-center py-3 px-4 rounded-lg bg-amber-500 hover:bg-amber-400 text-[#071426] text-sm font-bold transition-colors"
                >
                  Teklif Talebi Oluştur
                </Link>
                <Link
                  href="/iletisim"
                  className="flex-1 text-center py-3 px-4 rounded-lg border border-white/25 hover:bg-white/10 text-white text-sm font-semibold transition-colors"
                >
                  Harita &amp; İletişim
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
