"use client";

import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { COMPANY } from "@/data/catalog";

interface NavbarProps {
  quoteCount: number;
  onOpenQuoteDrawer: () => void;
}

const LINKS = [
  { href: "#urun-gruplari", label: "Ürün Grupları" },
  { href: "#katalog-tablosu", label: "Katalog" },
  { href: "#markalar", label: "Markalar & Kıyafet" },
  { href: "#teklif", label: "Toptan Teklif" },
  { href: "#iletisim", label: "Kartal Mağaza" },
];

export function Navbar({ quoteCount, onOpenQuoteDrawer }: NavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#F4F3EF]/95 backdrop-blur-md border-b border-[#111214]/15">
      {/* Slim Technical Top Line */}
      <div className="bg-[#111214] text-[#D5D2C8] text-[11px] font-mono">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 h-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 truncate">
            <span className="text-[#E63B1E] font-semibold">CE / EN STANDARTLI KKD</span>
            <span className="hidden md:inline text-white/30">|</span>
            <span className="hidden md:inline truncate">{COMPANY.address}</span>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center gap-1.5 text-white hover:text-[#E63B1E] transition-colors"
            >
              <Phone className="w-3 h-3" />
              {COMPANY.phoneDisplay}
            </a>
            <span className="hidden sm:inline text-white/30">|</span>
            <span className="hidden sm:inline">{COMPANY.hours}</span>
          </div>
        </div>
      </div>

      {/* Main Architectural Bar */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
        {/* Sharp Geometric Wordmark */}
        <a href="#" className="flex items-center gap-3 shrink-0 group">
          <div className="w-8 h-8 bg-[#111214] flex items-center justify-center relative">
            <span className="block w-3 h-3 bg-[#E63B1E] group-hover:scale-110 transition-transform" />
          </div>
          <div className="leading-none">
            <span className="font-display text-2xl font-extrabold tracking-wide text-[#111214] block">
              ATLAS <span className="text-[#E63B1E]">İŞ GÜVENLİĞİ</span>
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Ana menü">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold uppercase tracking-wider text-[#111214]/75 hover:text-[#E63B1E] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenQuoteDrawer}
            className="h-10 px-4 border border-[#111214] bg-white hover:bg-[#111214] hover:text-white text-[#111214] font-mono text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-2"
          >
            <span>Teklif Listesi</span>
            <span
              className={`px-1.5 py-0.5 text-[11px] font-bold ${
                quoteCount > 0 ? "bg-[#E63B1E] text-white" : "bg-[#111214]/10 text-[#111214]"
              }`}
            >
              {quoteCount}
            </span>
          </button>

          <a
            href="#teklif"
            className="hidden sm:inline-flex items-center h-10 px-5 bg-[#E63B1E] hover:bg-[#111214] text-white font-mono text-xs font-semibold uppercase tracking-wider transition-colors"
          >
            Teklif Al
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden w-10 h-10 border border-[#111214]/20 flex items-center justify-center text-[#111214] cursor-pointer"
            aria-label="Menü"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="lg:hidden border-t border-[#111214]/15 bg-[#F4F3EF] px-4 py-4 space-y-1">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-2.5 px-2 text-sm font-semibold uppercase tracking-wider text-[#111214] border-b border-[#111214]/10"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
