import type { Metadata } from "next";
import {
  AvailabilityHero,
  AvailabilitySubNavAndNotice,
  AddressCheckerSection,
  ResultMeaningSection,
  PrivacySection,
  AddressHelpSection,
  AvailabilityFaqSection,
  AvailabilityRelatedPages,
  AvailabilityCtaSection,
} from "./components";

export const metadata: Metadata = {
  title: "Check Broadband Availability | Zoiko Broadband",
  description:
    "Enter your postcode and choose your exact premises to see what broadband can be offered at your address. A property-level service check — not an order, and no account is looked up.",
};

export default function CheckBroadbandAvailabilityPage() {
  return (
    <div className="font-sans antialiased">
      <AvailabilityHero />
      <AvailabilitySubNavAndNotice />
      <AddressCheckerSection />
      <ResultMeaningSection />
      <PrivacySection />
      <AddressHelpSection />
      <AvailabilityFaqSection />
      <AvailabilityRelatedPages />
      <AvailabilityCtaSection />
    </div>
  );
}
