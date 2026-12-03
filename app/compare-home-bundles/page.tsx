import {
  CompareHomeBundlesHero,
  CompareBundlesSubNavAndNoticeSection,
  WhatWouldYouLikeToCompareSection,
  WhichServicesDoYouWantSection,
  BundlesCheckAvailabilitySection,
  PickBundlesToCompareSection,
  YourBundlesSideBySideSection,
  HowWeTreatSavingsSection,
  ComparingBundlesAnsweredSection,
  CompareBundlesRelatedPagesSection,
  CompareHomeBundlesAtAddressCtaSection,
} from "./components";

export default function CompareHomeBundlesPage() {
  return (
    <main>
      <CompareHomeBundlesHero />
      <CompareBundlesSubNavAndNoticeSection />
      <WhatWouldYouLikeToCompareSection />
      <WhichServicesDoYouWantSection />
      <BundlesCheckAvailabilitySection />
      <PickBundlesToCompareSection />
      <YourBundlesSideBySideSection />
      <HowWeTreatSavingsSection />
      <ComparingBundlesAnsweredSection />
      <CompareBundlesRelatedPagesSection />
      <CompareHomeBundlesAtAddressCtaSection />
    </main>
  );
}
