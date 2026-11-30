import {
  CheckServiceAvailabilityHero,
  AvailabilityAnchorBarAndSafetyBanner,
  PostcodeAddressCheckerSection,
  ReadingYourResultHonestlySection,
  AssistedAndAccessibleSupportSection,
  CheckingAvailabilityAnsweredFaqSection,
  AvailabilityRelatedGuidesAndCta,
} from "./components";

export default function CheckServiceAvailabilityPage() {
  return (
    <main>
      <CheckServiceAvailabilityHero />
      <AvailabilityAnchorBarAndSafetyBanner />
      <PostcodeAddressCheckerSection />
      <ReadingYourResultHonestlySection />
      <AssistedAndAccessibleSupportSection />
      <CheckingAvailabilityAnsweredFaqSection />
      <AvailabilityRelatedGuidesAndCta />
    </main>
  );
}
