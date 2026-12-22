"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Menu, X } from "lucide-react";
import { COMPANY } from "@/data/catalog";

const NAV_ITEMS = [
  { href: "#kurumsal", label: "Kurumsal" },
  { href: "#urun-gruplari", label: "Ürün Grupları" },
  { href: "#hizmetler", label: "Kurumsal Satış" },
  { href: "#markalar", label: "Markalar" },
  { href: "#iletisim", label: "İletişim" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
      {/* Corporate Top Bar */}
      <div className="bg-[#0B1F3A] text-slate-300 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-5 truncate">
            <span className="inline-flex items-center gap-1.5 truncate">
              <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="truncate">{COMPANY.address}</span>
            </span>
            <span className="hidden lg:inline text-slate-500">|</span>
            <span className="hidden lg:inline text-slate-300">{COMPANY.hours}</span>
          </div>
          <div className="flex items-center gap-5 shrink-0">
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center gap-1.5 text-white hover:text-amber-400 transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              {COMPANY.phoneDisplay}
            </a>
            <a
              href={`mailto:${COMPANY.email}`}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-amber-400" />
              {COMPANY.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main Corporate Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-3 shrink-0">
          <div className="w-10 h-10 rounded bg-[#0B1F3A] flex items-center justify-center">
            <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none" aria-hidden="true">
              <path
                d="M16 4L5 8.8V16C5 22.4 9.7 27.8 16 30C22.3 27.8 27 22.4 27 16V8.8L16 4Z"
                stroke="#F59E0B"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path
                d="M11.5 20.5L16 10.5L20.5 20.5M13.2 17.5H18.8"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="leading-tight">
            <div className="text-lg font-extrabold tracking-tight text-[#0B1F3A]">
              ATLAS <span className="font-semibold text-slate-600">İş Güvenliği</span>
            </div>
            <div className="text-[11px] font-medium text-slate-500">
              Kişisel Koruyucu Donanım &amp; Endüstriyel Tedarik
            </div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Ana menü">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-slate-700 hover:text-[#0B1F3A] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#iletisim"
            className="hidden sm:inline-flex items-center px-5 py-2.5 rounded bg-[#0B1F3A] hover:bg-[#163661] text-white text-sm font-semibold transition-colors"
          >
            Kurumsal Teklif Al
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-2 rounded text-slate-700 hover:bg-slate-100 cursor-pointer"
            aria-label="Menü"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#iletisim"
            onClick={() => setMobileOpen(false)}
            className="block mt-2 text-center px-4 py-2.5 rounded bg-[#0B1F3A] text-white text-sm font-semibold"
          >
            Kurumsal Teklif Al
          </a>
        </div>
      )}
    </header>
  );
}
