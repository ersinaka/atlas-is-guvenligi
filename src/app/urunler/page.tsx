import type { Metadata } from "next";
import { ProductsDirectory } from "@/components/ProductsDirectory";

export const metadata: Metadata = {
  title: "Ürün Grupları & KKD Kataloğu",
  description:
    "Kafa, göz/yüz, kulak, solunum koruyucular, iş eldivenleri, iş ayakkabıları, yüksekte çalışma, iş kıyafetleri, trafik ve LOTO ürünleri kataloğu.",
};

export default function UrunlerPage() {
  return (
    <main>
      <section className="bg-[#0B1F3A] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold uppercase tracking-widest text-amber-400 mb-3">
            Kurumsal Katalog
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight max-w-3xl">
            Ürün Grupları ve KKD Portföyü
          </h1>
          <p className="mt-4 text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            CE ve EN standartlarına uygun tüm ürün gruplarımızı marka veya standart koduna göre
            filtreleyin, teknik detayları inceleyin ve kurumsal teklif talep edin.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F6F8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProductsDirectory />
        </div>
      </section>
    </main>
  );
}
