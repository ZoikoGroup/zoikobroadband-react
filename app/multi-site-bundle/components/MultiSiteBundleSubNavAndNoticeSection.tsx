import React from "react";
import Link from "next/link";
import { Info } from "lucide-react";

interface MultiSiteAnchorNavItem {
  readonly label: string;
  readonly href: string;
}

const MULTI_SITE_ANCHOR_NAV: readonly MultiSiteAnchorNavItem[] = [
  { label: "How many sites?", href: "#how-many-sites" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Services", href: "#services" },
  { label: "Safety & continuity", href: "#safety-and-continuity" },
  { label: "Plan my sites", href: "#plan-my-sites" },
  { label: "Costs", href: "#costs" },
  { label: "FAQs", href: "#faqs" },
] as const;

export default function MultiSiteBundleSubNavAndNoticeSection() {
  return (
    <div className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden">
      <nav
        aria-label="Multi-site bundle sections"
        className="w-full bg-white border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-7 sm:gap-11 lg:gap-14 overflow-x-auto py-3.5 no-scrollbar">
            {MULTI_SITE_ANCHOR_NAV.map((navItem) => (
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
        aria-label="Every site is confirmed on its own"
        className="w-full pt-10 pb-8 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="bg-[#FFFFFF] border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                Every site is confirmed on its own
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                Multi-site connectivity is designed per premises. We don&apos;t
                promise nationwide coverage, a zero-downtime network, or that
                every service is available everywhere. Availability, design,
                installation and prices are reviewed and confirmed separately
                for each location.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
