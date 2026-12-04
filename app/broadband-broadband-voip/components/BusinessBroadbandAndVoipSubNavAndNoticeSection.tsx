import React from "react";
import Link from "next/link";
import { Info } from "lucide-react";

interface BroadbandVoipAnchorNavItem {
  readonly label: string;
  readonly href: string;
}

const BROADBAND_VOIP_ANCHOR_NAV: readonly BroadbandVoipAnchorNavItem[] = [
  { label: "The two services", href: "#the-two-services" },
  { label: "Safety", href: "#safety" },
  { label: "Check availability", href: "#check-availability" },
  { label: "Your options", href: "#your-options" },
  { label: "Price & terms", href: "#price-and-terms" },
  { label: "FAQs", href: "#faqs" },
] as const;

export default function BusinessBroadbandAndVoipSubNavAndNoticeSection() {
  return (
    <div className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden">
      <nav
        aria-label="Business broadband and VoIP sections"
        className="w-full bg-white border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-7 sm:gap-12 lg:gap-16 overflow-x-auto py-3.5 no-scrollbar">
            {BROADBAND_VOIP_ANCHOR_NAV.map((navItem) => (
              <Link
                key={navItem.label}
                href={navItem.href}
                className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
              >
                {navItem.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      <section
        aria-label="Each service is confirmed — and priced — on its own"
        className="w-full pt-10 pb-8 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="bg-[#FFFFFF] border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                Each service is confirmed &mdash; and priced &mdash; on its own
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                Connectivity and voice availability are checked separately. We
                don&apos;t promise a bundle discount, or that every service is
                available at your premises. Prices are shown ex VAT and
                confirmed per site. A digital phone needs power and broadband
                &mdash; please read the safety points below. Anything shown
                before you check is illustrative.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
