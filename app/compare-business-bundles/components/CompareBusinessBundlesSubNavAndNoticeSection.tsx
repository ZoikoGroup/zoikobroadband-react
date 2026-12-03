import React from "react";
import Link from "next/link";
import { Info } from "lucide-react";

interface BusinessBundleAnchorNavItem {
  readonly label: string;
  readonly href: string;
}

const BUSINESS_BUNDLE_ANCHOR_NAV: readonly BusinessBundleAnchorNavItem[] = [
  { label: "How we compare", href: "#how-we-compare" },
  { label: "Pick services", href: "#pick-services" },
  { label: "Check availability", href: "#check-availability" },
  { label: "Choose bundles", href: "#choose-bundles" },
  { label: "Comparison", href: "#comparison" },
  { label: "FAQs", href: "#faqs" },
] as const;

export default function CompareBusinessBundlesSubNavAndNoticeSection() {
  return (
    <div className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden">
      {/* Horizontal Section Anchor Sub-Navigation */}
      <nav
        aria-label="Compare business bundles sections"
        className="w-full bg-white border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-7 sm:gap-12 lg:gap-16 overflow-x-auto py-3.5 no-scrollbar">
            {BUSINESS_BUNDLE_ANCHOR_NAV.map((navItem) => (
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

      {/* Amber-Accented Fair Comparison Notice Banner */}
      <section
        aria-label="A fair comparison — not a live offer"
        className="w-full pt-10 pb-8 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="bg-white border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                A fair comparison &mdash; not a live offer
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                Bundles, inclusions and prices here are illustrative and
                confirmed per site (ex VAT). We don&apos;t hide fees or terms,
                we don&apos;t auto-advance prices, and we only show a
                &ldquo;saving&rdquo; where one genuinely applies and is set out
                in full. Each service&apos;s availability is checked separately.
                Existing customers: changes are handled through a private
                entitlement review, not from this page.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
