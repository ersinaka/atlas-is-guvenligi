"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Mail, MapPin, Menu, X, ChevronDown } from "lucide-react";
import { COMPANY, PRODUCT_GROUPS } from "@/data/catalog";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 print:hidden">
      {/* Corporate Top Bar */}
      <div className="bg-[#0B1F3A] text-slate-300 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 truncate">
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

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 shrink-0">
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
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Ana menü">
          <Link
            href="/"
            className={`text-sm font-semibold transition-colors ${
              isActive("/") ? "text-[#0B1F3A] underline decoration-amber-500 decoration-2 underline-offset-8" : "text-slate-600 hover:text-[#0B1F3A]"
            }`}
          >
            Ana Sayfa
          </Link>

          <Link
            href="/kurumsal"
            className={`text-sm font-semibold transition-colors ${
              isActive("/kurumsal") ? "text-[#0B1F3A] underline decoration-amber-500 decoration-2 underline-offset-8" : "text-slate-600 hover:text-[#0B1F3A]"
            }`}
          >
            Kurumsal
          </Link>

          {/* Products Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setProductsMenuOpen(true)}
            onMouseLeave={() => setProductsMenuOpen(false)}
          >
            <Link
              href="/urunler"
              className={`inline-flex items-center gap-1 text-sm font-semibold transition-colors py-2 ${
                isActive("/urunler") ? "text-[#0B1F3A] underline decoration-amber-500 decoration-2 underline-offset-8" : "text-slate-600 hover:text-[#0B1F3A]"
              }`}
            >
              Ürün Grupları
              <ChevronDown className="w-4 h-4" />
            </Link>

            {productsMenuOpen && (
              <div className="absolute left-0 top-full pt-1 w-80">
                <div className="bg-white rounded-lg border border-slate-200 shadow-xl py-2">
                  {PRODUCT_GROUPS.map((g) => (
                    <Link
                      key={g.slug}
                      href={`/urunler/${g.slug}`}
                      onClick={() => setProductsMenuOpen(false)}
                      className="block px-4 py-2.5 hover:bg-[#F6F8FA] transition-colors"
                    >
                      <div className="text-sm font-semibold text-[#0B1F3A]">{g.shortTitle}</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        {g.standards.slice(0, 3).join(" · ")}
                      </div>
                    </Link>
                  ))}
                  <div className="border-t border-slate-100 mt-1 pt-1 px-4 py-2">
                    <Link
                      href="/urunler"
                      onClick={() => setProductsMenuOpen(false)}
                      className="text-xs font-bold text-amber-700 hover:text-[#0B1F3A]"
                    >
                      Tüm Ürün Kataloğunu Görüntüle →
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/iletisim"
            className={`text-sm font-semibold transition-colors ${
              isActive("/iletisim") ? "text-[#0B1F3A] underline decoration-amber-500 decoration-2 underline-offset-8" : "text-slate-600 hover:text-[#0B1F3A]"
            }`}
          >
            İletişim
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/teklif"
            className="hidden sm:inline-flex items-center px-5 py-2.5 rounded bg-[#0B1F3A] hover:bg-amber-600 text-white text-sm font-semibold transition-colors"
          >
            Kurumsal Teklif Al
          </Link>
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

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1">
          {[
            { href: "/", label: "Ana Sayfa" },
            { href: "/kurumsal", label: "Kurumsal & Hakkımızda" },
            { href: "/urunler", label: "Ürün Grupları & Katalog" },
            { href: "/teklif", label: "Kurumsal Teklif Talebi" },
            { href: "/iletisim", label: "İletişim & Kartal Mağaza" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
