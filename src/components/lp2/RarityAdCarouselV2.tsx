"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import DashboardPreview from "@/components/common/DashboardPreview";

interface RarityAdCarouselV2Props {
  onOpenAudit: () => void;
  lang?: "en" | "pt";
}

interface AdCase {
  id: string;
  channel: string;
  channelColor: string;
  tag: string;
  title: string;
  image: string;
  screenshot?: string;
  stats: { label: string; value: string }[];
  summary: string;
  strategy: string[];
}

const adCasesEn: AdCase[] = [
  {
    id: "meta-1",
    channel: "Meta Ads",
    channelColor: "bg-blue-600/20 border-blue-500/40 text-blue-400",
    tag: "Meta Ads • DTC Brand Scaling",
    title: "8.32x ROAS & $2.95M+ In Verified Revenue",
    image: "/images/cases/meta-ads-case-1.png",
    stats: [
      { label: "Total Revenue", value: "$2.95M+" },
      { label: "Ad Spend", value: "$355k" },
      { label: "Avg ROAS", value: "8.32x" },
      { label: "Purchases", value: "7,641" },
    ],
    summary:
      "We restructured their campaign architecture from fragmented ad sets into a unified broad-targeting MER model with AI-native creative testing. CAC decreased by 34% while order volume scaled 4x.",
    strategy: [
      "Consolidated budget into unified Advantage+ and broad scaling campaigns",
      "Deployed 40+ AI creative variations testing new emotional angles",
      "Managed ad spend strictly against real contribution margin & MER",
    ],
  },
  {
    id: "meta-2",
    channel: "Meta Ads",
    channelColor: "bg-purple-600/20 border-purple-500/40 text-purple-400",
    tag: "Meta Ads • High-Velocity Sprints",
    title: "17.30x ROAS with Rapid Creative Iteration",
    image: "/images/cases/meta-ads-case-2.png",
    stats: [
      { label: "Purchase Value", value: "$431k+" },
      { label: "Ad Spend", value: "$24.9k" },
      { label: "Peak ROAS", value: "17.30x" },
      { label: "Cost / Checkout", value: "$16.06" },
    ],
    summary:
      "Using our proprietary AI production pipeline, we launched 35 hook variations in 7 days, isolating 3 breakout winning creatives that delivered a record 17.30x return on ad spend.",
    strategy: [
      "Ultra-fast AI video iteration targeting high-intent cold audiences",
      "Separated testing campaigns from scaling budget to protect margins",
      "Optimized post-click presell flow to maximize checkout completion",
    ],
  },
  {
    id: "google-1",
    channel: "Google Ads",
    channelColor: "bg-emerald-600/20 border-emerald-500/40 text-emerald-400",
    tag: "Google Ads • Search & PMax Scale",
    title: "10.86x ROAS & $10.7M+ in Omnichannel Sales",
    image: "/images/cases/google-ads-case-1.png",
    stats: [
      { label: "Total Sales", value: "$10.7M+" },
      { label: "Total Cost", value: "$983k" },
      { label: "Conv. Value / Cost", value: "10.86x" },
      { label: "Impressions", value: "97.1M" },
    ],
    summary:
      "Captured high-intent search traffic and scaled Performance Max alongside Meta. Running both channels as one single budget against blended MER created unstoppable cross-channel momentum.",
    strategy: [
      "Search keyword intent clustering with high negative keyword sculpting",
      "Feed-level Performance Max optimization for best-seller margins",
      "Full attribution cross-check against Shopify net bank deposits",
    ],
  },
  {
    id: "google-2",
    channel: "Google Ads",
    channelColor: "bg-teal-600/20 border-teal-500/40 text-teal-400",
    tag: "Google Ads • High-Volume Acquisition",
    title: "9.52x ROAS & $29.83 Cost Per Acquisition",
    image: "/images/cases/google-ads-case-2.png",
    stats: [
      { label: "Sales Volume", value: "$989k+" },
      { label: "Ad Spend", value: "$104k" },
      { label: "Cost / Conv", value: "$29.83" },
      { label: "Value / Cost", value: "9.52x" },
    ],
    summary:
      "Optimized bidding strategy for high contribution margin SKU bundles, driving cost per conversion down while keeping ROAS consistently above 9.5x across all quarters.",
    strategy: [
      "Custom Smart Bidding tROAS adjustments aligned with inventory cycle",
      "Audience signal enrichment using top 5% repeat buyer lists",
      "Targeted product listing ad dominance in non-branded categories",
    ],
  },
];

