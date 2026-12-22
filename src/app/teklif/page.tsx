import type { Metadata } from "next";
import { Suspense } from "react";
import { QuoteConfigurator } from "@/components/QuoteConfigurator";

export const metadata: Metadata = {
  title: "Kurumsal Teklif Talebi",
  description:
    "Atlas İş Güvenliği kurumsal ve toptan KKD teklif talebi oluşturun. Özel iskonto, CE/EN belgeleri ve logo baskılı iş kıyafeti fiyatlandırması.",
};

export default function TeklifPage() {
  return (
    <main>
      <section className="relative bg-[#071426] bg-corp-grid text-white py-16 lg:py-22 overflow-hidden print:hidden">
        <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-amber-500/12 blur-[120px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-amber-400 mb-3">
            <span className="w-6 h-0.5 bg-amber-400" />
            Kurumsal &amp; Toptan Satış
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight max-w-3xl">
            Kurumsal Teklif Talebi Oluşturun
          </h1>
          <p className="mt-4 text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            İhtiyaç duyduğunuz KKD ve iş kıyafeti gruplarını seçin, tahmini adetleri belirleyin;
            satış ekibimiz aynı gün özel iskontolu teklifinizi hazırlasın.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F6F8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="bg-white rounded-lg border border-slate-200 p-10 text-center text-sm text-slate-500">
                Teklif formu yükleniyor...
              </div>
            }
          >
            <QuoteConfigurator />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
