import React from "react";
import Link from "next/link";

interface QuoteSubNavItem {
  readonly label: string;
  readonly href: string;
}

const QUOTE_SUB_NAV_ITEMS: readonly QuoteSubNavItem[] = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Start your request", href: "#quote-request" },
  { label: "Privacy", href: "#privacy" },
  { label: "FAQs", href: "#faqs" },
] as const;

export default function TailoredBundleQuoteSubNav() {
  return (
    <nav
      aria-label="Tailored bundle quote sections"
      className="w-full bg-white border-b border-gray-200/80 text-[#0E2F52] font-sans antialiased overflow-x-hidden"
    >
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-start sm:justify-around gap-10 sm:gap-24 lg:gap-36 overflow-x-auto py-4 no-scrollbar">
          {QUOTE_SUB_NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
