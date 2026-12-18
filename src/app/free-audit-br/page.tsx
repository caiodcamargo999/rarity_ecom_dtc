import type { Metadata } from "next";
import TslPage from "@/components/TslPage";

export const metadata: Metadata = {
  title: "De R$100 mil a R$250 mil por mês. Um time de growth, lucro real. | Rarity Agency",
  description:
    "Meta Ads, criativo e rastreamento como um único sistema, medidos por MER e lucro real, não pelo ROAS da plataforma. Para e-commerces faturando R$100 mil a R$200 mil por mês. Valor fixo, auditoria gratuita.",
  openGraph: {
    title: "De R$100 mil a R$250 mil por mês. Um time de growth, lucro real. | Rarity Agency",
    description:
      "Meta Ads, criativo e rastreamento como um único sistema, medidos por MER e lucro real, não pelo ROAS da plataforma. Para e-commerces faturando R$100 mil a R$200 mil por mês. Valor fixo, auditoria gratuita.",
    url: "https://ecom.rarityagency.io/free-audit-br",
    siteName: "Rarity Agency",
    locale: "pt_BR",
  },
};

export default function FreeAuditBrPage() {
  return <TslPage headlineVariant="default" lang="pt" />;
}
