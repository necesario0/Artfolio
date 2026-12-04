import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import NavbarWrapper from "@/components/NavbarWrapper";
import Navbar from "@/components/Navbar";
import { adleryPro, adlerySwash, inter, theSeasons } from "./fonts";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const metadata: Metadata = {
  title: {
    default: "chilovesyuu",
    template: "%s - chilovesyuu",
  },
  description:
    "chilovesyuu is the portfolio of Jillianne Sibal, an illustrator and animator from NCR, Philippines: illustration, animation, and character art commissions.",
  openGraph: {
    siteName: "chilovesyuu",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className={`${adleryPro.variable} ${adlerySwash.variable} ${theSeasons.variable}`}>
        <Suspense fallback={<Navbar />}>
          <NavbarWrapper />
        </Suspense>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
