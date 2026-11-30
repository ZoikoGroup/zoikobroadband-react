import {
  PhoneAndRouterSetupHero,
  PhoneSetupAnchorBarAndSafetyNotice,
  WhatKindOfSetupSection,
  GetReadySafelySection,
  WhatEquipmentDoYouHaveSection,
  ConnectingYourPhoneAndRouterSection,
  TestYourPhoneTheRightWaySection,
  TroubleshootingAndRecoverySection,
  AssistedAndAccessibleSupportSection,
  PhoneAndRouterSetupFaqSection,
  PhoneSetupRelatedGuides,
  PhoneSetupFinalCtaBanner,
} from "./components";

export default function PhoneRouterSetupPage() {
  return (
    <main>
      <PhoneAndRouterSetupHero />
      <PhoneSetupAnchorBarAndSafetyNotice />
      <WhatKindOfSetupSection />
      <GetReadySafelySection />
      <WhatEquipmentDoYouHaveSection />
      <ConnectingYourPhoneAndRouterSection />
      <TestYourPhoneTheRightWaySection />
      <TroubleshootingAndRecoverySection />
      <AssistedAndAccessibleSupportSection />
      <PhoneAndRouterSetupFaqSection />
      <PhoneSetupRelatedGuides />
      <PhoneSetupFinalCtaBanner />
    </main>
  );
}
