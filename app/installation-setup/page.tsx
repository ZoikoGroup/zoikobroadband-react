import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import {
  InstallationSetupHero,
  InstallationSetupSubNav,
  SafetyFirstBannerSection,
  YourSetupSection,
  PrepareSafelySection,
  SetupPathsSection,
  TroubleshootingRecoverySection,
  AssistedAccessibleSupportSection,
  InstallationSetupFaqSection,
  InstallationSetupRelatedGuides,
  InstallationSetupCtaSection,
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
  title: "Installation & Set-up | Zoiko Broadband",
  description:
    "Set up your broadband and digital voice safely. Check care-alarm safety first, identify your setup path, and verify with an ordinary call.",
};

export default function InstallationSetupPage() {
  return (
    <div
      className={`${jakarta.variable} ${inter.variable} [font-family:var(--font-inter),sans-serif] antialiased`}
    >
      <InstallationSetupHero />
      <InstallationSetupSubNav />
      <SafetyFirstBannerSection />
      <YourSetupSection />
      <PrepareSafelySection />
      <SetupPathsSection />
      <TroubleshootingRecoverySection />
      <AssistedAccessibleSupportSection />
      <InstallationSetupFaqSection />
      <InstallationSetupRelatedGuides />
      <InstallationSetupCtaSection />
    </div>
  );
}
