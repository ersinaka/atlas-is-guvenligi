"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { CORPORATE_FAQS } from "@/data/catalog";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200/80 border border-slate-200/90 rounded-2xl bg-white overflow-hidden shadow-xs">
      {CORPORATE_FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#F6F8FA] transition-colors cursor-pointer"
              aria-expanded={isOpen}
            >
              <span className="text-sm sm:text-base font-bold text-[#0B1F3A]">{item.q}</span>
              <ChevronDown
                className={`w-5 h-5 text-slate-500 shrink-0 transition-transform ${
                  isOpen ? "rotate-180 text-amber-600" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">{item.a}</div>
            )}
          </div>
        );
      })}
    </div>
  );
}
