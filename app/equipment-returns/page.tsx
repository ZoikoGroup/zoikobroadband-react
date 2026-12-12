import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import {
  EquipmentReturnsHero,
  EquipmentReturnsSubNav,
  EquipmentNoticeSection,
  YourEquipmentSection,
  WhatToDoSection,
  HowReturnsWorkSection,
  EssentialKitWarningSection,
  RecyclingSection,
  AskAboutReturnFormSection,
  EquipmentReturnsFaqSection,
  EquipmentReturnsRelatedPages,
  EquipmentReturnsCtaSection,
} from "./components";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Equipment & Returns | Zoiko Broadband",
  description:
    "Understand your Zoiko equipment and what to do with it — keep it, troubleshoot it, replace it, return it, or recycle it safely.",
};

export default function EquipmentReturnsPage() {
  return (
    <div
      className={`${jakarta.variable} ${inter.variable} [font-family:var(--font-inter),sans-serif] antialiased`}
    >
      <EquipmentReturnsHero />
      <EquipmentReturnsSubNav />
      <EquipmentNoticeSection />
      <YourEquipmentSection />
      <WhatToDoSection />
      <HowReturnsWorkSection />
      <EssentialKitWarningSection />
      <RecyclingSection />
      <AskAboutReturnFormSection />
      <EquipmentReturnsFaqSection />
      <EquipmentReturnsRelatedPages />
      <EquipmentReturnsCtaSection />
    </div>
  );
}
