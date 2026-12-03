"use client";

import React, { useState } from "react";
import { ArrowRight, Check, Info } from "lucide-react";

export type ComparableBundleId =
  | "broadband"
  | "broadband-digital-phone"
  | "broadband-mobile"
  | "broadband-mobile-tv"
  | "broadband-phone-mobile-tv";

export interface ComparableBundleOption {
  readonly id: ComparableBundleId;
  readonly title: string;
  readonly tags: readonly string[];
  readonly price: string;
  readonly priceSuffix: string;
}

export const COMPARABLE_BUNDLE_OPTIONS: readonly ComparableBundleOption[] = [
  {
    id: "broadband",
    title: "Broadband",
    tags: ["Broadband"],
    price: "£30",
    priceSuffix: "/mo incl. VAT · sample",
  },
  {
    id: "broadband-digital-phone",
    title: "Broadband + Digital Phone",
    tags: ["Broadband", "Digital phone"],
    price: "£36",
    priceSuffix: "/mo incl. VAT · sample",
  },
  {
    id: "broadband-mobile",
    title: "Broadband + Mobile",
    tags: ["Broadband", "Mobile"],
    price: "£38",
    priceSuffix: "/mo incl. VAT · sample",
  },
  {
    id: "broadband-mobile-tv",
    title: "Broadband + Mobile + TV",
    tags: ["Broadband", "Mobile", "TV"],
    price: "£52",
    priceSuffix: "/mo incl. VAT · sample",
  },
  {
    id: "broadband-phone-mobile-tv",
    title: "Broadband + Phone + Mobile + TV",
    tags: ["Broadband", "Digital phone", "Mobile", "TV"],
    price: "£60",
    priceSuffix: "/mo incl. VAT · sample",
  },
] as const;

const MAX_SELECTED_BUNDLES = 3;
const MIN_SELECTED_BUNDLES = 2;

interface PickBundlesToCompareSectionProps {
  readonly selectedBundleIds?: readonly ComparableBundleId[];
  readonly onChangeSelectedBundles?: (
    ids: readonly ComparableBundleId[],
  ) => void;
  readonly onCompareClick?: (ids: readonly ComparableBundleId[]) => void;
}

