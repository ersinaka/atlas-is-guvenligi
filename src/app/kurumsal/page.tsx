import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, CheckCircle2, ArrowRight, Award, Building2 } from "lucide-react";
import { COMPANY, EN_STANDARDS } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Kurumsal & Hakkımızda",
  description:
    "İstanbul Kartal merkezli Atlas İş Güvenliği kurumsal profili, kalite politikası ve CE / EN kişisel koruyucu donanım standartları rehberi.",
};

export default function KurumsalPage() {
  return (
    <main>
      {/* Page Banner */}
      <section className="relative bg-[#071426] bg-corp-grid text-white py-16 lg:py-22 overflow-hidden">
        <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-amber-500/12 blur-[120px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-amber-400 mb-3">
            <span className="w-6 h-0.5 bg-amber-400" />
            Kurumsal
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight max-w-3xl">
            Hakkımızda ve Kalite Standartlarımız
          </h1>
          <p className="mt-4 text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            Atlas İş Güvenliği, İstanbul Kartal merkezinden Türkiye genelindeki işletmelere CE ve
            EN standartlarına uygun kişisel koruyucu donanım (KKD) tedariki sağlar.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-5 text-slate-600 leading-relaxed">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A]">
              Güvenilir KKD Tedarikinde Kurumsal Yaklaşım
            </h2>
            <p>
              <strong>{COMPANY.name}</strong>, çalışma sahalarındaki riskleri en aza indirmek
              amacıyla uluslararası standartlara (CE ve ilgili EN normlarına) uygun kişisel koruyucu
              donanım ve iş güvenliği ekipmanlarını tek çatı altında sunar.
            </p>
            <p>
              Kafa, göz/yüz, kulak ve solunum koruyuculardan iş eldivenlerine, S1P/S3 iş
              ayakkabılarından yüksekte çalışma, trafik malzemeleri ve kilitleme-etiketleme (LOTO)
              ürünlerine kadar geniş stok yelpazemizle hem bireysel müşterilerimize hem de kurumsal
              satın alma departmanlarına hizmet veriyoruz.
            </p>
            <p>
              Standart iş elbiselerinin yanında yüksek görünürlüklü (Hi-Vis), alev almaz ve
              outdoor/softshell iş kıyafetleri ile 3M, UVEX ve SARA gibi sektör lideri markaları
              toptan fiyat ve özel iskonto avantajlarıyla tedarik ediyoruz.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 rounded-lg bg-[#F6F8FA] border border-slate-200">
              <div className="flex items-center gap-2.5 text-[#0B1F3A] font-bold mb-2">
                <ShieldCheck className="w-5 h-5 text-amber-600" />
                Misyonumuz
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Çalışanların sağlığını ve güvenliğini koruyan, mevzuata tam uyumlu, belgeli ve
                ergonomik iş güvenliği ekipmanlarını doğru ürün danışmanlığı ve zamanında teslimat
                ile sunmak.
              </p>
            </div>
            <div className="p-6 rounded-lg bg-[#F6F8FA] border border-slate-200">
              <div className="flex items-center gap-2.5 text-[#0B1F3A] font-bold mb-2">
                <Award className="w-5 h-5 text-amber-600" />
                Kalite Politikamız
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                AB 2016/425 KKD Yönetmeliği ve 6331 Sayılı İSG Kanunu kapsamında yalnızca CE
                işaretli, test raporlu ve izlenebilir orijinal markalarla çalışmak.
              </p>
            </div>
            <div className="p-6 rounded-lg bg-[#F6F8FA] border border-slate-200">
              <div className="flex items-center gap-2.5 text-[#0B1F3A] font-bold mb-2">
                <Building2 className="w-5 h-5 text-amber-600" />
                Kurumsal Tedarik Güvencemiz
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Fabrika, şantiye ve işletmeler için teklif usulü çalışma, düzenli stok planlaması
                ve kurumsal logo baskı/nakış desteği sağlamak.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CE & EN Standards Guide */}
      <section className="py-20 bg-[#F6F8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-3">
              Teknik Mevzuat Rehberi
            </div>
            <h2 className="text-3xl font-extrabold text-[#0B1F3A]">
              CE ve EN Standartları Referans Tablosu
            </h2>
            <p className="mt-3 text-slate-600 leading-relaxed">
              İSG uzmanları ve satın alma ekipleri için temel kişisel koruyucu donanım standartları.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {EN_STANDARDS.map((std) => (
              <div key={std.code} className="p-6 rounded-2xl bg-white border border-slate-200/90 card-executive">
                <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-md mb-3">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" />
                  {std.code}
                </div>
                <h3 className="text-base font-bold text-[#071426]">{std.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{std.scope}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 rounded-lg bg-[#0B1F3A] text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold">Teknik Şartname veya Ürün Danışmanlığı mı Gerekiyor?</h3>
              <p className="mt-1 text-sm text-slate-300">
                Sahanızdaki risk sınıfına uygun EN sertifikalı ürün listesini birlikte hazırlayalım.
              </p>
            </div>
            <Link
              href="/teklif"
              className="inline-flex items-center gap-2 px-6 py-3 rounded bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold shrink-0 transition-colors"
            >
              Kurumsal Teklif Al
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
