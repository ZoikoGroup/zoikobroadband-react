import React from "react";
import Link from "next/link";
import { Info } from "lucide-react";

interface MultiSiteAnchorLink {
  readonly label: string;
  readonly href: string;
}

const MULTI_SITE_ANCHOR_LINKS: readonly MultiSiteAnchorLink[] = [
  { label: "How many sites?", href: "#how-many-sites" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Ways to connect", href: "#ways-to-connect" },
  { label: "Safety & continuity", href: "#safety-and-continuity" },
  { label: "Plan my sites", href: "#plan-my-sites" },
  { label: "Costs", href: "#costs" },
  { label: "FAQs", href: "#faqs" },
] as const;

export default function MultiSiteAnchorBarAndNotice() {
  return (
    <div className="w-full bg-[#FFFFFF] text-[#0E2F52] font-sans antialiased overflow-x-hidden">
      {/* Sticky / Horizontal Section Anchor Sub-Navigation */}
      <nav
        aria-label="Multi-site phone options sections"
        className="w-full bg-white border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start md:justify-center gap-6 lg:gap-9 overflow-x-auto py-3.5 no-scrollbar">
            {MULTI_SITE_ANCHOR_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Per-Site Confirmation Disclosure Banner */}
      <section
        aria-label="Per-site confirmation notice"
        className="w-full pt-8 pb-4 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="bg-white border border-[#F5B82E]/60 border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-[#FEF4DC] text-[#D97706] flex items-center justify-center shrink-0 mt-0.5">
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
