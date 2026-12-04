import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Commissions",
  description:
    "Commission tiers, prices, and terms for character art by Jillianne Sibal (chilovesyuu).",
};

export default function CommissionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
