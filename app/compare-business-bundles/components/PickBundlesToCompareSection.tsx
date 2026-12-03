"use client";

import React, { useState } from "react";
import { ArrowRight, Check, Info } from "lucide-react";

export type BusinessBundleId =
  | "business-connectivity"
  | "connectivity-voice"
  | "connectivity-mobile"
  | "multi-site-bundle"
  | "complete-business";

interface BusinessBundleOption {
  readonly id: BusinessBundleId;
  readonly title: string;
  readonly tags: readonly string[];
  readonly priceHeadline: string;
  readonly priceMeta: string;
}

const BUSINESS_BUNDLE_OPTIONS: readonly BusinessBundleOption[] = [
  {
    id: "business-connectivity",
    title: "Business Connectivity",
    tags: ["Connectivity"],
    priceHeadline: "\u00a335",
    priceMeta: "/mo ex VAT \u00b7 sample",
  },
  {
    id: "connectivity-voice",
    title: "Connectivity + Voice",
    tags: ["Connectivity", "Business voice"],
    priceHeadline: "\u00a349",
    priceMeta: "/mo ex VAT \u00b7 sample",
  },
  {
    id: "connectivity-mobile",
    title: "Connectivity + Mobile",
    tags: ["Connectivity", "Mobile"],
    priceHeadline: "\u00a352",
    priceMeta: "/mo ex VAT \u00b7 sample",
  },
  {
    id: "multi-site-bundle",
    title: "Multi-site Bundle",
    tags: ["Connectivity", "Business voice", "Multi-site"],
    priceHeadline: "\u00a395",
    priceMeta: "/mo ex VAT \u00b7 sample",
  },
  {
    id: "complete-business",
    title: "Complete Business",
    tags: ["Connectivity", "Business voice", "Mobile", "Security / static IP"],
    priceHeadline: "\u00a385",
    priceMeta: "/mo ex VAT \u00b7 sample",
  },
] as const;

interface PickBundlesToCompareSectionProps {
  readonly selectedBundles?: readonly BusinessBundleId[];
  readonly onChangeSelectedBundles?: (
    bundles: readonly BusinessBundleId[],
  ) => void;
  readonly onCompareSelected?: (bundles: readonly BusinessBundleId[]) => void;
}

export default function PickBundlesToCompareSection({
  selectedBundles: controlledSelected,
  onChangeSelectedBundles,
  onCompareSelected,
}: PickBundlesToCompareSectionProps) {
  const [internalSelected, setInternalSelected] = useState<
    readonly BusinessBundleId[]
  >([]);

  const activeSelected =
    controlledSelected !== undefined ? controlledSelected : internalSelected;

  const isCompareEnabled =
    activeSelected.length >= 2 && activeSelected.length <= 3;

  const handleToggleBundle = (bundleId: BusinessBundleId) => {
    const exists = activeSelected.includes(bundleId);
    let nextList: readonly BusinessBundleId[];

    if (exists) {
      nextList = activeSelected.filter((item) => item !== bundleId);
    } else {
      if (activeSelected.length >= 3) {
        return;
      }
      nextList = [...activeSelected, bundleId];
    }

    setInternalSelected(nextList);
    onChangeSelectedBundles?.(nextList);
  };

  const handleCompareClick = () => {
    if (!isCompareEnabled) {
      return;
    }

    onCompareSelected?.(activeSelected);

    const comparisonEl = document.getElementById("comparison");
    comparisonEl?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="choose-bundles"
      aria-label="Pick 2–3 bundles to compare"
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              CHOOSE BUNDLES
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            Pick 2&ndash;3 bundles to compare
          </h2>

          <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
            Select up to three. We&apos;ll line them up in a clear matrix below
            &mdash; no auto-advancing prices, no hidden terms.
          </p>
        </div>

        <div className="bg-[#FFFDF5] border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 mb-8 flex items-start gap-3.5">
          <div className="w-8 h-8 rounded-lg bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
            <Info className="w-4 h-4 stroke-[2.2]" />
          </div>

          <p className="text-xs sm:text-[13px] text-[#78350F] leading-relaxed">
            <strong className="font-extrabold text-[#0E2F52]">
              Illustrative example.
            </strong>{" "}
            These sample bundles show how the comparison works. Check your
            address above to confirm what can actually be offered &mdash; each
            service is verified separately, with prices (ex VAT) confirmed.
          </p>
        </div>

        <div
          role="group"
          aria-label="Selectable business bundles"
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {BUSINESS_BUNDLE_OPTIONS.map((bundle) => {
            const isSelected = activeSelected.includes(bundle.id);
            const isAtMaxAndUnselected =
              !isSelected && activeSelected.length >= 3;

            return (
              <button
                key={bundle.id}
                type="button"
                role="checkbox"
                aria-checked={isSelected}
                aria-disabled={isAtMaxAndUnselected ? true : undefined}
                onClick={() => handleToggleBundle(bundle.id)}
                className={`rounded-2xl p-6 flex flex-col items-center justify-between text-center transition-all ${
                  isAtMaxAndUnselected
                    ? "bg-white/70 border border-gray-200/70 opacity-60 cursor-not-allowed"
                    : "cursor-pointer"
                } ${
                  isSelected
                    ? "bg-[#EEF5FC] border-[1.5px] border-[#0A3A66] shadow-xs"
                    : "bg-white border border-gray-200/90 hover:border-gray-300 shadow-2xs"
                }`}
              >
                <div className="w-full flex justify-end mb-1">
                  <span
                    aria-hidden="true"
                    className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors ${
                      isSelected
                        ? "bg-[#073763] text-white"
                        : "bg-white border border-gray-300"
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                  </span>
                </div>

                <h3 className="text-sm sm:text-base font-extrabold text-[#0E2F52] leading-snug mb-3">
                  {bundle.title}
                </h3>

                <div className="flex flex-wrap items-center justify-center gap-1.5 mb-5">
                  {bundle.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-[#EAF2FB] text-[#0A3A66] text-[10px] font-semibold px-2.5 py-1 rounded-full leading-none"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-baseline justify-center gap-1 pt-1">
                  <span className="text-2xl sm:text-[26px] font-extrabold text-[#0E2F52] tracking-tight">
                    {bundle.priceHeadline}
                  </span>
                  <span className="text-[11px] text-gray-500 font-medium">
                    {bundle.priceMeta}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-3.5 text-center">
          <p className="text-xs text-gray-500">
            Select at least 2 bundles (up to 3), then compare.
          </p>

          <button
            type="button"
            disabled={!isCompareEnabled}
            onClick={handleCompareClick}
            className={`inline-flex items-center justify-center gap-2 font-bold text-xs sm:text-sm px-6 py-3 rounded-xl transition-colors ${
              isCompareEnabled
                ? "bg-[#073763] hover:bg-[#0E2F52] text-white cursor-pointer shadow-xs"
                : "bg-[#8FA3B8] text-white cursor-not-allowed"
            }`}
          >
            <span>Compare selected</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
