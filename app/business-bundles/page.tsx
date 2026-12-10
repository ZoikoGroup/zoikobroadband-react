import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import {
  BusinessBundlesHero,
  BusinessBundlesSubNav,
  SingleOrMultiSiteSection,
  ExploreBundlesSection,
  ConnectivityBaseSection,
  WhyZoikoSection,
  BusinessBundlesFaqSection,
  BusinessBundlesRelatedPages,
  BusinessBundlesCtaSection,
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
  title: "Business Bundles | Zoiko Broadband",
  description:
    "Broadband, voice, mobile, multi-site and security brought together for your business. Each service is checked and priced on its own, ex VAT, confirmed per site.",
};

export default function BusinessBundlesPage() {
  return (
    <div
      className={`${jakarta.variable} ${inter.variable} [font-family:var(--font-inter),sans-serif] antialiased`}
    >
      <BusinessBundlesHero />
      <BusinessBundlesSubNav />
      <SingleOrMultiSiteSection />
      <ExploreBundlesSection />
      <ConnectivityBaseSection />
      <WhyZoikoSection />
      <BusinessBundlesFaqSection />
      <BusinessBundlesRelatedPages />
      <BusinessBundlesCtaSection />
    </div>
  );
}
