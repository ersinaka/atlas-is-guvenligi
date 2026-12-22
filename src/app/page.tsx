import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, Phone } from "lucide-react";
import {
  COMPANY,
  PRODUCT_GROUPS,
  SECTORS,
  CORPORATE_SERVICES,
  FEATURED_BRANDS,
} from "@/data/catalog";
import { Hero } from "@/components/Hero";
import { FaqAccordion } from "@/components/FaqAccordion";

export default function HomePage() {
  return (
    <main>
      <Hero />

      {/* Kurumsal Profil Özeti */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-3">
              Kurumsal Profil
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A] leading-tight">
              Çalışma Sahalarında Mevzuata Tam Uyumlu KKD Tedariki
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              İstanbul Kartal merkezli <strong>Atlas İş Güvenliği</strong>, 6331 Sayılı İSG Kanunu
              ve AB 2016/425 KKD Yönetmeliği standartlarına uygun kişisel koruyucu donanımları hem
              bireysel kullanıcılara hem de kurumsal satın alma departmanlarına kesintisiz sunar.
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700">
              {[
                "CE ve EN sertifikalı orijinal stok",
                "3M, UVEX ve SARA yetkili tedarik",
                "Toptan fiyat ve özel kurumsal iskonto",
                "Kartal merkez teslimat ve Türkiye geneli kargo",
              ].map((pt) => (
                <div key={pt} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                  <span className="font-medium">{pt}</span>
                </div>
              ))}
            </div>
            <div className="mt-7">
              <Link
                href="/kurumsal"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0B1F3A] hover:text-amber-700 transition-colors"
              >
                Kurumsal profil ve CE/EN standartları rehberi
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            {[
              { value: "6 Ana Grup", label: "Baştan ayağa KKD, iş kıyafeti ve LOTO tedariki" },
              { value: "CE & EN", label: "AB 2016/425 standartlarına tam belgeli ürünler" },
              { value: "3M · UVEX · SARA", label: "Global iş güvenliği markalarında güncel stok" },
              {
                value: `${COMPANY.ratingDisplay} / 5 ★`,
                label: `${COMPANY.reviewCount} Google müşteri değerlendirmesi`,
              },
            ].map((stat) => (
              <div
                key={stat.value}
                className="p-6 rounded-lg bg-[#F6F8FA] border border-slate-200"
              >
                <div className="text-xl sm:text-2xl font-extrabold text-[#0B1F3A]">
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

      {/* Ürün Gruplarımız */}
      <section className="py-20 bg-[#F6F8FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <div className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-3">
                Ürün Gruplarımız
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A]">
                Sertifikalı KKD ve İş Güvenliği Portföyü
              </h2>
            </div>
            <Link
              href="/urunler"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0B1F3A] hover:text-amber-700 transition-colors shrink-0"
            >
              Tüm Kataloğu İncele
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {PRODUCT_GROUPS.map((group) => (
              <article
                key={group.slug}
                className="bg-white rounded-lg border border-slate-200 overflow-hidden flex flex-col hover:border-[#0B1F3A]/40 hover:shadow-md transition-all"
              >
                <Link
                  href={`/urunler/${group.slug}`}
                  className="relative aspect-[16/10] bg-slate-900 overflow-hidden block"
                >
                  <Image
                    src={group.image}
                    alt={group.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded bg-[#0B1F3A]/90 text-white text-xs font-semibold">
                    {group.brands.join(" · ")}
                  </span>
                </Link>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="text-xs font-semibold text-amber-700 mb-2">
                    {group.standards.slice(0, 4).join(" · ")}
                  </div>
                  <Link href={`/urunler/${group.slug}`}>
                    <h3 className="text-lg font-bold text-[#0B1F3A] hover:text-amber-700 transition-colors leading-snug">
                      {group.title}
                    </h3>
                  </Link>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                    {group.shortDesc}
                  </p>
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <Link
                      href={`/urunler/${group.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] hover:text-amber-700 transition-colors"
                    >
                      Grubu İncele
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      href={`/teklif?grup=${group.slug}`}
                      className="text-xs font-semibold text-slate-500 hover:text-[#0B1F3A] underline underline-offset-4"
                    >
                      Teklif İste
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Hizmet Verdiğimiz Sektörler */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-3">
              Sektörel Uzmanlık
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A]">
              Her Sektörün Risk Sınıfına Uygun Tedarik
            </h2>
            <p className="mt-3 text-slate-600 leading-relaxed">
              Faaliyet alanınızdaki iş sağlığı ve güvenliği standartlarına göre doğru ekipman
              kombinasyonunu birlikte belirliyoruz.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SECTORS.map((sec) => (
              <div
                key={sec.name}
                className="p-6 rounded-lg border border-slate-200 bg-[#F6F8FA]/60 hover:bg-white hover:border-[#0B1F3A]/35 transition-all"
              >
                <div className="text-xs font-semibold text-amber-700 mb-1.5">{sec.standards}</div>
                <h3 className="text-base font-bold text-[#0B1F3A]">{sec.name}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{sec.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kurumsal & Toptan Satış */}
      <section className="py-20 bg-[#F6F8FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-3">
                Kurumsal ve Toptan Satış
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A]">
                İşletmelere Özel Satın Alma Süreci
              </h2>
            </div>
            <Link
              href="/teklif"
              className="inline-flex items-center gap-2 px-5 py-3 rounded bg-[#0B1F3A] hover:bg-amber-600 text-white text-sm font-semibold transition-colors shrink-0"
            >
              Kurumsal Teklif Oluştur
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORPORATE_SERVICES.map((svc) => (
              <div key={svc.step} className="p-6 rounded-lg bg-white border border-slate-200">
                <div className="text-2xl font-extrabold text-amber-600 mb-4">{svc.step}</div>
                <h3 className="text-base font-bold text-[#0B1F3A]">{svc.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Öne Çıkan Markalar */}
      <section className="py-20 bg-[#0B1F3A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-3">
              Öne Çıkan Markalarımız
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Global Standartlarda Güvenilir Ürün Portföyü
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURED_BRANDS.map((brand) => (
              <div
                key={brand.name}
                className="p-7 rounded-lg bg-white/[0.05] border border-white/15"
              >
                <div className="text-3xl font-extrabold tracking-tight text-white">
                  {brand.name}
                </div>
                <div className="text-xs font-semibold uppercase tracking-wider text-amber-400 mt-1.5">
                  {brand.subtitle}
                </div>
                <p className="mt-4 text-sm text-slate-300 leading-relaxed">{brand.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sıkça Sorulan Sorular & Kartal Merkez CTA */}
      <section className="py-20 bg-[#F6F8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <div className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-3">
              Sıkça Sorulan Sorular
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1F3A] mb-6">
              Kurumsal Satın Alma ve Tedarik Hakkında
            </h2>
            <FaqAccordion />
          </div>

          <div className="lg:col-span-5 bg-white rounded-lg border border-slate-200 p-7 space-y-5">
            <div className="text-xs font-bold uppercase tracking-widest text-amber-600">
              Kartal / İstanbul Merkez
            </div>
            <h3 className="text-2xl font-extrabold text-[#0B1F3A]">
              Hızlı Teklif veya Mağaza Ziyareti İçin Bize Ulaşın
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Ürünlerimizi yerinde incelemek, numune talep etmek veya kurumsal toptan fiyat almak
              için ekibimizle doğrudan iletişime geçebilirsiniz.
            </p>
            <div className="space-y-3 text-sm pt-2 border-t border-slate-100">
              <div className="flex items-start gap-2.5 text-slate-700">
                <MapPin className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                <span>{COMPANY.address}</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-700">
                <Phone className="w-4 h-4 text-amber-600 shrink-0" />
                <a href={COMPANY.phoneHref} className="font-bold text-[#0B1F3A] hover:text-amber-700">
                  {COMPANY.phoneDisplay}
                </a>
              </div>
            </div>
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <Link
                href="/teklif"
                className="flex-1 text-center py-3 px-4 rounded bg-[#0B1F3A] hover:bg-amber-600 text-white text-sm font-semibold transition-colors"
              >
                Teklif Talebi Oluştur
              </Link>
              <Link
                href="/iletisim"
                className="flex-1 text-center py-3 px-4 rounded border border-slate-300 hover:border-[#0B1F3A] text-[#0B1F3A] text-sm font-semibold transition-colors"
              >
                Harita &amp; İletişim
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
