import {
  MultiSiteBundleHero,
  MultiSiteBundleSubNavAndNoticeSection,
  HowManyLocationsSection,
  FromAListOfSitesToABundleSection,
  WhatMustKeepWorkingPerSiteSection,
  WhatGoesInAMultiSiteBundleSection,
  BuildYourSitePortfolioSection,
  HowAMultiSiteBundleIsPricedSection,
  MultiSiteBundleAnsweredSection,
  MultiSiteRelatedPagesSection,
  PlanABundleAcrossAllYourSitesCtaSection,
} from "./components";

export default function MultiSiteBundlePage() {
  return (
    <main>
      <MultiSiteBundleHero />
      <MultiSiteBundleSubNavAndNoticeSection />
      <HowManyLocationsSection />
      <FromAListOfSitesToABundleSection />
      <WhatMustKeepWorkingPerSiteSection />
      <WhatGoesInAMultiSiteBundleSection />
      <BuildYourSitePortfolioSection />
      <HowAMultiSiteBundleIsPricedSection />
      <MultiSiteBundleAnsweredSection />
      <MultiSiteRelatedPagesSection />
      <PlanABundleAcrossAllYourSitesCtaSection />
    </main>
  );
}
