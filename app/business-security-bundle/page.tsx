import type { Metadata } from "next";
import {
  SecurityBundleHero,
  SecuritySubNavAndNotice,
  ProtectionOptionsSection,
  ResponsibilitiesSection,
  IncidentNotice,
  SiteCheckSection,
  ProtectionLevelsSection,
  CostsAndTermsSection,
  PlanBundleFormSection,
  SecurityFaqSection,
  SecurityRelatedPages,
  SecurityCtaSection,
} from "./components";

export const metadata: Metadata = {
  title: "Business Security Bundle | Zoiko Broadband",
  description:
    "Secure business connectivity with protection options such as managed firewall, VPN, threat protection and backup — planned with a specialist and confirmed per site. Prices ex VAT.",
};

export default function BusinessSecurityBundlePage() {
  return (
    <div className="font-sans antialiased">
      <SecurityBundleHero />
      <SecuritySubNavAndNotice />
      <ProtectionOptionsSection />
      <ResponsibilitiesSection />
      <IncidentNotice />
      <SiteCheckSection />
      <ProtectionLevelsSection />
      <CostsAndTermsSection />
      <PlanBundleFormSection />
      <SecurityFaqSection />
      <SecurityRelatedPages />
      <SecurityCtaSection />
    </div>
  );
}
