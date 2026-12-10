import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import {
  CompareBundleSavingsHero,
  CompareBundleSavingsSubNav,
  RealComparisonNoticeSection,
  CompareCostsSection,
  ComparisonBasisSection,
  CompareBundleSavingsFaqSection,
  CompareBundleSavingsRelatedPages,
  CompareBundleSavingsCtaSection,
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
  title: "Compare Bundle Savings | Zoiko Broadband",
  description:
    "Compare the total cost of an eligible Zoiko bundle against taking the same services separately — on exactly the same basis, once your address is confirmed.",
};

export default function CompareBundleSavingsPage() {
  return (
    <div
      className={`${jakarta.variable} ${inter.variable} [font-family:var(--font-inter),sans-serif] antialiased`}
    >
      <CompareBundleSavingsHero />
      <CompareBundleSavingsSubNav />
      <RealComparisonNoticeSection />
      <CompareCostsSection />
      <ComparisonBasisSection />
      <CompareBundleSavingsFaqSection />
      <CompareBundleSavingsRelatedPages />
      <CompareBundleSavingsCtaSection />
    </div>
  );
}
