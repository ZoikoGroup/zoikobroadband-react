import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import {
  HomeBundlesHero,
  HomeBundlesSubNav,
  WhatYouCanAddSection,
  HomeExploreBundlesSection,
  HomeConnectivityBaseSection,
  HomeWhyZoikoSection,
  HomeBundlesFaqSection,
  HomeBundlesRelatedPages,
  HomeBundlesCtaSection,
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
  title: "Home Bundles | Zoiko Broadband",
  description:
    "Broadband brought together with a digital phone, mobile, TV or a connected-home setup. Each service is checked on its own at your address, and prices include VAT.",
};

export default function HomeBundlesPage() {
  return (
    <div
      className={`${jakarta.variable} ${inter.variable} [font-family:var(--font-inter),sans-serif] antialiased`}
    >
      <HomeBundlesHero />
      <HomeBundlesSubNav />
      <WhatYouCanAddSection />
      <HomeExploreBundlesSection />
      <HomeConnectivityBaseSection />
      <HomeWhyZoikoSection />
      <HomeBundlesFaqSection />
      <HomeBundlesRelatedPages />
      <HomeBundlesCtaSection />
    </div>
  );
}
