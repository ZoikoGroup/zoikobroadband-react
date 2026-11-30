import React from "react";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";

interface PhoneSetupAnchorLink {
  readonly label: string;
  readonly href: string;
}

const PHONE_SETUP_ANCHOR_LINKS: readonly PhoneSetupAnchorLink[] = [
  { label: "Safety first", href: "#safety-first" },
  { label: "Your setup", href: "#your-setup" },
  { label: "Prepare", href: "#prepare" },
  { label: "Identify kit", href: "#identify-kit" },
  { label: "Connect", href: "#connect" },
  { label: "Verify", href: "#verify" },
  { label: "Get help", href: "#get-help" },
  { label: "FAQs", href: "#faqs" },
] as const;

export default function PhoneSetupAnchorBarAndSafetyNotice() {
  return (
    <div className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden">
      {/* Horizontal Section Anchor Sub-Navigation */}
      <nav
        aria-label="Phone and router setup sections"
        className="w-full bg-white border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start md:justify-center gap-6 lg:gap-8 overflow-x-auto py-3.5 no-scrollbar">
            {PHONE_SETUP_ANCHOR_LINKS.map((item) => (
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

      {/* Pre-Setup Critical Safety Warning Banner */}
      <section
        id="safety-first"
        aria-label="Read this before you set anything up"
        className="w-full pt-8 pb-4 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="bg-[#FDF4F2] border border-[#F3D1C8] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4 shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-[#F9E4DF] text-[#991B1B] flex items-center justify-center shrink-0 mt-0.5">
              <AlertTriangle className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1.5">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#7F1D1D] leading-snug">
                Read this before you set anything up
              </h2>

              <p className="text-xs sm:text-[13px] text-[#7F1D1D]/90 leading-relaxed">
                Digital voice needs power and broadband, so it may not work in a
                power cut &mdash; including for 999. Keep a working backup such
                as a charged mobile, and never call 999 to test. If anyone
                relies on the line for{" "}
                <strong className="font-bold text-[#7F1D1D]">
                  a care alarm, telecare, medical alert, lift or payment device
                </strong>
                , don&apos;t set up or disconnect anything until it&apos;s
                checked &mdash; get an{" "}
                <Link
                  href="#assisted-review"
                  className="font-bold underline underline-offset-2 hover:text-[#5C1212] transition-colors"
                >
                  assisted review
                </Link>{" "}
                first and tell both your provider and the device supplier.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
