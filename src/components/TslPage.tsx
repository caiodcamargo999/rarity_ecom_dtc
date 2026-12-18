"use client";

import HeaderV2 from "@/components/lp2/HeaderV2";
import { ScaleHero, ScaleProblem, ScaleEngine, ScaleProcess, ScaleFaq } from "@/components/scale/ScaleNarrative";
import RarityAdCarouselV2 from "@/components/lp2/RarityAdCarouselV2";
import CreativeShowcaseSection from "@/components/CreativeShowcaseSection";
import ScaleCtaSectionV2 from "@/components/lp2/ScaleCtaSectionV2";
import BookingSection, { scrollToBooking } from "@/components/BookingSection";
import { pauseAllVturbVideos } from "@/components/VturbPlayer";

interface TslPageProps {
  headlineVariant?: "default" | "growth-team";
  lang?: "en" | "pt";
}

export default function TslPage({ headlineVariant = "default", lang = "en" }: TslPageProps) {
  const handleOpenAudit = () => {
    pauseAllVturbVideos();
    scrollToBooking();
  };

  return (
    <main className="min-h-screen bg-[#001244] text-white selection:bg-[#D80064] selection:text-white relative font-sans">
      {/* 1. Sticky Dark Blue Header */}
      <HeaderV2 onOpenAudit={handleOpenAudit} />

      {/* 2. Hero Section (Headline + Painted Brush + Wave BG + Dual Action Buttons + NPS + Badges) */}
      <ScaleHero onOpenAudit={handleOpenAudit} lang={lang} angle={headlineVariant === "growth-team" ? "team" : "rollercoaster"} />

      <ScaleProblem lang={lang} />

      <ScaleEngine lang={lang} />

      {/* 3. Rarity Ad Creative & Campaign Cases Carousel */}
      <RarityAdCarouselV2 onOpenAudit={handleOpenAudit} lang={lang} />

      {/* 3.1 Proprietary Creative Studio 3D Showcase */}
      <CreativeShowcaseSection onOpenAudit={handleOpenAudit} lang={lang} />

      <ScaleProcess lang={lang} />

      <ScaleFaq lang={lang} />

      {/* 6. Ready to Scale (CTA Banner + Official Badges) */}
      <ScaleCtaSectionV2 onOpenAudit={handleOpenAudit} lang={lang} />

      {/* 6.1 Inline Cal.com booking calendar */}
      <BookingSection lang={lang} variant="navy" />

      {/* 7. Minimalist Footer */}
      <footer className="py-8 bg-[#000820] border-t border-white/10 text-center relative z-10">
        <p className="font-mono text-xs sm:text-sm text-white/60 tracking-wider">
          {lang === "pt" ? "Rarity 2026 - todos os direitos reservados" : "Rarity 2026 - all rights reserved"}
        </p>
      </footer>
    </main>
  );
}
