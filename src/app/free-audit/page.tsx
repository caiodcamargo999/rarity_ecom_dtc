import type { Metadata } from "next";
import TslPage from "@/components/TslPage";

export const metadata: Metadata = {
  title: "From $100K to $250K a Month. One Growth Team. Real Profit. | Rarity Agency",
  description:
    "Meta ads, creative and tracking run as one system, measured against MER and real profit, not platform ROAS. For ecommerce brands doing $100K-$200K a month. Flat fee, free growth audit.",
  openGraph: {
    title: "From $100K to $250K a Month. One Growth Team. Real Profit. | Rarity Agency",
    description:
      "Meta ads, creative and tracking run as one system, measured against MER and real profit, not platform ROAS. For ecommerce brands doing $100K-$200K a month. Flat fee, free growth audit.",
    url: "https://ecom.rarityagency.io/free-audit",
    siteName: "Rarity Agency",
  },
};

export default function FreeAuditPage() {
  return <TslPage headlineVariant="default" lang="en" />;
}
