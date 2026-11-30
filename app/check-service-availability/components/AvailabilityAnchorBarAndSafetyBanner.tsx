import React from "react";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";

interface AvailabilityAnchorLink {
  readonly label: string;
  readonly href: string;
}

const AVAILABILITY_ANCHOR_LINKS: readonly AvailabilityAnchorLink[] = [
  { label: "Safety first", href: "#safety-first" },
  { label: "Check availability", href: "#address-checker" },
  { label: "What a result means", href: "#what-a-result-means" },
  { label: "Get help", href: "#get-help" },
  { label: "FAQs", href: "#faqs" },
] as const;

export default function AvailabilityAnchorBarAndSafetyBanner() {
  return (
    <div className="w-full bg-[#FFFFFF] text-[#0E2F52] font-sans antialiased overflow-x-hidden">
      {/* Horizontal Section Anchor Sub-Navigation */}
      <nav
        aria-label="Check service availability sections"
        className="w-full bg-white border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start md:justify-center gap-8 sm:gap-14 lg:gap-20 overflow-x-auto py-3.5 no-scrollbar">
            {AVAILABILITY_ANCHOR_LINKS.map((item) => (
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

      {/* Critical Safety Point Banner */}
      <section
        id="safety-first"
        aria-label="Before you act on any result — a safety point"
        className="w-full pt-8 pb-6 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="bg-[#FDF4F2] border border-[#F2C6BE] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FADBD5] text-[#9E2A1C] flex items-center justify-center shrink-0 mt-0.5">
              <AlertTriangle className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1.5">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#7F1D1D] leading-snug">
                Before you act on any result &mdash; a safety point
              </h2>

              <p className="text-xs sm:text-[13px] text-[#7F1D1D]/90 leading-relaxed">
                Digital voice needs power and broadband, so it may not work in a
                power cut &mdash; including for 999. Keep a backup such as a
                charged mobile, and never call 999 to test. If anyone relies on
                the line for a care alarm, telecare or medical alert, don&apos;t
                change anything until it&apos;s checked &mdash; a positive
                availability result doesn&apos;t make it safe to switch.{" "}
                <Link
                  href="/emergency-calling-guide"
                  className="font-bold text-[#7F1D1D] underline underline-offset-2 hover:text-[#5C1212]"
                >
                  See Emergency Calling Guidance
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
