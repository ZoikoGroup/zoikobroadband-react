import {
  CallingFeaturesHero,
  CallingFeaturesGoalSelectorSection,
  CallingFeaturesCatalogueSection,
  HowCallFeaturesAreChargedSection,
  DevicesAndServiceCompatibilitySection,
  VoiceAvailabilityAndEmergencyCallsBanner,
  CallerIdentityAndUnwantedCallsSection,
  AskUsAboutAFeatureSection,
  CallFeaturesAnsweredFaqSection,
  CallingFeaturesRelatedPagesAndCta,
} from "./components";

export default function CallFeaturesPage() {
  return (
    <main>
      <CallingFeaturesHero />
      <CallingFeaturesGoalSelectorSection />
      <CallingFeaturesCatalogueSection />
      <HowCallFeaturesAreChargedSection />
      <DevicesAndServiceCompatibilitySection />
      <VoiceAvailabilityAndEmergencyCallsBanner />
      <CallerIdentityAndUnwantedCallsSection />
      <AskUsAboutAFeatureSection />
      <CallFeaturesAnsweredFaqSection />
      <CallingFeaturesRelatedPagesAndCta />
    </main>
  );
}
