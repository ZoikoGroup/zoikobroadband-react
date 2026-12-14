import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import {
  KeepYourNumberHero,
  KeepYourNumberSubNav,
  DontCancelEarlySection,
  HowPortingWorksSection,
  EligibilitySection,
  EmergencyCallsSection,
  CheckTransferPathSection,
  TimingSection,
  CostsContinuitySection,
  KeepYourNumberFaqSection,
  KeepYourNumberRelatedPages,
  KeepYourNumberCtaSection,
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
  title: "Keep Your Number | Zoiko Broadband",
  description:
    "Switching or moving? Find out how keeping your phone number works — eligibility, timing, costs and how to plan a safe transfer without cancelling your old service early.",
};

export default function KeepYourNumberPage() {
  return (
    <div
      className={`${jakarta.variable} ${inter.variable} [font-family:var(--font-inter),sans-serif] antialiased`}
    >
      <KeepYourNumberHero />
      <KeepYourNumberSubNav />
      <DontCancelEarlySection />
      <HowPortingWorksSection />
      <EligibilitySection />
      <EmergencyCallsSection />
      <CheckTransferPathSection />
      <TimingSection />
      <CostsContinuitySection />
      <KeepYourNumberFaqSection />
      <KeepYourNumberRelatedPages />
      <KeepYourNumberCtaSection />
    </div>
  );
}
