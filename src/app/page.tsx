"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { CatalogSection } from "@/components/CatalogSection";
import { WorkwearAndBrands } from "@/components/WorkwearAndBrands";
import { ContactLocationSection } from "@/components/ContactLocationSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const [preselectedGroup, setPreselectedGroup] = useState("");

  const handleRequestQuoteForGroup = (groupTitle: string) => {
    setPreselectedGroup(groupTitle);
    const el = document.getElementById("iletisim");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <CatalogSection onRequestQuoteForGroup={handleRequestQuoteForGroup} />
        <WorkwearAndBrands />
        <ContactLocationSection preselectedGroup={preselectedGroup} />
      </main>
      <Footer />
    </div>
  );
}
