import type { Metadata } from "next";
import {
  CoverageFaqHero,
  CoverageSubNavAndNotice,
  CoverageFaqBrowser,
  CoverageAddressCallout,
  CoverageRelatedGuides,
  CoverageCtaSection,
} from "./components";

export const metadata: Metadata = {
  title: "Broadband Coverage FAQs | Zoiko Broadband",
  description:
    "Clear answers about UK broadband coverage — full fibre, part fibre, speeds and checking your address. General guidance only; check your exact address for what you can get.",
};

export default function BroadbandCoverageFaqsPage() {
  return (
    <div className="font-sans antialiased">
      <CoverageFaqHero />
      <CoverageSubNavAndNotice />
      <CoverageFaqBrowser />
      <CoverageAddressCallout />
      <CoverageRelatedGuides />
      <CoverageCtaSection />
    </div>
  );
}
