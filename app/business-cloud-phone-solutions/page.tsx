import {
  CloudPhoneSolutionsHero,
  CloudPhoneSubNavAndNotice,
  WhatIsCloudPhoneSolutionSection,
  CloudPhoneCapabilitiesSection,
  DevicesNumbersAndAdminSection,
  ConnectivityAndReliabilitySection,
  EmergencyAndCriticalDevicesSection,
  RecordingPrivacyAndAdminSection,
  WhatMakesUpTheCostSection,
  CloudPhoneNeedsFinderWizard,
  HowAMoveToCloudPhonesRunsSection,
  CloudPhoneSolutionsFaqSection,
  CloudPhoneRelatedPages,
  CloudPhoneSetupCtaBanner,
} from "../business-cloud-phone-solutions/components";

export default function DigitalCloudPhoneSolutionsPage() {
  return (
    <main>
      <CloudPhoneSolutionsHero />
      <CloudPhoneSubNavAndNotice />
      <WhatIsCloudPhoneSolutionSection />
      <CloudPhoneCapabilitiesSection />
      <DevicesNumbersAndAdminSection />
      <ConnectivityAndReliabilitySection />
      <EmergencyAndCriticalDevicesSection />
      <RecordingPrivacyAndAdminSection />
      <WhatMakesUpTheCostSection />
      <CloudPhoneNeedsFinderWizard />
      <HowAMoveToCloudPhonesRunsSection />
      <CloudPhoneSolutionsFaqSection />
      <CloudPhoneRelatedPages />
      <CloudPhoneSetupCtaBanner />
    </main>
  );
}
