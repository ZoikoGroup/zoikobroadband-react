import React from "react";
import Link from "next/link";
import { Info } from "lucide-react";

interface CoverageOptionCard {
  readonly id: string;
  readonly categoryLabel: string;
  readonly title: string;
  readonly subtitle: string;
  readonly priceHeadline: string;
  readonly priceSuffix?: string;
  readonly priceCaption: string;
  readonly equipment: string;
  readonly bestFor: string;
  readonly ctaHref: string;
  readonly ctaLabel: string;
}

const WIFI_COVERAGE_OPTIONS: readonly CoverageOptionCard[] = [
  {
    id: "router-only",
    categoryLabel: "Wi-Fi coverage",
    title: "Router only",
    subtitle: "The supplied router \u2014 fine for smaller homes.",
    priceHeadline: "Included",
    priceSuffix: "with broadband",
    priceCaption: "Illustrative \u00b7 sized to your home",
    equipment: "Router",
    bestFor: "Small homes & flats",
    ctaHref: "#check-availability",
    ctaLabel: "Check availability first",
  },
  {
    id: "mesh-2-nodes",
    categoryLabel: "Wi-Fi coverage",
    title: "Mesh \u2014 2 nodes",
    subtitle: "Add a mesh node to reach more rooms.",
    priceHeadline: "+\u00a35",
    priceSuffix: "/mo incl. VAT",
    priceCaption: "Illustrative \u00b7 sized to your home",
    equipment: "Router + 1 node",
    bestFor: "Medium homes",
    ctaHref: "#check-availability",
    ctaLabel: "Check availability first",
  },
  {
    id: "mesh-3-nodes",
    categoryLabel: "Wi-Fi coverage",
    title: "Mesh \u2014 3 nodes",
    subtitle: "More nodes for larger or multi-floor homes.",
    priceHeadline: "+\u00a39",
    priceSuffix: "/mo incl. VAT",
    priceCaption: "Illustrative \u00b7 sized to your home",
    equipment: "Router + 2 nodes",
    bestFor: "Large / multi-floor",
    ctaHref: "#check-availability",
    ctaLabel: "Check availability first",
  },
] as const;

export default function WiFiCoverageOptionsSection() {
  return (
    <section
      id="coverage"
      aria-label="Wi-Fi coverage options"
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              COVERAGE
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            Wi-Fi coverage options
          </h2>

          <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
            Illustrative coverage setups. The right one depends on your home and
            layout &mdash; we confirm what suits before you order, and we
            don&apos;t promise flawless Wi-Fi in every corner.
          </p>
        </div>

        {/* Amber-Accented Illustrative Example Banner */}
        <div className="bg-[#FFFDF5] border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 mb-8 flex items-start gap-3.5">
          <div className="w-8 h-8 rounded-lg bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
            <Info className="w-4 h-4 stroke-[2.2]" />
          </div>

          <p className="text-xs sm:text-[13px] text-[#78350F] leading-relaxed">
            <strong className="font-extrabold text-[#0E2F52]">
              Illustrative example.
            </strong>{" "}
            These sample coverage options show how they&apos;re presented. Check
            your address above to see what can actually be offered, with prices
            (incl VAT) confirmed. Wi-Fi performance depends on your home&apos;s
            layout and construction.
          </p>
        </div>

        {/* Coverage Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {WIFI_COVERAGE_OPTIONS.map((option) => (
            <div
              key={option.id}
              className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs"
            >
              <div>
                {/* Category Eyebrow */}
                <div className="flex items-center gap-1.5 mb-2.5">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#F5B82E] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-bold text-[#D97706] tracking-wide">
                    {option.categoryLabel}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-lg sm:text-xl font-extrabold text-[#0E2F52] leading-snug">
                  {option.title}
                </h3>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                  {option.subtitle}
                </p>

                {/* Price Block */}
                <div className="mt-5 pb-5 border-b border-gray-100">
                  <div className="flex flex-wrap items-baseline gap-1.5">
                    <span className="text-2xl sm:text-[26px] font-extrabold text-[#0E2F52] tracking-tight">
                      {option.priceHeadline}
                    </span>
                    {option.priceSuffix && (
                      <span className="text-[11px] sm:text-xs text-gray-500 font-medium">
                        {option.priceSuffix}
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-gray-400 mt-1">
                    {option.priceCaption}
                  </div>
                </div>

                {/* Metadata Rows */}
                <dl className="py-4 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-gray-500 font-medium">Equipment</dt>
                    <dd className="font-bold text-[#0E2F52] text-right">
                      {option.equipment}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-gray-500 font-medium">Best for</dt>
                    <dd className="font-bold text-[#0E2F52] text-right">
                      {option.bestFor}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Card Action Button */}
              <div className="pt-2">
                <Link
                  href={option.ctaHref}
                  className="w-full inline-flex items-center justify-center bg-[#073763] hover:bg-[#0E2F52] text-white font-bold text-xs sm:text-sm py-3 px-5 rounded-xl transition-colors"
                >
                  {option.ctaLabel}
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Footnote */}
        <p className="text-center text-[11px] text-gray-500 mt-8 leading-relaxed">
          Coverage equipment is priced with your broadband. We size it to your
          home &mdash; real-world Wi-Fi varies by walls, floors and
          interference.
        </p>
      </div>
    </section>
  );
}