const adCasesPt: AdCase[] = [
  {
    id: "br-kona",
    channel: "Meta Ads",
    channelColor: "bg-blue-600/20 border-blue-500/40 text-blue-400",
    tag: "Meta Ads • Kona Beach Tennis",
    title: "17,30x de ROAS: R$ 24.956 investidos, R$ 431.782 em vendas",
    image: "/images/cases/br-meta-kona.webp",
    screenshot: "/images/cases/br-meta-kona.webp",
    stats: [
      { label: "Receita (valor de compra)", value: "R$ 431.782" },
      { label: "Investimento", value: "R$ 24.956" },
      { label: "ROAS", value: "17,30x" },
      { label: "Compras", value: "400" },
    ],
    summary:
      "O foco foi anunciar para um público quente: a Kona tem uma base de fãs muito fiel à marca, então 70% do investimento foi para esse público.",
    strategy: [
      "70% do investimento em público fã da marca",
      "Campanhas principais: Power Five, Catálogo, Experiência Instantânea, Vídeo, Estático e Carrossel",
      "Custo por compra de R$ 62,39 e R$ 16,06 por finalização iniciada. Fonte: Gerenciador de Anúncios do Meta, valores em R$",
    ],
  },
  {
    id: "br-volcom",
    channel: "Meta Ads",
    channelColor: "bg-purple-600/20 border-purple-500/40 text-purple-400",
    tag: "Meta Ads • Volcom",
    title: "14,55x de ROAS: R$ 250.403 investidos, R$ 3,6 milhões em vendas",
    image: "/images/cases/br-meta-volcom.webp",
    screenshot: "/images/cases/br-meta-volcom.webp",
    stats: [
      { label: "Receita (valor de compra)", value: "R$ 3.645.870" },
      { label: "Investimento", value: "R$ 250.403" },
      { label: "ROAS", value: "14,55x" },
      { label: "Campanhas", value: "393" },
    ],
    summary:
      "A estratégia principal foi trabalhar descontos em regiões específicas, que apresentam maior taxa de conversão.",
    strategy: [
      "Descontos segmentados por regiões de maior conversão",
      "Campanhas principais: Experiência Instantânea, Vídeo, Estático e Carrossel",
      "Resultado somado de 393 campanhas. Fonte: Gerenciador de Anúncios do Meta, valores em R$",
    ],
  },
  {
    id: "br-hurley",
    channel: "Meta Ads",
    channelColor: "bg-sky-600/20 border-sky-500/40 text-sky-400",
    tag: "Meta Ads • Hurley",
    title: "8,32x de ROAS: R$ 355.659 investidos, R$ 2,96 milhões em vendas",
    image: "/images/cases/br-meta-hurley.webp",
    screenshot: "/images/cases/br-meta-hurley.webp",
    stats: [
      { label: "Receita (valor de compra)", value: "R$ 2.959.895" },
      { label: "Investimento", value: "R$ 355.659" },
      { label: "ROAS", value: "8,32x" },
      { label: "Compras", value: "7.641" },
    ],
    summary:
      "A estratégia foi trabalhar todas as etapas do funil, com comunicação específica para cada público, incluindo quem assistiu aos vídeos e quem engajou com o perfil da marca.",
    strategy: [
      "Comunicação específica para cada etapa do funil",
      "Campanhas principais: Power Five, Catálogo, Experiência Instantânea, Vídeo, Estático e Carrossel",
      "Custo por compra de R$ 46,55. Fonte: Gerenciador de Anúncios do Meta, valores em R$",
    ],
  },
  {
    id: "br-labellamafia",
    channel: "Meta Ads",
    channelColor: "bg-fuchsia-600/20 border-fuchsia-500/40 text-fuchsia-400",
    tag: "Meta Ads • Labellamafia",
    title: "12,41x de ROAS: R$ 160.172 investidos, R$ 1,99 milhão em vendas",
    image: "/images/cases/br-meta-labellamafia.webp",
    screenshot: "/images/cases/br-meta-labellamafia.webp",
    stats: [
      { label: "Receita (valor de compra)", value: "R$ 1.987.737" },
      { label: "Investimento", value: "R$ 160.172" },
      { label: "ROAS", value: "12,41x" },
      { label: "Campanhas", value: "318" },
    ],
    summary:
      "A estratégia foi captar públicos frios e convertê-los com remarketing: quem não conhecia a marca trouxe ótimos resultados por causa da oferta.",
    strategy: [
      "Captação de público frio e conversão via remarketing",
      "Campanhas principais: Power Five, Catálogo, Experiência Instantânea, Vídeo, Estático e Carrossel",
      "Resultado somado de 318 campanhas. Fonte: Gerenciador de Anúncios do Meta, valores em R$",
    ],
  },
];

