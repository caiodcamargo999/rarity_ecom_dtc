"use client";

/**
 * "Scale" narrative shared by every TSL and VSL page (EN + PT).
 * ICP: ecommerce brands doing $100K-$200K a month, goal $250K a month.
 * Narrative adapted from the JML scale page; Rarity facts only. No guarantee,
 * no invented results (see 00_knowledge_base/os/08_standing_decisions.md).
 */

import { motion } from "framer-motion";
import {
  ArrowRight,
  PackageX,
  DatabaseZap,
  Flame,
  FileWarning,
  SearchCheck,
  Radar,
  Target,
  Clapperboard,
  LayoutTemplate,
  LineChart,
  Check,
  Plus,
  Play,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";

type Lang = "en" | "pt";

const t = <T,>(lang: Lang, en: T, pt: T): T => (lang === "pt" ? pt : en);

const accent =
  "font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-brand-tealLight via-white to-brand-teal drop-shadow-[0_0_25px_rgba(15,227,179,0.35)]";

function SectionHead({ chip, children }: { chip: string; children: React.ReactNode }) {
  return (
    <div className="text-center mb-12 sm:mb-16">
      <span className="inline-block px-4 py-1.5 rounded-full bg-white/[0.07] border border-white/15 text-brand-teal text-xs font-semibold tracking-wider uppercase">
        {chip}
      </span>
      <h2 className="mt-5 text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
        {children}
      </h2>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* HERO (video placeholder on VSL pages, none on TSL pages)            */
/* ------------------------------------------------------------------ */

interface ScaleHeroProps {
  onOpenAudit: () => void;
  lang?: Lang;
  /** VSL pages: show the video placeholder poster (the player was removed for now). */
  videoPlaceholder?: boolean;
  /** Headline angle: bank = "Meta says it's working" (VSL /), rollercoaster (TSL /free-audit), team = Growth Team angle. */
  angle?: "bank" | "rollercoaster" | "team";
}

export function ScaleHero({ onOpenAudit, lang = "en", videoPlaceholder = false, angle = "bank" }: ScaleHeroProps) {
  const stats = t(
    lang,
    [
      { b: "Flat fee", s: "Never a percentage of your ad spend" },
      { b: "100% yours", s: "Ad account, pixel, creatives and customer lists" },
      { b: "2-4 days", s: "To your free growth audit, in writing" },
      { b: "US hours", s: "Direct line to the person running your account" },
    ],
    [
      { b: "Valor fixo", s: "Nunca uma porcentagem do seu investimento em anúncios" },
      { b: "100% seu", s: "Conta de anúncios, pixel, criativos e base de clientes" },
      { b: "2-4 dias", s: "Para receber sua auditoria gratuita por escrito" },
      { b: "Horário dos EUA", s: "Linha direta com quem opera a sua conta" },
    ]
  );

  return (
    <section className="relative pt-16 pb-20 sm:pt-24 sm:pb-28 px-4 sm:px-6 lg:px-8 bg-[#00103A] overflow-hidden text-center">
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff18_1px,transparent_1px)] [background-size:24px_24px] sm:[background-size:32px_32px] pointer-events-none opacity-65 z-0" />
      <div className="absolute inset-y-0 left-0 w-1/4 sm:w-1/3 bg-gradient-to-r from-[#000820] via-[#000820]/75 to-transparent pointer-events-none z-0" />
      <div className="absolute inset-y-0 right-0 w-1/4 sm:w-1/3 bg-gradient-to-l from-[#000820] via-[#000820]/75 to-transparent pointer-events-none z-0" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[280px] sm:w-[500px] h-[280px] sm:h-[400px] bg-[#D80064]/15 blur-[80px] sm:blur-[130px] rounded-full pointer-events-none z-0" />
      <div className="absolute top-6 left-1/2 -translate-x-1/2 w-[380px] sm:w-[600px] h-[380px] sm:h-[600px] pointer-events-none opacity-15 sm:opacity-10 select-none z-0">
        <Image src="/images/symbol-logo.png" alt="" width={600} height={600} className="object-contain" priority />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-block px-4 py-1.5 rounded-full bg-white/[0.07] border border-white/15 text-brand-teal text-xs sm:text-sm font-semibold tracking-wider uppercase mb-6"
        >
          {t(lang, "Ecommerce brands doing $100K-$200K a month", "Marcas de e-commerce faturando R$100 mil a R$200 mil por mês")}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.15]"
        >
          {angle === "team" ? (
            lang === "pt" ? (
              <>
                <span className="block">Um Gestor de Mídia, Um Designer de Conversão</span>
                <span className="block">E Um Estrategista de Growth.</span>
                <span className="block mt-2 sm:mt-3">
                  Um Valor Fixo. Menos Que{" "}
                  <span className={accent}>Uma Contratação</span>.
                </span>
              </>
            ) : (
              <>
                <span className="block">A Media Buyer, A Conversion Designer</span>
                <span className="block">And A Growth Strategist.</span>
                <span className="block mt-2 sm:mt-3">
                  One Flat Fee. Less Than <span className={accent}>One Hire</span>.
                </span>
              </>
            )
          ) : angle === "rollercoaster" ? (
            lang === "pt" ? (
              <>
                <span className="block">
                  Saia da <span className={accent}>Montanha-Russa</span> de Performance.
                </span>
                <span className="block mt-2 sm:mt-3">
                  Escale o Que Gera <span className={accent}>Lucro Real</span>.
                </span>
              </>
            ) : (
              <>
                <span className="block">
                  Get Off The Ad Performance <span className={accent}>Rollercoaster</span>.
                </span>
                <span className="block mt-2 sm:mt-3">
                  Scale What Actually Drives <span className={accent}>Real Profit</span>.
                </span>
              </>
            )
          ) : lang === "pt" ? (
            <>
              <span className="block">O Meta Diz Que Está Funcionando.</span>
              <span className="block mt-2 sm:mt-3">
                Sua <span className={accent}>Conta Bancária</span> Discorda.
              </span>
            </>
          ) : (
            <>
              <span className="block">Meta Says It&apos;s Working.</span>
              <span className="block mt-2 sm:mt-3">
                Your <span className={accent}>Bank Account</span> Disagrees.
              </span>
            </>
          )}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-8 text-sm sm:text-base md:text-lg text-white/85 max-w-2xl leading-relaxed"
        >
          {lang === "pt" ? (
            <>
              <strong className="text-white font-bold">O caminho de R$100 mil a R$250 mil por mês:</strong> Meta Ads, criativo e rastreamento rodando como <strong className="text-white font-bold">um único sistema</strong>, medido por{" "}
              <strong className="text-brand-teal font-bold">MER e lucro real</strong>, não pelo ROAS da plataforma. Valor fixo, nunca uma porcentagem do seu investimento.
            </>
          ) : (
            <>
              <strong className="text-white font-bold">The path from $100K to $250K a month:</strong> Meta ads, creative and tracking run as <strong className="text-white font-bold">one system</strong>, measured against{" "}
              <strong className="text-brand-teal font-bold">MER and real profit</strong>, not platform ROAS. A flat fee, never a percentage of your spend.
            </>
          )}
        </motion.p>

        {videoPlaceholder && (
          /* VIDEO PLACEHOLDER: the VTurb player was taken off for now.
             Drop the new VSL player here when the video is ready (see public/rarity-ecom-dtc-vsl/). */
          <motion.button
            type="button"
            onClick={onOpenAudit}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            aria-label={t(lang, "See if you qualify", "Veja se você se qualifica")}
            className="group mt-10 w-full max-w-3xl aspect-video rounded-3xl border border-white/15 bg-gradient-to-br from-[#001754] via-[#00103A] to-[#000820] shadow-[0_0_60px_rgba(216,0,100,0.18)] flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-brand-teal/50 transition-all"
          >
            <span className="w-14 h-14 rounded-full bg-[#D80064] shadow-[0_0_30px_rgba(216,0,100,0.6)] flex items-center justify-center group-hover:scale-110 transition-transform">
              <Play className="w-6 h-6 text-white fill-white ml-0.5" />
            </span>
            <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-brand-teal">
              {t(lang, "The Rarity growth system", "O sistema de growth da Rarity")}
            </span>
            <span className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
              $100K <span className="text-white/50">→</span> <span className={accent}>$250K</span>
            </span>
            <span className="text-xs sm:text-sm text-white/70">
              {t(lang, "a month, run against real profit", "por mês, rodando pelo lucro real")}
            </span>
          </motion.button>
        )}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-col items-center"
        >
          <button
            onClick={onOpenAudit}
            className="px-8 py-4 rounded-full text-xs sm:text-sm font-extrabold uppercase tracking-wider bg-[#D80064] hover:bg-[#BF0058] text-white shadow-[0_0_25px_rgba(216,0,100,0.5)] border-2 border-[#D80064] hover:border-brand-teal/60 transition-all flex items-center justify-center gap-2 cursor-pointer group"
          >
            <span>{t(lang, "See If You Qualify", "Veja Se Você Se Qualifica")}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <p className="mt-3 text-xs text-white/60">
            {t(lang, "Free growth audit · No obligation · Takes 2 minutes", "Auditoria gratuita · Sem compromisso · Leva 2 minutos")}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-14 pt-8 w-full border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {stats.map((s) => (
            <div key={s.b} className="p-4 rounded-2xl bg-white/[0.04] border border-white/10">
              <div className="text-xl sm:text-2xl font-extrabold text-white">{s.b}</div>
              <div className="mt-1 text-xs text-white/70 leading-snug">{s.s}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* PROBLEM                                                             */
/* ------------------------------------------------------------------ */

export function ScaleProblem({ lang = "en" }: { lang?: Lang }) {
  const cards = t(
    lang,
    [
      { icon: PackageX, h: "Stock runs out", p: "Scaling spend without a stock plan means the best-performing ad sells out the product it was driving." },
      { icon: DatabaseZap, h: "Nobody trusts the data", p: "Meta says one number, Shopify says another. Nobody trusts the data enough to push the budget." },
      { icon: Flame, h: "Ads burn out", p: "The same handful of ads carry the whole account until they fatigue, with nothing ready to replace them." },
      { icon: FileWarning, h: "Pages go stale", p: "Traffic lands on a page nobody has touched since launch, and every fix waits weeks on a developer." },
    ],
    [
      { icon: PackageX, h: "O estoque acaba", p: "Escalar investimento sem plano de estoque faz o melhor anúncio esgotar o produto que ele estava vendendo." },
      { icon: DatabaseZap, h: "Ninguém confia nos dados", p: "O Meta mostra um número, a Shopify mostra outro. Ninguém confia o bastante para aumentar o orçamento." },
      { icon: Flame, h: "Os anúncios se desgastam", p: "Meia dúzia de anúncios sustentam a conta inteira até saturar, sem nada pronto para substituí-los." },
      { icon: FileWarning, h: "As páginas envelhecem", p: "O tráfego cai numa página que ninguém toca desde o lançamento, e cada ajuste espera semanas por um desenvolvedor." },
    ]
  );

  return (
    <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/10">
      <div className="max-w-5xl mx-auto">
        <SectionHead chip={t(lang, "The problem", "O problema")}>
          {lang === "pt" ? (
            <>
              Por que a maioria das marcas trava <span className={accent}>antes dos R$250 mil por mês</span>
            </>
          ) : (
            <>
              Why most brands stall <span className={accent}>before $250K a month</span>
            </>
          )}
        </SectionHead>
        <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
          {cards.map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.h} className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-brand-teal/40 transition-colors flex gap-4">
                <div className="w-11 h-11 shrink-0 rounded-xl bg-brand-teal/15 text-brand-teal flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <h3 className="text-lg font-bold text-white">{c.h}</h3>
                  <p className="mt-1.5 text-sm text-white/75 leading-relaxed">{c.p}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* ENGINE (solution)                                                   */
/* ------------------------------------------------------------------ */

export function ScaleEngine({ lang = "en" }: { lang?: Lang }) {
  const steps = t(
    lang,
    [
      { icon: SearchCheck, h: "Account audit", p: "A senior strategist goes through your account, store and numbers. Not a junior, not a dashboard export." },
      { icon: Radar, h: "Tracking rebuilt", p: "Pixel, CAPI and server-side, reconciled to Shopify, so the number you scale on is the number in your bank." },
      { icon: Target, h: "Restructure and daily buying", p: "Meta and Google run as one budget: structure, bidding, audiences and scaling, every day." },
      { icon: Clapperboard, h: "A steady flow of new creative", p: "AI-native production plus real UGC creators, concepted, written and edited by us." },
      { icon: LayoutTemplate, h: "Landing pages shipped", p: "Built and shipped by our team, not briefed to your developer and left in a queue." },
      { icon: LineChart, h: "Weekly blended reporting", p: "Total revenue over total spend (MER), every week, tied to contribution margin." },
    ],
    [
      { icon: SearchCheck, h: "Auditoria da conta", p: "Um estrategista sênior analisa sua conta, loja e números. Não é um júnior, nem uma exportação de dashboard." },
      { icon: Radar, h: "Rastreamento refeito", p: "Pixel, CAPI e server-side, conciliados com a Shopify, para que o número em que você escala seja o do seu caixa." },
      { icon: Target, h: "Reestruturação e compra diária", p: "Meta e Google rodando como um único orçamento: estrutura, lances, públicos e escala, todo dia." },
      { icon: Clapperboard, h: "Fluxo constante de criativos novos", p: "Produção nativa com IA e criadores UGC reais, concebidos, roteirizados e editados por nós." },
      { icon: LayoutTemplate, h: "Landing pages no ar", p: "Criadas e publicadas pelo nosso time, sem depender de um briefing parado na fila do seu desenvolvedor." },
      { icon: LineChart, h: "Relatório semanal consolidado", p: "Receita total sobre investimento total (MER), toda semana, ligada à margem de contribuição." },
    ]
  );
  const keep = t(
    lang,
    ["Ad account", "Pixel and tracking build", "Creative library", "Landing pages", "Customer lists"],
    ["Conta de anúncios", "Pixel e estrutura de rastreamento", "Biblioteca de criativos", "Landing pages", "Base de clientes"]
  );

  return (
    <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/10 bg-[#001244]/60">
      <div className="max-w-6xl mx-auto">
        <SectionHead chip={t(lang, "The solution", "A solução")}>
          {lang === "pt" ? (
            <>
              Nós rodamos todo o <span className={accent}>motor de crescimento</span>
            </>
          ) : (
            <>
              We run the whole <span className={accent}>growth engine</span>
            </>
          )}
        </SectionHead>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={s.h} className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-brand-teal/40 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-brand-teal/15 text-brand-teal flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs text-white/40">0{i + 1}</span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-white">{s.h}</h3>
                <p className="mt-1.5 text-sm text-white/75 leading-relaxed">{s.p}</p>
              </div>
            );
          })}
        </div>
        <div className="mt-10 p-6 rounded-2xl border border-[#D80064]/40 bg-[#D80064]/10 text-center">
          <p className="text-lg sm:text-xl font-extrabold text-white">
            {t(lang, "You keep everything. Whether you stay or go.", "Você fica com tudo. Seja qual for a sua decisão.")}
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/80">
            {keep.map((k) => (
              <span key={k} className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-brand-teal" /> {k}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* PROCESS                                                             */
/* ------------------------------------------------------------------ */

export function ScaleProcess({ lang = "en" }: { lang?: Lang }) {
  const steps = t(
    lang,
    [
      { h: "Apply.", p: "A few questions about your store. Takes about 2 minutes." },
      { h: "Intro call.", p: "Your numbers: monthly revenue, Meta spend, gross margin and the inventory you can fund. If $250K a month is not realistic for your store, we say so." },
      { h: "Free growth audit.", p: "Delivered in writing in 2-4 business days: tracking, account structure, creative and landing page, against your real margin." },
      { h: "Strategy call.", p: "We walk you through the audit and the plan. If we are not a fit, we say so and you keep the audit." },
      { h: "Kickoff.", p: "If it is a yes, tracking, new creative and page fixes ship in weekly sprints, reported against MER." },
    ],
    [
      { h: "Aplique.", p: "Algumas perguntas sobre a sua loja. Leva cerca de 2 minutos." },
      { h: "Conversa inicial.", p: "Seus números: faturamento mensal, investimento no Meta, margem bruta e o estoque que você consegue financiar. Se R$250 mil por mês não for realista para a sua loja, nós dizemos." },
      { h: "Auditoria de growth gratuita.", p: "Entregue por escrito em 2 a 4 dias úteis: rastreamento, estrutura da conta, criativos e landing page, sobre a sua margem real." },
      { h: "Call de estratégia.", p: "Apresentamos a auditoria e o plano. Se não houver fit, dizemos isso e a auditoria fica com você." },
      { h: "Kickoff.", p: "Se for sim, rastreamento, criativos novos e ajustes de página entram em sprints semanais, reportados por MER." },
    ]
  );

  return (
    <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/10">
      <div className="max-w-3xl mx-auto">
        <SectionHead chip={t(lang, "The process", "O processo")}>
          {lang === "pt" ? (
            <>
              Da aplicação aos <span className={accent}>R$250 mil por mês</span>
            </>
          ) : (
            <>
              From application to <span className={accent}>$250K a month</span>
            </>
          )}
        </SectionHead>
        <ol className="space-y-4">
          {steps.map((s, i) => (
            <li key={s.h} className="flex gap-4 p-5 rounded-2xl bg-white/[0.04] border border-white/10">
              <span className="w-9 h-9 shrink-0 rounded-full bg-[#D80064] text-white font-extrabold flex items-center justify-center">{i + 1}</span>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                <strong className="text-white">{s.h}</strong> {s.p}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export function ScaleFaq({ lang = "en" }: { lang?: Lang }) {
  const [open, setOpen] = useState<number | null>(0);
  const items = t(
    lang,
    [
      { q: "Who is this for?", a: "Ecommerce brands doing roughly $100K-$200K a month, running Meta ads, with the margin to put more into growth and the ability to fund the extra inventory scale requires." },
      { q: "What does $250K a month mean?", a: "It is the target we plan toward: $250,000 of store revenue in a single calendar month, across all channels, read from your own store reporting. It is a goal we build the plan around, not a promise." },
      { q: "Do you guarantee the result?", a: "No. Nobody can honestly guarantee revenue. What we commit to is the work: a clean tracking build, a steady flow of new creative, daily buying and a weekly report against MER and real profit, with a senior strategist on your account." },
      { q: "Do I keep my ad account and data?", a: "Yes. Your ad account, pixel, creatives, landing pages and customer lists stay yours, whether you stay or go." },
      { q: "How much does it cost?", a: "A flat fee, never a percentage of your ad spend. The number depends on your store, so we cover it on the call once we have seen your revenue, margin and Meta spend." },
      { q: "Is there a lock-in?", a: "No 12-month lock-in contracts." },
      { q: "What do you need from me?", a: "Access to your ad account and store, quick creative approvals, and one person on your side who can make decisions." },
    ],
    [
      { q: "Para quem é?", a: "Marcas de e-commerce faturando cerca de R$100 mil a R$200 mil por mês, anunciando no Meta, com margem para investir mais em crescimento e capacidade de financiar o estoque extra que a escala exige." },
      { q: "O que significa R$250 mil por mês?", a: "É a meta em torno da qual montamos o plano: R$250.000 de receita da loja em um único mês, somando todos os canais, lida nos seus próprios relatórios. É um objetivo, não uma promessa." },
      { q: "Vocês garantem o resultado?", a: "Não. Ninguém pode garantir faturamento com honestidade. O que assumimos é o trabalho: rastreamento limpo, fluxo constante de criativos, compra diária e relatório semanal por MER e lucro real, com um estrategista sênior na sua conta." },
      { q: "Eu fico com a minha conta de anúncios e os dados?", a: "Sim. Conta de anúncios, pixel, criativos, landing pages e base de clientes continuam sendo seus, seja qual for a sua decisão." },
      { q: "Quanto custa?", a: "Valor fixo, nunca uma porcentagem do investimento em anúncios. O número depende da sua loja, então tratamos disso na conversa, depois de ver faturamento, margem e investimento no Meta." },
      { q: "Existe fidelidade?", a: "Não há contratos de fidelidade de 12 meses." },
      { q: "O que vocês precisam de mim?", a: "Acesso à conta de anúncios e à loja, aprovação rápida de criativos e uma pessoa do seu lado com poder de decisão." },
    ]
  );

  return (
    <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/10 bg-[#001244]/60">
      <div className="max-w-3xl mx-auto">
        <SectionHead chip="FAQ">
          {lang === "pt" ? (
            <>
              Perguntas, <span className={accent}>respostas diretas</span>
            </>
          ) : (
            <>
              Questions, <span className={accent}>answered straight</span>
            </>
          )}
        </SectionHead>
        <div className="space-y-3">
          {items.map((it, i) => (
            <div key={it.q} className="rounded-2xl bg-white/[0.04] border border-white/10 overflow-hidden">
              <button
                type="button"
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 text-left px-5 py-4 cursor-pointer"
                aria-expanded={open === i}
              >
                <span className="font-bold text-white">{it.q}</span>
                <Plus className={`w-5 h-5 text-brand-teal shrink-0 transition-transform ${open === i ? "rotate-45" : ""}`} />
              </button>
              {open === i && <p className="px-5 pb-5 text-sm text-white/75 leading-relaxed">{it.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
