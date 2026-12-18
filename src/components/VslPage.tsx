"use client";

import Header from "@/components/Header";
import CaseStudiesSection from "@/components/CaseStudiesSection";
import CreativeShowcaseSection from "@/components/CreativeShowcaseSection";
import { ScaleHero, ScaleProblem, ScaleEngine, ScaleProcess, ScaleFaq } from "@/components/scale/ScaleNarrative";
import Footer from "@/components/Footer";
import BookingSection, { scrollToBooking } from "@/components/BookingSection";
import { pauseAllVturbVideos } from "@/components/VturbPlayer";

interface VslPageProps {
  headlineVariant?: "default" | "growth-team";
}

export default function VslPage({ headlineVariant = "default" }: VslPageProps) {
  const handleOpenAudit = () => {
    pauseAllVturbVideos();
    scrollToBooking();
  };


  return (
    <main className="min-h-screen rarity-bg relative selection:bg-[#D80064] selection:text-white">
      {/* Top Navigation Bar */}
      <Header />

      <ScaleHero onOpenAudit={handleOpenAudit} lang="en" videoPlaceholder angle={headlineVariant === "growth-team" ? "team" : "bank"} />

      <ScaleProblem />

      <ScaleEngine />

      {/* Case Studies & Testimonials */}
      <CaseStudiesSection
        onOpenAudit={handleOpenAudit}
        isCtaVisible={true}
      />

      {/* Real Client Ad Creatives 3D Showcase */}
      <CreativeShowcaseSection
        onOpenAudit={handleOpenAudit}
        isCtaVisible={true}
      />

      <ScaleProcess />

      <ScaleFaq />

      {/* Inline Cal.com booking calendar */}
      <BookingSection />

      {/* Footer */}
      <Footer />

    </main>
  );
}
