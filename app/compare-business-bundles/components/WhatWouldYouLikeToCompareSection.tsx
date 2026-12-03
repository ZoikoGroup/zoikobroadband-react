"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";

export type BusinessComparisonModeId =
  | "compare-business-bundles"
  | "bundle-vs-separate-services";

interface BusinessComparisonModeOption {
  readonly id: BusinessComparisonModeId;
  readonly title: string;
  readonly subtitle: string;
}

const BUSINESS_COMPARISON_MODES: readonly BusinessComparisonModeOption[] = [
  {
    id: "compare-business-bundles",
    title: "Compare business bundles",
    subtitle: "Line up two or three bundles side by side.",
  },
  {
    id: "bundle-vs-separate-services",
    title: "Bundle vs separate services",
    subtitle: "See how a bundle compares with taking each service on its own.",
  },
] as const;

interface WhatWouldYouLikeToCompareSectionProps {
  readonly selectedMode?: BusinessComparisonModeId;
  readonly onChangeMode?: (mode: BusinessComparisonModeId) => void;
}

export default function WhatWouldYouLikeToCompareSection({
  selectedMode: controlledMode,
  onChangeMode,
}: WhatWouldYouLikeToCompareSectionProps) {
  const [internalMode, setInternalMode] = useState<BusinessComparisonModeId>(
    "compare-business-bundles",
  );

  const activeMode =
    controlledMode !== undefined ? controlledMode : internalMode;

  const handleSelectMode = (modeId: BusinessComparisonModeId) => {
    setInternalMode(modeId);
    onChangeMode?.(modeId);
  };

  const activeOption = BUSINESS_COMPARISON_MODES.find(
    (option) => option.id === activeMode,
  );

  return (
    <section
      id="how-we-compare"
      aria-label="What would you like to compare?"
      className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              HOW WE COMPARE
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            What would you like to compare?
          </h2>

          <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
            Compare bundles against each other, or a bundle against taking the
            same services separately.
          </p>
        </div>

        {/* Comparison Mode Radio Cards */}
        <div className="max-w-2xl mx-auto space-y-3">
          <div
            role="radiogroup"
            aria-label="Comparison mode"
            className="space-y-3"
          >
            {BUSINESS_COMPARISON_MODES.map((option) => {
              const isSelected = activeMode === option.id;

              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => handleSelectMode(option.id)}
                  className={`w-full rounded-2xl px-5 py-4 flex items-center gap-4 text-left transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#EEF5FC] border-[1.5px] border-[#0A3A66] shadow-2xs"
                      : "bg-white border border-gray-200/90 hover:border-gray-300"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? "bg-[#073763] text-white"
                        : "bg-white border border-gray-300"
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                  </span>

                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                      {option.title}
                    </div>
                    <div className="text-[11px] sm:text-xs text-gray-500 mt-0.5 leading-snug">
                      {option.subtitle}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
