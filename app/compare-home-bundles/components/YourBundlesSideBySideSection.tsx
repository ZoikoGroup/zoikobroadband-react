"use client";

import React from "react";
import { Info } from "lucide-react";
import type { ComparableBundleId } from "./PickBundlesToCompareSection";

export interface BundleComparisonMatrixRow {
  readonly id: string;
  readonly feature: string;
  readonly getValue: (bundleId: ComparableBundleId) => string;
}

interface BundleComparisonProfile {
  readonly id: ComparableBundleId;
  readonly title: string;
  readonly monthlyPriceNum: number;
  readonly monthlyPriceLabel: string;
  readonly termLabel: string;
  readonly broadbandSpec: string;
  readonly phoneSpec: string;
  readonly mobileSpec: string;
  readonly tvSpec: string;
  readonly setupSpec: string;
}

const BUNDLE_PROFILES: Record<ComparableBundleId, BundleComparisonProfile> = {
  broadband: {
    id: "broadband",
    title: "Broadband",
    monthlyPriceNum: 30,
    monthlyPriceLabel: "£30 /mo incl. VAT",
    termLabel: "24-month sample",
    broadbandSpec: "Full Fibre / Part Fibre (sample)",
    phoneSpec: "Not included",
    mobileSpec: "Not included",
    tvSpec: "Not included",
    setupSpec: "£0 (sample)",
  },
  "broadband-digital-phone": {
    id: "broadband-digital-phone",
    title: "Broadband + Digital Phone",
    monthlyPriceNum: 36,
    monthlyPriceLabel: "£36 /mo incl. VAT",
    termLabel: "24-month sample",
    broadbandSpec: "Full Fibre / Part Fibre (sample)",
    phoneSpec: "Digital voice over broadband",
    mobileSpec: "Not included",
    tvSpec: "Not included",
    setupSpec: "£0 (sample)",
  },
  "broadband-mobile": {
    id: "broadband-mobile",
    title: "Broadband + Mobile",
    monthlyPriceNum: 38,
    monthlyPriceLabel: "£38 /mo incl. VAT",
    termLabel: "Sample monthly / term",
    broadbandSpec: "Full Fibre / Part Fibre (sample)",
    phoneSpec: "Not included",
    mobileSpec: "SIM or eSIM (subject to area)",
    tvSpec: "Not included",
    setupSpec: "£0 (sample)",
  },
  "broadband-mobile-tv": {
    id: "broadband-mobile-tv",
    title: "Broadband + Mobile + TV",
    monthlyPriceNum: 52,
    monthlyPriceLabel: "£52 /mo incl. VAT",
    termLabel: "Sample combined view",
    broadbandSpec: "Full Fibre / Part Fibre (sample)",
    phoneSpec: "Not included",
    mobileSpec: "SIM or eSIM (subject to area)",
    tvSpec: "Internet / app / box (sample)",
    setupSpec: "Confirmed per service",
  },
  "broadband-phone-mobile-tv": {
    id: "broadband-phone-mobile-tv",
    title: "Broadband + Phone + Mobile + TV",
    monthlyPriceNum: 60,
    monthlyPriceLabel: "£60 /mo incl. VAT",
    termLabel: "Sample combined view",
    broadbandSpec: "Full Fibre / Part Fibre (sample)",
    phoneSpec: "Digital voice over broadband",
    mobileSpec: "SIM or eSIM (subject to area)",
    tvSpec: "Internet / app / box (sample)",
    setupSpec: "Confirmed per service",
  },
};