export default function PickBundlesToCompareSection({
  selectedBundleIds: controlledSelectedIds,
  onChangeSelectedBundles,
  onCompareClick,
}: PickBundlesToCompareSectionProps) {
  const [internalSelectedIds, setInternalSelectedIds] = useState<
    ComparableBundleId[]
  >([]);
  const [limitNotice, setLimitNotice] = useState<string | null>(null);

  const activeSelectedIds: readonly ComparableBundleId[] =
    controlledSelectedIds !== undefined
      ? controlledSelectedIds
      : internalSelectedIds;

  const isCompareEnabled =
    activeSelectedIds.length >= MIN_SELECTED_BUNDLES &&
    activeSelectedIds.length <= MAX_SELECTED_BUNDLES;

  const handleToggleBundle = (bundleId: ComparableBundleId) => {
    const isAlreadySelected = activeSelectedIds.includes(bundleId);

    if (isAlreadySelected) {
      const nextIds = activeSelectedIds.filter((id) => id !== bundleId);
      setInternalSelectedIds(nextIds);
      onChangeSelectedBundles?.(nextIds);
      setLimitNotice(null);
      return;
    }

    if (activeSelectedIds.length >= MAX_SELECTED_BUNDLES) {
      setLimitNotice(
        "You can select up to 3 sample bundles at a time. Deselect one to pick another.",
      );
      return;
    }

    const nextIds = [...activeSelectedIds, bundleId];
    setInternalSelectedIds(nextIds);
    onChangeSelectedBundles?.(nextIds);
    setLimitNotice(null);
  };

  const handleCompareSubmit = () => {
    if (!isCompareEnabled) return;

    if (onCompareClick) {
      onCompareClick(activeSelectedIds);
      return;
    }

    const matrixEl = document.getElementById("comparison");
    if (matrixEl) {
      matrixEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const statusHelperText =
    activeSelectedIds.length === 0
      ? "Select at least 2 bundles (up to 3), then compare."
      : activeSelectedIds.length === 1
        ? "1 sample bundle selected \u2014 select at least 1 more (up to 3) to compare."
        : `${activeSelectedIds.length} sample bundles selected \u2014 ready to compare.`;

  return (
    <section
      id="choose-bundles"
      aria-label="Pick 2 to 3 bundles to compare"
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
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

        {/* Amber-Accented Illustrative Example Banner */}
        <div className="bg-[#FFFDF5] border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 mb-7 flex items-start gap-3.5">
          <div className="w-8 h-8 rounded-lg bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
            <Info className="w-4 h-4 stroke-[2.2]" />
          </div>

          <p className="text-xs sm:text-[13px] text-[#78350F] leading-relaxed">
            <strong className="font-extrabold text-[#0E2F52]">
              Illustrative example.
            </strong>{" "}
            These sample bundles show how the comparison works. Check your
            address above to confirm what can actually be offered &mdash; each
            service is verified separately, with prices (incl VAT) confirmed.
          </p>
        </div>

        {/* Bundle Selector Grid */}
        <div
          role="group"
          aria-label="Select 2 to 3 sample bundles to compare"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {COMPARABLE_BUNDLE_OPTIONS.map((bundle) => {
            const isSelected = activeSelectedIds.includes(bundle.id);

            return (
              <button
                key={bundle.id}
                type="button"
                role="checkbox"
                aria-checked={isSelected}
                onClick={() => handleToggleBundle(bundle.id)}
                className={`relative rounded-2xl px-5 py-5 flex flex-col items-center justify-between text-center transition-all cursor-pointer min-h-[124px] ${
                  isSelected
                    ? "bg-[#EEF5FC] border-[1.5px] border-[#0A3A66] shadow-xs"
                    : "bg-white border border-gray-200/90 hover:border-gray-300 shadow-2xs"
                }`}
              >
                {/* Top-Right Checkbox Indicator */}
                <span
                  aria-hidden="true"
                  className={`absolute top-4 right-4 w-4.5 h-4.5 rounded-md flex items-center justify-center transition-colors ${
                    isSelected
                      ? "bg-[#073763] text-white"
                      : "bg-white border border-gray-300"
                  }`}
                >
                  {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                </span>

                {/* Bundle Title */}
                <div className="text-xs sm:text-[13px] font-extrabold text-[#0E2F52] pr-6 leading-snug">
                  {bundle.title}
                </div>

                {/* Included Service Chips */}
                <div className="flex flex-wrap items-center justify-center gap-1.5 my-2.5">
                  {bundle.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-[#EEF3F8] text-[#334E68] text-[10px] font-bold px-2.5 py-0.5 rounded-full leading-tight"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Illustrative Price Row */}
                <div className="flex items-baseline justify-center gap-1 pt-0.5">
                  <span className="text-lg sm:text-xl font-extrabold text-[#0E2F52] tracking-tight">
                    {bundle.price}
                  </span>
                  <span className="text-[10px] sm:text-[11px] text-gray-500 font-medium">
                    {bundle.priceSuffix}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selection Limit Feedback */}
        {limitNotice && (
          <div
            role="status"
            aria-live="polite"
            className="mt-4 max-w-md mx-auto text-center text-xs text-[#78350F] bg-[#FFFDF5] border border-[#F5D061] rounded-xl px-4 py-2.5"
          >
            {limitNotice}
          </div>
        )}

        {/* Helper Text & Compare Selected CTA */}
        <div className="mt-8 flex flex-col items-center text-center">
          <p className="text-[11px] sm:text-xs text-gray-500 mb-3.5">
            {statusHelperText}
          </p>

          <button
            type="button"
            disabled={!isCompareEnabled}
            onClick={handleCompareSubmit}
            className={`inline-flex items-center justify-center gap-2 font-bold text-xs sm:text-sm px-6 py-3 rounded-xl transition-all ${
              isCompareEnabled
                ? "bg-[#073763] hover:bg-[#0E2F52] text-white shadow-sm cursor-pointer group"
                : "bg-[#8EA4B8] text-white/95 cursor-not-allowed"
            }`}
          >
            <span>Compare selected</span>
            <ArrowRight
              className={`w-4 h-4 transition-transform ${
                isCompareEnabled ? "group-hover:translate-x-1" : ""
              }`}
            />
          </button>
        </div>
      </div>
    </section>
  );
}
