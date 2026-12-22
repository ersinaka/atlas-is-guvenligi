"use client";

import { useState } from "react";
import type { CatalogItem } from "@/data/catalog";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { CatalogSection } from "@/components/CatalogSection";
import { WorkwearAndBrands } from "@/components/WorkwearAndBrands";
import { WholesaleQuoteSection } from "@/components/WholesaleQuoteSection";
import { ContactLocationSection } from "@/components/ContactLocationSection";
import { QuoteDrawer, type QuoteItem } from "@/components/QuoteDrawer";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleAddToQuote = (item: CatalogItem, quantity = 10) => {
    setQuoteItems((prev) => {
      const existing = prev.find((q) => q.item.id === item.id);
      if (existing) {
        return prev.map((q) =>
          q.item.id === item.id ? { ...q, quantity: q.quantity + quantity } : q
        );
      }
      return [...prev, { item, quantity }];
    });
  };

  const handleUpdateQty = (id: string, quantity: number) => {
    setQuoteItems((prev) =>
      prev.map((q) => (q.item.id === id ? { ...q, quantity } : q))
    );
  };

  const handleRemove = (id: string) => {
    setQuoteItems((prev) => prev.filter((q) => q.item.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        quoteCount={quoteItems.length}
        onOpenQuoteDrawer={() => setDrawerOpen(true)}
      />

      <main className="flex-1">
        <Hero />
        <CatalogSection
          quoteIds={quoteItems.map((q) => q.item.id)}
          onAddToQuote={handleAddToQuote}
        />
        <WorkwearAndBrands />
        <WholesaleQuoteSection
          quoteItems={quoteItems}
          onOpenDrawer={() => setDrawerOpen(true)}
        />
        <ContactLocationSection />
      </main>

      <Footer />

      <QuoteDrawer
        open={drawerOpen}
        items={quoteItems}
        onClose={() => setDrawerOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onClear={() => setQuoteItems([])}
      />
    </div>
  );
}
