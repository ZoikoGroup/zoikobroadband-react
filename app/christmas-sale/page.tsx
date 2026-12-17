import type { Metadata } from "next";
import {
  ChristmasOfferHero,
  BroadbandPlansSection,
  BroadbandHomeLifeSection,
  BroadbandPricingSection,
  HowChristmasOfferWorksSection,
  ChristmasOfferSections,
  AvailabilityCtaBanner,
} from "./components";

export const metadata: Metadata = {
  title: "Broadband Offer: Save 25% for 6 Months | Zoiko Broadband",
  description:
    "Save 25% on your first 6 months with Zoiko Broadband UK. Explore broadband plans and discover an introductory offer for your connectivity needs.",
};

export default function ChristmasSalePage() {
  return (
    <main>
      <ChristmasOfferHero />
      <BroadbandPlansSection />
      <BroadbandHomeLifeSection />
      <BroadbandPricingSection />
      <HowChristmasOfferWorksSection />
      <ChristmasOfferSections />
      <AvailabilityCtaBanner />
    </main>
  );
}