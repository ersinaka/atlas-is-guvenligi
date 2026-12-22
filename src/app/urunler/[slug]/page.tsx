import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ShieldCheck, Building2 } from "lucide-react";
import { PRODUCT_GROUPS, getProductGroupBySlug } from "@/data/catalog";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PRODUCT_GROUPS.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const group = getProductGroupBySlug(slug);
  if (!group) return { title: "Ürün Grubu Bulunamadı" };
  return {
    title: group.title,
    description: `${group.shortDesc} (${group.standards.join(", ")}) — Atlas İş Güvenliği Kartal/İstanbul.`,
  };
}

export default async function ProductGroupDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const group = getProductGroupBySlug(slug);
  if (!group) notFound();

  const otherGroups = PRODUCT_GROUPS.filter((g) => g.slug !== group.slug).slice(0, 3);

  return (
    <main>
      {/* Hero Banner */}
      <section className="relative bg-[#071426] bg-corp-grid text-white py-14 lg:py-20 overflow-hidden">
        <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-amber-500/12 blur-[120px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/urunler"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-amber-400 mb-6 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Tüm Ürün Gruplarına Dön
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap gap-2 mb-4">
                {group.standards.map((std) => (
                  <span
                    key={std}
                    className="px-2.5 py-1 rounded bg-white/10 border border-white/15 text-xs font-semibold text-amber-300"
                  >
                    {std}
                  </span>
                ))}
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                {group.title}
              </h1>
              <p className="mt-4 text-slate-300 text-base leading-relaxed">{group.longDesc}</p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href={`/teklif?grup=${group.slug}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold transition-colors"
                >
                  Bu Grup İçin Kurumsal Teklif Al
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/iletisim"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors"
                >
                  Uzman Satış Ekibine Danış
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/11] rounded-lg overflow-hidden border border-white/15 bg-slate-900 shadow-2xl">
                <Image
                  src={group.image}
                  alt={group.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Product Lines */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-2">
                Öne Çıkan Ürün Serileri
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A]">
                Teknik Özellikler ve Standartlar
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 bg-[#F6F8FA] border border-slate-200 px-3.5 py-2 rounded">
              <Building2 className="w-4 h-4 text-amber-600" />
              {group.wholesaleNote}
            </div>
          </div>

          <div className="border border-slate-200 rounded-lg overflow-hidden divide-y divide-slate-200">
            {group.lines.map((line) => (
              <div
                key={line.code}
                className="p-5 sm:p-6 bg-white hover:bg-[#F6F8FA]/70 transition-colors grid grid-cols-1 lg:grid-cols-12 gap-4 items-center"
              >
                <div className="lg:col-span-2">
                  <span className="inline-block px-2.5 py-1 rounded bg-[#0B1F3A] text-white text-xs font-bold">
                    {line.brand}
                  </span>
                  <div className="text-xs text-slate-500 mt-1 font-medium">{line.code}</div>
                </div>
                <div className="lg:col-span-6">
                  <h3 className="text-base font-bold text-[#0B1F3A]">{line.name}</h3>
                  <p className="text-sm text-slate-600 mt-1">{line.spec}</p>
                </div>
                <div className="lg:col-span-2">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {line.standard}
                  </span>
                </div>
                <div className="lg:col-span-2 lg:text-right">
                  <Link
                    href={`/teklif?grup=${group.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0B1F3A] hover:text-amber-700 underline underline-offset-4"
                  >
                    Teklif İste →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Target Sectors */}
          <div className="mt-10 p-6 rounded-lg bg-[#F6F8FA] border border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Başlıca Kullanım Sektörleri
              </div>
              <div className="flex flex-wrap gap-2">
                {group.sectors.map((sec) => (
                  <span
                    key={sec}
                    className="px-3 py-1 rounded bg-white border border-slate-200 text-xs font-semibold text-[#0B1F3A]"
                  >
                    {sec}
                  </span>
                ))}
              </div>
            </div>
            <Link
              href={`/teklif?grup=${group.slug}`}
              className="px-5 py-2.5 rounded bg-[#0B1F3A] hover:bg-amber-600 text-white text-sm font-semibold transition-colors"
            >
              Toptan Fiyat Al
            </Link>
          </div>
        </div>
      </section>

      {/* Related Product Groups */}
      <section className="py-16 bg-[#F6F8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-extrabold text-[#0B1F3A] mb-6">Diğer Ürün Gruplarımız</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherGroups.map((og) => (
              <Link
                key={og.slug}
                href={`/urunler/${og.slug}`}
                className="bg-white rounded-lg border border-slate-200 p-5 hover:border-[#0B1F3A]/40 hover:shadow-sm transition-all block"
              >
                <div className="text-xs font-semibold text-amber-700 mb-1">
                  {og.standards.slice(0, 3).join(" · ")}
                </div>
                <div className="text-base font-bold text-[#0B1F3A]">{og.title}</div>
                <p className="mt-2 text-xs text-slate-600 line-clamp-2">{og.shortDesc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
