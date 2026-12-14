import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import {
  HowSwitchingWorksHero,
  HowSwitchingWorksSubNav,
  SwitchingNoticeSection,
  WhichOneSection,
  StepByStepSection,
  NumbersServicesSection,
  DatesChargesSection,
  SwitchingSafetySection,
  ReadyToSwitchSection,
  HowSwitchingWorksFaqSection,
  HowSwitchingWorksRelatedPages,
  HowSwitchingWorksCtaSection,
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
  title: "How Switching Works | Zoiko Broadband",
  description:
    "Understand how broadband switching works in the UK with One Touch Switch — the steps, information and consent, what happens to your number, and how activation is confirmed.",
};

export default function HowSwitchingWorksPage() {
  return (
    <div
      className={`${jakarta.variable} ${inter.variable} [font-family:var(--font-inter),sans-serif] antialiased`}
    >
      <HowSwitchingWorksHero />
      <HowSwitchingWorksSubNav />
      <SwitchingNoticeSection />
      <WhichOneSection />
      <StepByStepSection />
      <NumbersServicesSection />
      <DatesChargesSection />
      <SwitchingSafetySection />
      <ReadyToSwitchSection />
      <HowSwitchingWorksFaqSection />
      <HowSwitchingWorksRelatedPages />
      <HowSwitchingWorksCtaSection />
    </div>
  );
}
