"use client";

import React, { useState } from "react";
import type { PricingPackage, Project, SiteSettings } from "@/lib/types";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { DiagonalStackSection } from "./DiagonalStackSection";
import { BriefAndOrbitalSection } from "./BriefAndOrbitalSection";
import { RoyalWorkAndMobileSection } from "./RoyalWorkAndMobileSection";
import { ServicesSection } from "./ServicesSection";
import { NexvoraLogoPromoSection } from "./NexvoraLogoPromoSection";
import { PricingSection } from "./PricingSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";

interface AgencyExperienceProps {
  initialProjects: Project[];
  initialPricing: PricingPackage[];
  initialSettings: SiteSettings;
}

export function AgencyExperience({
  initialProjects,
  initialPricing,
  initialSettings,
}: AgencyExperienceProps) {
  const [prefillType, setPrefillType] = useState<string | undefined>(undefined);
  const [prefillNote, setPrefillNote] = useState<string | undefined>(undefined);

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleRequestSimilar = (project: Project) => {
    setPrefillType(project.category);
    setPrefillNote(
      `I would like a custom website inspired by "${project.name}" (${project.category}). Please share timeline and pricing.`
    );
    scrollToContact();
  };

  const handleSelectPackage = (pkg: PricingPackage) => {
    setPrefillNote(
      `Interested in the "${pkg.name}" package (${pkg.price} · ${pkg.billing_note}). Please send a custom quote.`
    );
    scrollToContact();
  };

  const handleQuickPrompt = (idea: string) => {
    setPrefillNote(idea);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-[#F5F5F3] text-[#111216]">
      <Navbar />
      <main>
        {/* 1. Video 00:00–00:05: Editorial Serif + Sweeping Curved 3D Card Ribbon */}
        <HeroSection featuredProjects={initialProjects} />

        {/* 2. Video 00:06–00:13: 3D Diagonal Card Stack + Category Pull-Out */}
        <DiagonalStackSection
          projects={initialProjects}
          onRequestSimilar={handleRequestSimilar}
        />

        {/* 3. Video 00:14–00:17: "Built for the brief" Arch + Dark Orbital Speed Stage */}
        <BriefAndOrbitalSection
          projects={initialProjects}
          onQuickPrompt={handleQuickPrompt}
        />

        {/* 4. Video 00:18–00:24: Royal-Blue "Selected work, 2024—2026" + "Every site, in your pocket." */}
        <RoyalWorkAndMobileSection
          projects={initialProjects}
          onRequestSimilar={handleRequestSimilar}
        />

        {/* 5. NEXVORA.Logo — AI Logo Generator Studio Section */}
        <NexvoraLogoPromoSection />

        {/* 6. Your 6 Core Services */}
        <ServicesSection />

        {/* 6. Your 4 Editable INR/USD Pricing Tiers */}
        <PricingSection
          packages={initialPricing}
          onSelectPackage={handleSelectPackage}
        />

        {/* 7. Video 00:25: Royal-Blue "Let's build yours." Glass Form + WhatsApp */}
        <ContactSection
          settings={initialSettings}
          prefillType={prefillType}
          prefillNote={prefillNote}
        />
      </main>
      <Footer settings={initialSettings} />
    </div>
  );
}
