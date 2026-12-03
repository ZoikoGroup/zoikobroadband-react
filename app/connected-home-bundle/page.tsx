import {
  ConnectedHomeBundleHero,
  ConnectedHomeBundleSubNavAndNoticeSection,
  ThreePartsToAConnectedHomeSection,
  OptionsCheckAvailabilitySection,
  HelpUsSizeYourCoverageSection,
  WiFiCoverageOptionsSection,
  OptionalConnectedDevicesSection,
  HowPricingWorksSection,
  FromCheckToConnectedHomeSection,
  ConnectedHomeBundleAnsweredSection,
  ConnectedHomeRelatedPagesSection,
  ConnectedHomeBundleCtaSection,
} from "./components";

export default function ConnectedHomeBundlePage() {
  return (
    <main>
      <ConnectedHomeBundleHero />
      <ConnectedHomeBundleSubNavAndNoticeSection />
      <ThreePartsToAConnectedHomeSection />
      <OptionsCheckAvailabilitySection />
      <HelpUsSizeYourCoverageSection />
      <WiFiCoverageOptionsSection />
      <OptionalConnectedDevicesSection />
      <HowPricingWorksSection />
      <FromCheckToConnectedHomeSection />
      <ConnectedHomeBundleAnsweredSection />
      <ConnectedHomeRelatedPagesSection />
      <ConnectedHomeBundleCtaSection />
    </main>
  );
}