const MATRIX_ROWS: readonly BundleComparisonMatrixRow[] = [
  {
    id: "monthly-cost",
    feature: "Illustrative monthly cost (incl. VAT)",
    getValue: (id) => BUNDLE_PROFILES[id].monthlyPriceLabel,
  },
  {
    id: "broadband",
    feature: "Broadband",
    getValue: (id) => BUNDLE_PROFILES[id].broadbandSpec,
  },
  {
    id: "digital-phone",
    feature: "Digital phone",
    getValue: (id) => BUNDLE_PROFILES[id].phoneSpec,
  },
  {
    id: "mobile",
    feature: "Mobile",
    getValue: (id) => BUNDLE_PROFILES[id].mobileSpec,
  },
  {
    id: "tv",
    feature: "TV",
    getValue: (id) => BUNDLE_PROFILES[id].tvSpec,
  },
  {
    id: "setup",
    feature: "Setup & confirmation",
    getValue: (id) => BUNDLE_PROFILES[id].setupSpec,
  },
] as const;

interface YourBundlesSideBySideSectionProps {
  readonly selectedBundleIds?: readonly ComparableBundleId[];
}

export default function YourBundlesSideBySideSection({
  selectedBundleIds = [],
}: YourBundlesSideBySideSectionProps) {
  const hasComparison =
    selectedBundleIds.length >= 2 && selectedBundleIds.length <= 3;

  const selectedProfiles = hasComparison
    ? selectedBundleIds.map((id) => BUNDLE_PROFILES[id])
    : [];

  const lowestPrice = hasComparison
    ? Math.min(...selectedProfiles.map((p) => p.monthlyPriceNum))
    : null;

  return (
    <section
      id="comparison"
      aria-label="Your bundles, side by side"
      className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              COMPARISON
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            Your bundles, side by side
          </h2>

          <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
            Inclusions and monthly cost (incl VAT). Cost differences are shown
            plainly against the lowest selected &mdash; not labelled a
            &ldquo;saving&rdquo;.
          </p>
        </div>

        {!hasComparison ? (
          /* Empty State Card */
          <div className="max-w-3xl mx-auto bg-[#F0F5FA] border border-slate-200/80 rounded-2xl px-6 py-5 flex items-center gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#E2ECF5] text-[#0E2F52] flex items-center justify-center shrink-0">
              <Info className="w-4 h-4 stroke-[2.2]" />
            </div>

            <div>
              <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                Nothing selected yet
              </h3>
              <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                Pick 2&ndash;3 bundles above and choose &ldquo;Compare
                selected&rdquo; to see them here.
              </p>
            </div>
          </div>
        ) : (
          /* Side-by-Side Comparison Matrix */
          <div className="bg-white border border-gray-200/90 rounded-2xl overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-gray-200 bg-[#F8FAFC]">
                    <th
                      scope="col"
                      className="py-4 px-5 text-xs font-extrabold text-[#0E2F52] w-48 sm:w-56"
                    >
                      Feature
                    </th>
                    {selectedProfiles.map((profile) => {
                      const diffFromLowest =
                        lowestPrice !== null
                          ? profile.monthlyPriceNum - lowestPrice
                          : 0;

                      return (
                        <th
                          key={profile.id}
                          scope="col"
                          className="py-4 px-5 min-w-[190px]"
                        >
                          <div className="text-xs sm:text-sm font-extrabold text-[#0E2F52]">
                            {profile.title}
                          </div>
                          <div className="text-lg font-extrabold text-[#073763] mt-1">
                            {profile.monthlyPriceLabel}
                          </div>
                          <div className="text-[11px] font-medium text-gray-500 mt-0.5">
                            {diffFromLowest === 0
                              ? "Lowest in selection"
                              : `+£${diffFromLowest}/mo vs lowest selected`}
                          </div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-xs sm:text-[13px]">
                  {MATRIX_ROWS.map((row) => (
                    <tr key={row.id} className="hover:bg-[#F9FBFD]">
                      <th
                        scope="row"
                        className="py-3.5 px-5 font-bold text-[#0E2F52] align-top"
                      >
                        {row.feature}
                      </th>
                      {selectedBundleIds.map((bundleId) => (
                        <td
                          key={`${row.id}-${bundleId}`}
                          className="py-3.5 px-5 text-gray-600 align-top"
                        >
                          {row.getValue(bundleId)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
