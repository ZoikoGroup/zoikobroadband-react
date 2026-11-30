import {
  BusinessVoipAndDigitalLinesHero,
  VoipAnchorBarAndSafetyNotice,
  DigitalCallingInPlainEnglishSection,
  DifferentRoutesToDigitalVoiceSection,
  UsersNumbersAndLinesSection,
  ConnectivityQualityAndContinuitySection,
  EmergencyAndEssentialDevicesSection,
  GuidedCallingInquirySection,
  BusinessVoipAnsweredFaqSection,
  BusinessVoipRelatedPages,
  BusinessVoipFinalCtaBanner,
} from "./components";

export default function BusinessVoipPage() {
  return (
    <main>
      <BusinessVoipAndDigitalLinesHero />
      <VoipAnchorBarAndSafetyNotice />
      <DigitalCallingInPlainEnglishSection />
      <DifferentRoutesToDigitalVoiceSection />
      <UsersNumbersAndLinesSection />
      <ConnectivityQualityAndContinuitySection />
      <EmergencyAndEssentialDevicesSection />
      <GuidedCallingInquirySection />
      <BusinessVoipAnsweredFaqSection />
      <BusinessVoipRelatedPages />
      <BusinessVoipFinalCtaBanner />
    </main>
  );
}
