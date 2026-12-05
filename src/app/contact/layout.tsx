import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Jillianne Sibal (chilovesyuu) on Discord or X for commissions and collaborations.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
