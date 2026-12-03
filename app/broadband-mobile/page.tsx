import {
  BroadbandMobileAndTvHero,
  BroadbandBundleSubNavAndNoticeSection,
  WhatsInAHomeBundleSection,
  YourSituationSection,
  CheckAvailabilitySection,
  BroadbandMobileAndTvOptionsSection,
  HowPricingWorksSection,
  FromCheckToConnectedSection,
  BroadbandMobileAndTvFaqSection,
  BroadbandBundleRelatedPagesSection,
  CheckBroadbandMobileTvCtaSection
} from "./components";

export default function BroadbandMobilePage() {
  return (
    <main>
      <BroadbandMobileAndTvHero />
      <BroadbandBundleSubNavAndNoticeSection />
      <WhatsInAHomeBundleSection />
      <YourSituationSection />
      <CheckAvailabilitySection />
      <BroadbandMobileAndTvOptionsSection />
      <HowPricingWorksSection />
      <FromCheckToConnectedSection />
      <BroadbandMobileAndTvFaqSection />
      <BroadbandBundleRelatedPagesSection />
      <CheckBroadbandMobileTvCtaSection/>
    </main>
  );
}
