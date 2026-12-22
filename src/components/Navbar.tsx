"use client";

import { useState } from "react";
import { Phone, MapPin, ClipboardList, Menu, X, ShieldCheck } from "lucide-react";
import { COMPANY } from "@/data/catalog";

interface NavbarProps {
  quoteCount: number;
  onOpenQuoteDrawer: () => void;
}

const NAV_LINKS = [
  { href: "#katalog", label: "Ürün Kataloğu" },
  { href: "#is-kiyafetleri", label: "İş Kıyafetleri & Markalar" },
  { href: "#standartlar", label: "CE & EN Standartları" },
  { href: "#kurumsal-teklif", label: "Kurumsal & Toptan" },
  { href: "#iletisim", label: "İletişim & Konum" },
];

export function Navbar({ quoteCount, onOpenQuoteDrawer }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Industrial Utility Strip */}
      <div className="bg-[#0E1116] text-slate-300 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between text-xs">
          <div className="flex items-center gap-4 min-w-0">
            <span className="inline-flex items-center gap-1.5 text-orange-400 font-medium shrink-0">
              <ShieldCheck className="w-3.5 h-3.5" />
              CE &amp; EN Sertifikalı KKD Tedariki
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-slate-400 truncate">
              <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              {COMPANY.address}
            </span>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors font-mono"
            >
              <Phone className="w-3.5 h-3.5 text-orange-400" />
              {COMPANY.phoneDisplay}
            </a>
            <span className="hidden sm:inline text-slate-600">|</span>
            <span className="hidden sm:inline text-slate-400">Toptan &amp; Kurumsal İskonto</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand Mark */}
          <a href="#" className="flex items-center gap-3 group shrink-0">
            <div className="w-10 h-10 rounded-lg bg-[#0E1116] flex items-center justify-center relative overflow-hidden ring-1 ring-slate-900/10 group-hover:ring-orange-500/50 transition-all">
              <svg
                viewBox="0 0 36 36"
                className="w-6 h-6"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M18 4L6 9.2V17.4C6 24.8 11.1 30.8 18 33C24.9 30.8 30 24.8 30 17.4V9.2L18 4Z"
                  stroke="#F97316"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <path
                  d="M13 22.5L18 11.5L23 22.5M14.8 19.2H21.2"
                  stroke="#FFFFFF"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="leading-tight">
              <div className="text-base font-extrabold tracking-tight text-[#0E1116]">
                ATLAS <span className="text-orange-600">İŞ GÜVENLİĞİ</span>
              </div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                KKD &amp; Endüstriyel Tedarik
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Ana menü">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-700 hover:text-orange-600 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenQuoteDrawer}
              className="relative inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:border-orange-500 hover:bg-orange-50/50 text-slate-800 text-sm font-semibold transition-all cursor-pointer"
            >
              <ClipboardList className="w-4 h-4 text-orange-600" />
              <span className="hidden sm:inline">Teklif Listesi</span>
              <span
                className={`inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full text-xs font-mono font-bold ${
                  quoteCount > 0
                    ? "bg-orange-600 text-white"
                    : "bg-slate-200 text-slate-700"
                }`}
              >
                {quoteCount}
              </span>
            </button>

            <a
              href="#kurumsal-teklif"
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg bg-[#0E1116] hover:bg-orange-600 text-white text-sm font-semibold transition-colors"
            >
              Teklif Al
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Menüyü aç/kapat"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-orange-50 hover:text-orange-600 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              <a
                href="#kurumsal-teklif"
                onClick={() => setMobileOpen(false)}
                className="w-full text-center px-4 py-2.5 rounded-lg bg-orange-600 text-white text-sm font-semibold"
              >
                Kurumsal Teklif Formu
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
