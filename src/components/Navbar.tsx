"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Phone, Mail, MapPin, Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import { COMPANY, PRODUCT_GROUPS } from "@/data/catalog";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 bg-white/92 backdrop-blur-xl border-b border-slate-200/80 print:hidden">
      {/* Executive Top Utility Bar */}
      <div className="bg-[#071426] text-slate-300 text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 truncate">
            <span className="inline-flex items-center gap-1.5 truncate">
              <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="truncate">{COMPANY.address}</span>
            </span>
            <span className="hidden lg:inline text-white/20">|</span>
            <span className="hidden lg:inline text-slate-400">{COMPANY.hours}</span>
          </div>
          <div className="flex items-center gap-5 shrink-0">
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center gap-1.5 text-white hover:text-amber-400 transition-colors font-mono text-[11px] font-medium"
            >
              <Phone className="w-3 h-3 text-amber-400" />
              {COMPANY.phoneDisplay}
            </a>
            <a
              href={`mailto:${COMPANY.email}`}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-white transition-colors text-[11px]"
            >
              <Mail className="w-3 h-3 text-amber-400" />
              {COMPANY.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main Corporate Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3.5 shrink-0 group">
          <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-[#0B1F3A] to-[#071426] flex items-center justify-center shadow-sm ring-1 ring-[#0B1F3A]/15 group-hover:ring-amber-500/50 transition-all">
            <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none" aria-hidden="true">
              <path
                d="M16 3.5L5 8.5V16C5 22.6 9.7 28 16 30.2C22.3 28 27 22.6 27 16V8.5L16 3.5Z"
                stroke="#F59E0B"
                strokeWidth="2.1"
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
            <div className="text-[19px] font-extrabold tracking-tight text-[#071426]">
              ATLAS <span className="font-semibold text-slate-500">İş Güvenliği</span>
            </div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
              CE &amp; EN Kurumsal KKD
            </div>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Ana menü">
          <Link
            href="/"
            className={`text-sm font-semibold py-2 relative transition-colors ${
              isActive("/") ? "text-[#071426]" : "text-slate-600 hover:text-[#071426]"
            }`}
          >
            Ana Sayfa
            {isActive("/") && (
              <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-amber-500 rounded-full" />
            )}
          </Link>

          <Link
            href="/kurumsal"
            className={`text-sm font-semibold py-2 relative transition-colors ${
              isActive("/kurumsal") ? "text-[#071426]" : "text-slate-600 hover:text-[#071426]"
            }`}
          >
            Kurumsal
            {isActive("/kurumsal") && (
              <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-amber-500 rounded-full" />
            )}
          </Link>

          {/* Visual Mega-Dropdown for Product Groups */}
          <div
            className="relative"
            onMouseEnter={() => setProductsMenuOpen(true)}
            onMouseLeave={() => setProductsMenuOpen(false)}
          >
            <Link
              href="/urunler"
              className={`inline-flex items-center gap-1 text-sm font-semibold py-2 relative transition-colors ${
                isActive("/urunler") ? "text-[#071426]" : "text-slate-600 hover:text-[#071426]"
              }`}
            >
              Ürün Grupları
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  productsMenuOpen ? "rotate-180 text-amber-600" : ""
                }`}
              />
              {isActive("/urunler") && (
                <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-amber-500 rounded-full" />
              )}
            </Link>

            {productsMenuOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[640px]">
                <div className="bg-white rounded-xl border border-slate-200/90 shadow-2xl shadow-[#071426]/12 p-4">
                  <div className="grid grid-cols-2 gap-2.5">
                    {PRODUCT_GROUPS.map((g) => (
                      <Link
                        key={g.slug}
                        href={`/urunler/${g.slug}`}
                        onClick={() => setProductsMenuOpen(false)}
                        className="group/item flex items-center gap-3 p-2.5 rounded-lg hover:bg-[#F7F9FC] border border-transparent hover:border-slate-200/80 transition-all"
                      >
                        <div className="relative w-14 h-11 rounded overflow-hidden bg-slate-900 shrink-0">
                          <Image
                            src={g.image}
                            alt={g.shortTitle}
                            fill
                            sizes="56px"
                            className="object-cover group-hover/item:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[#071426] group-hover/item:text-amber-700 truncate transition-colors">
                            {g.shortTitle}
                          </div>
                          <div className="text-[10px] font-mono text-slate-500 truncate mt-0.5">
                            {g.standards.slice(0, 3).join(" · ")}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between px-1">
                    <span className="text-xs text-slate-500">
                      3M, UVEX ve SARA yetkili kurumsal tedarik
                    </span>
                    <Link
                      href="/urunler"
                      onClick={() => setProductsMenuOpen(false)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0B1F3A] hover:text-amber-600 transition-colors"
                    >
                      Tüm Kataloğu Gör
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/iletisim"
            className={`text-sm font-semibold py-2 relative transition-colors ${
              isActive("/iletisim") ? "text-[#071426]" : "text-slate-600 hover:text-[#071426]"
            }`}
          >
            İletişim
            {isActive("/iletisim") && (
              <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-amber-500 rounded-full" />
            )}
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/teklif"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B1F3A] hover:bg-amber-600 text-white text-sm font-semibold shadow-sm transition-all"
          >
            Kurumsal Teklif Al
            <ArrowRight className="w-4 h-4" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 cursor-pointer"
            aria-label="Menü"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1 shadow-lg">
          {[
            { href: "/", label: "Ana Sayfa" },
            { href: "/kurumsal", label: "Kurumsal & Hakkımızda" },
            { href: "/urunler", label: "Ürün Grupları & Katalog" },
            { href: "/teklif", label: "Kurumsal Teklif Oluştur" },
            { href: "/iletisim", label: "İletişim & Kartal Mağaza" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`block px-3.5 py-2.5 rounded-lg text-sm font-semibold ${
                isActive(item.href)
                  ? "bg-[#F7F9FC] text-[#071426] border-l-2 border-amber-500"
                  : "text-slate-700 hover:bg-slate-50"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
