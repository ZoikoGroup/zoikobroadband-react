import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import {
  DigitalPhoneSetupHero,
  DigitalPhoneSetupSubNav,
  SafetyFirstBannerSection,
  YourSetupSection,
  PrepareSafelySection,
  IdentifyKitSection,
  ConnectingPhoneRouterSection,
  VerifyPhoneSection,
  TroubleshootingRecoverySection,
  AssistedAccessibleSupportSection,
  DigitalPhoneSetupFaqSection,
  DigitalPhoneSetupRelatedGuides,
  DigitalPhoneSetupCtaSection,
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
  title: "Digital Phone Set-up | Zoiko Broadband",
  description:
    "Connect your phone to a digital landline safely. Check safety requirements, identify your router/adapter or ONT, connect to the assigned voice port, and verify with an ordinary call.",
};

export default function DigitalPhoneSetupPage() {
  return (
    <div
      className={`${jakarta.variable} ${inter.variable} [font-family:var(--font-inter),sans-serif] antialiased`}
    >
      <DigitalPhoneSetupHero />
      <DigitalPhoneSetupSubNav />
      <SafetyFirstBannerSection />
      <YourSetupSection />
      <PrepareSafelySection />
      <IdentifyKitSection />
      <ConnectingPhoneRouterSection />
      <VerifyPhoneSection />
      <TroubleshootingRecoverySection />
      <AssistedAccessibleSupportSection />
      <DigitalPhoneSetupFaqSection />
      <DigitalPhoneSetupRelatedGuides />
      <DigitalPhoneSetupCtaSection />
    </div>
  );
}
