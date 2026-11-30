import React from "react";
import Link from "next/link";
import { Info } from "lucide-react";

interface SubNavLink {
  readonly label: string;
  readonly href: string;
}

const CLOUD_PHONE_NAV_LINKS: readonly SubNavLink[] = [
  { label: "What is it?", href: "#what-is-it" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Devices & numbers", href: "#devices-and-numbers" },
  { label: "Connectivity", href: "#connectivity" },
  { label: "Emergency & devices", href: "#emergency-and-devices" },
  { label: "Needs finder", href: "#needs-finder" },
  { label: "FAQs", href: "#faqs" },
] as const;

export default function CloudPhoneSubNavAndNotice() {
  return (
    <div className="w-full bg-white text-[#0E2F52] font-sans antialiased">
      {/* Sub-Navigation Bar */}
      <nav
        aria-label="Cloud phone solutions sections"
        className="sticky top-0 z-30 w-full bg-white/95 backdrop-blur-xs border-b border-gray-200/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ul className="flex items-center justify-start md:justify-between gap-7 overflow-x-auto py-4 text-xs sm:text-sm font-bold text-[#0E2F52] whitespace-nowrap">
            {CLOUD_PHONE_NAV_LINKS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="hover:text-[#0A3A66] transition-colors py-1"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Consultation & Eligibility Callout Banner */}
      <section
        aria-label="Features and eligibility confirmation notice"
        className="w-full py-10 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="bg-white border border-[#F59E0B]/75 border-l-4 border-l-[#F59E0B] rounded-2xl px-6 py-5 sm:px-7 sm:py-6 flex items-start gap-4 sm:gap-5 shadow-2xs">
            {/* Amber Info Icon Badge */}
            <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            {/* Disclosure Copy */}
            <div className="space-y-1.5">
              <h2 className="text-sm sm:text-base font-extrabold text-[#0E2F52] tracking-tight leading-snug">
                Features and eligibility are confirmed in consultation
              </h2>

              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                A cloud phone system runs over your internet connection, so what
                you can use depends on your plan, devices, numbers and site. We
                don&apos;t promise a feature set, price or go-live date here
                &mdash; we confirm the detail with you and never change an
                existing service that something critical depends on without a
                safety check.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
