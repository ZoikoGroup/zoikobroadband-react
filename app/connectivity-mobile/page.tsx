import {
  ConnectivityAndMobileHero,
  ConnectivityAndMobileSubNavAndNoticeSection,
  WhatsInTheBundleSection,
  NewExistingOrJustLookingSection,
  PremisesCheckAvailabilitySection,
  ConnectivityAndMobileIllustrativeOptionsSection,
  HowPricingWorksSection,
  FromCheckToConnectedSection,
  ConnectivityAndMobileAnsweredSection,
  ConnectivityAndMobileRelatedPagesSection,
  BusinessConnectivityMobileCtaSection,
} from "./components";

export default function ConnectivityMobilePage() {
  return (
    <main>
      <ConnectivityAndMobileHero />
      <ConnectivityAndMobileSubNavAndNoticeSection />
      <WhatsInTheBundleSection />
      <NewExistingOrJustLookingSection />
      <PremisesCheckAvailabilitySection />
      <ConnectivityAndMobileIllustrativeOptionsSection />
      <HowPricingWorksSection />
      <FromCheckToConnectedSection />
      <ConnectivityAndMobileAnsweredSection />
      <ConnectivityAndMobileRelatedPagesSection />
      <BusinessConnectivityMobileCtaSection />
    </main>
  );
}
