import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Star } from "lucide-react";
import { COMPANY } from "@/data/catalog";

export function Hero() {
  return (
    <section className="bg-[#F4F3EF] border-b border-[#111214]/15">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6 px-4 sm:px-6 lg:px-10 py-12 lg:py-20 flex flex-col justify-between bg-blueprint border-b lg:border-b-0 lg:border-r border-[#111214]/15">
          <div>
            {/* Top Registration Line */}
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-[#111214]/70 mb-8">
              <span className="inline-flex items-center gap-1.5 text-[#111214] font-semibold">
                <span className="w-2 h-2 bg-[#E63B1E]" />
                {COMPANY.district}
              </span>
              <span className="text-[#111214]/25">/</span>
              <span className="inline-flex items-center gap-1 text-[#111214] font-semibold">
                <Star className="w-3 h-3 fill-[#E63B1E] text-[#E63B1E]" />
                {COMPANY.rating} ({COMPANY.reviewCount} Google)
              </span>
              <span className="text-[#111214]/25">/</span>
              <span>CE · EN STANDARTLI</span>
            </div>

            {/* Massive Architectural Headline */}
            <h1 className="font-display text-5xl sm:text-6xl xl:text-[5.25rem] font-extrabold uppercase leading-[0.94] tracking-tight text-[#111214]">
              ENDÜSTRİYEL
              <br />
              <span className="text-[#E63B1E]">İŞ GÜVENLİĞİ</span>
              <br />
              VE KKD TEDARİKİ
            </h1>

            <p className="mt-7 text-base sm:text-lg text-[#111214]/75 max-w-lg leading-relaxed">
              İstanbul Kartal merkezli tedarik noktamızda 3M, UVEX ve SARA başta olmak üzere CE ve
              EN belgeli kişisel koruyucu donanımlar, iş kıyafetleri, yüksekte çalışma ve LOTO
              sistemleri sunuyoruz.
            </p>

            {/* Sharp Rectangular CTAs */}
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#katalog-tablosu"
                className="inline-flex items-center gap-2.5 h-12 px-6 bg-[#111214] hover:bg-[#E63B1E] text-white font-mono text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                Kataloğu Aç
                <ArrowDownRight className="w-4 h-4" />
              </a>
              <a
                href="#teklif"
                className="inline-flex items-center gap-2.5 h-12 px-6 border border-[#111214] bg-white hover:bg-[#111214] hover:text-white text-[#111214] font-mono text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                Toptan Teklif İste
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Bottom Spec Strip */}
          <div className="mt-12 pt-6 border-t border-[#111214]/15 grid grid-cols-3 gap-4 font-mono">
            <div>
              <div className="text-[10px] uppercase tracking-wider text-[#111214]/50">Markalar</div>
              <div className="text-xs sm:text-sm font-bold text-[#111214] mt-0.5">3M · UVEX · SARA</div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-wider text-[#111214]/50">Satış Modeli</div>
              <div className="text-xs sm:text-sm font-bold text-[#111214] mt-0.5">Bireysel &amp; Toptan</div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-wider text-[#111214]/50">Uygunluk</div>
              <div className="text-xs sm:text-sm font-bold text-[#111214] mt-0.5">CE / EN Belgeli</div>
            </div>
          </div>
        </div>

        {/* Right Full-Bleed Editorial Photo */}
        <div className="lg:col-span-6 relative min-h-[380px] sm:min-h-[480px] lg:min-h-[640px] bg-[#111214]">
          <Image
            src="/images/hero-safety.jpg"
            alt="Atlas İş Güvenliği saha mühendisi ve KKD ekipmanları"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
          {/* Crisp Architectural Caption Block (No blur-pill slop) */}
          <div className="absolute bottom-0 left-0 right-0 sm:right-auto bg-[#111214] text-white px-5 py-4 border-t sm:border-r border-white/15">
            <div className="font-mono text-[10px] uppercase tracking-widest text-[#E63B1E]">
              STOK &amp; KURUMSAL SEVKİYAT
            </div>
            <div className="text-xs sm:text-sm font-medium mt-0.5">
              Cumhuriyet, Önal Sk. No:12 · Kartal / İstanbul
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