export default function RarityAdCarouselV2({ onOpenAudit, lang = "en" }: RarityAdCarouselV2Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const isPt = lang === "pt";
  const adCases = isPt ? adCasesPt : adCasesEn;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % adCases.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + adCases.length) % adCases.length);
  };

  const current = adCases[currentIndex];

  return (
    <section id="cases" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#00103A] overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-xs sm:text-sm font-extrabold tracking-widest text-brand-teal uppercase block mb-2">
            {isPt ? "CASES REAIS & PROVAS DE PERFORMANCE" : "PROVEN AD CAMPAIGNS & PERFORMANCE PROOF"}
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            {isPt ? "Cases da Rarity & Resultados Comprovados" : "Rarity Ad Cases & Performance Proof"}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/80 max-w-xl mx-auto">
            {isPt
              ? "Explore nossos dashboards reais, arquiteturas de campanhas e números verificados de faturamento."
              : "Explore our real dashboard proofs, ad campaign architectures, and verified revenue numbers."}
          </p>
        </div>

        {/* Carousel Container with Side Navigation Arrows */}
        <div className="relative px-2 sm:px-4">
          {/* Left Arrow on Side */}
          <button
            onClick={prevSlide}
            className="absolute left-0 sm:-left-6 lg:-left-7 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-[#000c2e]/95 hover:bg-[#D80064] text-white border-2 border-white/20 hover:border-brand-teal shadow-[0_0_25px_rgba(0,0,0,0.7)] flex items-center justify-center transition-all duration-200 cursor-pointer group hover:scale-105"
            aria-label="Previous case"
          >
            <ChevronLeft className="w-5 h-5 sm:w-7 sm:h-7 group-hover:-translate-x-0.5 transition-transform" />
          </button>

          {/* Right Arrow on Side */}
          <button
            onClick={nextSlide}
            className="absolute right-0 sm:-right-6 lg:-right-7 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-[#000c2e]/95 hover:bg-[#D80064] text-white border-2 border-white/20 hover:border-brand-teal shadow-[0_0_25px_rgba(0,0,0,0.7)] flex items-center justify-center transition-all duration-200 cursor-pointer group hover:scale-105"
            aria-label="Next case"
          >
            <ChevronRight className="w-5 h-5 sm:w-7 sm:h-7 group-hover:translate-x-0.5 transition-transform" />
          </button>

          {/* Active Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
              className="bg-[#000c2e] border border-white/15 rounded-3xl p-6 sm:p-10 shadow-2xl overflow-hidden relative"
            >
              {/* Top Tag & Channel Pill */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${current.channelColor}`}>
                  {current.tag}
                </span>
                <span className="text-xs font-mono text-white/50">
                  Case {currentIndex + 1} of {adCases.length}
                </span>
              </div>

              {/* Case Title */}
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-6 leading-tight">
                {current.title}
              </h3>

              {/* 4 Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 my-6">
                {current.stats.map((st, i) => (
                  <div
                    key={i}
                    className="bg-white/[0.04] border border-white/10 rounded-2xl p-4 text-center"
                  >
                    <div className="text-2xl sm:text-3xl font-extrabold text-brand-teal font-mono">
                      {st.value}
                    </div>
                    <div className="text-[11px] sm:text-xs text-white/70 uppercase font-semibold mt-1">
                      {st.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* High-Definition Ad & Campaign Dashboard Showcase */}
              <div className="w-full my-6">
                {current.screenshot ? (
                  <Image
                    src={current.screenshot}
                    alt={current.title}
                    width={1200}
                    height={500}
                    className="w-full h-auto rounded-xl border border-white/10"
                  />
                ) : (
                  <DashboardPreview caseId={current.id} />
                )}
              </div>

              {/* Strategy Highlights */}
              <div className="mt-8 pt-6 border-t border-white/10 space-y-2">
                <p className="text-sm sm:text-base text-white/80 leading-relaxed font-medium">
                  {current.summary}
                </p>
                <ul className="space-y-1.5 pt-2 grid grid-cols-1 md:grid-cols-3 gap-3">
                  {current.strategy.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-white/70 bg-white/[0.02] border border-white/5 rounded-xl p-3">
                      <CheckCircle2 className="w-4 h-4 text-brand-teal shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots Navigation Centered at Bottom */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {adCases.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  currentIndex === idx
                    ? "w-8 bg-brand-teal shadow-[0_0_10px_rgba(15,227,179,0.7)]"
                    : "w-2.5 bg-white/20 hover:bg-white/40"
                }`}
                aria-label={`Go to case ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
