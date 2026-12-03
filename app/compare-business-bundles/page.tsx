import {
  CompareBusinessBundlesHero,
  CompareBusinessBundlesSubNavAndNoticeSection,
  WhatWouldYouLikeToCompareSection,
  WhichServicesDoYouWantSection,
  BundlesExVatCheckAvailabilitySection,
  PickBundlesToCompareSection,
  YourBundlesSideBySideSection,
  HowWeTreatSavingsSection,
  ComparingBusinessBundlesAnsweredSection,
  BusinessBundlesRelatedPagesSection,
  CompareBusinessBundlesCtaSection,
} from "./components";

export default function CompareBusinessBundlesPage() {
  return (
    <main>
      <CompareBusinessBundlesHero />
      <CompareBusinessBundlesSubNavAndNoticeSection />
      <WhatWouldYouLikeToCompareSection />
      <WhichServicesDoYouWantSection />
      <BundlesExVatCheckAvailabilitySection />
      <PickBundlesToCompareSection />
      <YourBundlesSideBySideSection />
      <HowWeTreatSavingsSection />
      <ComparingBusinessBundlesAnsweredSection />
      <BusinessBundlesRelatedPagesSection />
      <CompareBusinessBundlesCtaSection />
    </main>
  );
}
