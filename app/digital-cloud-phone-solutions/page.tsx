import {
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
  CloudPhoneRelatedPages,
  CloudPhoneSetupCtaBanner,
} from "../business-cloud-phone-solutions/components";
import {
  DigitalLinesBusinessVoiceHero,
  DigitalLinesFaqSection,
} from "./components";

export default function DigitalCloudPhoneSolutionsPage() {
  return (
    <main>
      <DigitalLinesBusinessVoiceHero />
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
      <DigitalLinesFaqSection />
      <CloudPhoneRelatedPages />
      <CloudPhoneSetupCtaBanner />
    </main>
  );
}
