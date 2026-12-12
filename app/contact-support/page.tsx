import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import {
  CheckAvailabilityHero,
  CheckAvailabilitySubNav,
  PropertyCheckNoticeSection,
  PostcodeAddressCheckerSection,
  WhatResultsMeanSection,
  YourPrivacySection,
  AvailabilityHelpSection,
  CheckAvailabilityFaqSection,
  CheckAvailabilityRelatedPages,
  CheckAvailabilityCtaSection,
} from "./components";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Check Broadband Availability | Zoiko Broadband",
  description:
    "Check broadband serviceability at your exact UK address without looking up account details or placing an order.",
};

export default function CheckBroadbandAvailabilityPage() {
  return (
    <div
      className={`${jakarta.variable} ${inter.variable} [font-family:var(--font-inter),sans-serif] antialiased`}
    >
      <CheckAvailabilityHero />
      <CheckAvailabilitySubNav />
      <PropertyCheckNoticeSection />
      <PostcodeAddressCheckerSection />
      <WhatResultsMeanSection />
      <YourPrivacySection />
      <AvailabilityHelpSection />
      <CheckAvailabilityFaqSection />
      <CheckAvailabilityRelatedPages />
      <CheckAvailabilityCtaSection />
    </div>
  );
}
