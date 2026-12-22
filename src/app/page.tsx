"use client";

import { useState } from "react";
import type { Product } from "@/data/catalog";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { CatalogSection } from "@/components/CatalogSection";
import { WorkwearAndBrands } from "@/components/WorkwearAndBrands";
import { StandardsSection } from "@/components/StandardsSection";
import { WholesaleQuoteSection } from "@/components/WholesaleQuoteSection";
import { ContactLocationSection } from "@/components/ContactLocationSection";
import { QuoteDrawer, type QuoteItem } from "@/components/QuoteDrawer";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleAddToQuote = (product: Product, quantity = 10) => {
    setQuoteItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const handleUpdateQty = (productId: string, quantity: number) => {
    setQuoteItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemove = (productId: string) => {
    setQuoteItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClear = () => setQuoteItems([]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        quoteCount={quoteItems.length}
        onOpenQuoteDrawer={() => setDrawerOpen(true)}
      />

      <main className="flex-1">
        <Hero />
        <CatalogSection
          quoteIds={quoteItems.map((i) => i.product.id)}
          onAddToQuote={handleAddToQuote}
        />
        <WorkwearAndBrands />
        <StandardsSection />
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
        onClear={handleClear}
      />
    </div>
  );
}
