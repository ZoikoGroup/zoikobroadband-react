import React from "react";
import Link from "next/link";
import { Info } from "lucide-react";

interface VoipAnchorLink {
  readonly label: string;
  readonly href: string;
}

const VOIP_ANCHOR_LINKS: readonly VoipAnchorLink[] = [
  { label: "What is VoIP?", href: "#what-is-voip" },
  { label: "Ways to connect", href: "#ways-to-connect" },
  { label: "Numbers & devices", href: "#numbers-and-devices" },
  { label: "Resilience", href: "#resilience" },
  {
    label: "Emergency & essential devices",
    href: "#emergency-and-essential-devices",
  },
  { label: "Guided inquiry", href: "#guided-inquiry" },
  { label: "FAQs", href: "#faqs" },
] as const;

export default function VoipAnchorBarAndSafetyNotice() {
  return (
    <div className="w-full bg-[#FFFFFF] text-[#0E2F52] font-sans antialiased overflow-x-hidden">
      {/* Horizontal Section Anchor Sub-Navigation */}
      <nav
        aria-label="Business VoIP and digital lines sections"
        className="w-full bg-white border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start md:justify-center gap-6 lg:gap-8 overflow-x-auto py-3.5 no-scrollbar">
            {VOIP_ANCHOR_LINKS.map((item) => (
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

      {/* Consultative Cutover & Safety Notice Banner */}
      <section
        id="what-is-voip"
        aria-label="Planned around your business, not a one-size cutover"
        className="w-full pt-8 pb-4 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="bg-white border border-gray-200/90 border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4 shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-[#FEF5DC] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1.5">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                Planned around your business, not a one-size cutover
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                What you can have depends on your plan, numbers, devices and
                site. We don&apos;t promise a feature bundle, a price or a
                go-live date here &mdash; and we never migrate a line that
                something critical depends on without a proper safety check.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
