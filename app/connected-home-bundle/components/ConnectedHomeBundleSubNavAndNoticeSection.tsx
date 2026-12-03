import React from "react";
import Link from "next/link";
import { Info } from "lucide-react";

interface ConnectedBundleAnchorNavItem {
  readonly label: string;
  readonly href: string;
}

const CONNECTED_BUNDLE_ANCHOR_NAV: readonly ConnectedBundleAnchorNavItem[] = [
  { label: "What's included", href: "#whats-included" },
  { label: "Check availability", href: "#check-availability" },
  { label: "Your home", href: "#your-home" },
  { label: "Coverage", href: "#coverage" },
  { label: "Devices", href: "#devices" },
  { label: "FAQs", href: "#faqs" },
] as const;

export default function ConnectedHomeBundleSubNavAndNoticeSection() {
  return (
    <div className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden">
      {/* Horizontal Section Anchor Sub-Navigation */}
      <nav
        aria-label="Connected home bundle sections"
        className="w-full bg-white border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-7 sm:gap-12 lg:gap-16 overflow-x-auto py-3.5 no-scrollbar">
            {CONNECTED_BUNDLE_ANCHOR_NAV.map((navItem) => (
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

      {/* Amber-Accented Honest Bundle Notice Banner */}
      <section
        aria-label="A home bundle, built honestly"
        className="w-full pt-10 pb-8 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="bg-[#FFFFFF] border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                A home bundle, built honestly
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                This is a residential bundle &mdash; not business security.
                Broadband availability, Wi-Fi coverage and any connected devices
                are confirmed separately for your home. We don&apos;t claim a
                device benefit we can&apos;t evidence, and availability
                isn&apos;t the same as compatibility. Prices include VAT and are
                confirmed per address; anything shown here is illustrative.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
