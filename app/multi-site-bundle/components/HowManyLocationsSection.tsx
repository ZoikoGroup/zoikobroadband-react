"use client";

import React, { useState } from "react";
import { BarChart2, BarChart3, Check, HelpCircle, Home } from "lucide-react";

export type LocationCountOptionId =
  | "just-one-site"
  | "2-5-sites"
  | "6-or-more"
  | "not-sure-yet";

interface LocationCountOption {
  readonly id: LocationCountOptionId;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly watermark: string;
  readonly title: string;
  readonly description: string;
}

const LOCATION_COUNT_OPTIONS: readonly LocationCountOption[] = [
  {
    id: "just-one-site",
    icon: Home,
    watermark: "1",
    title: "Just one site",
    description:
      "A single location \u2014 a standard business broadband order.",
  },
  {
    id: "2-5-sites",
    icon: BarChart2,
    watermark: "2+",
    title: "2\u20135 sites",
    description: "A small estate to plan and connect consistently.",
  },
  {
    id: "6-or-more",
    icon: BarChart3,
    watermark: "6+",
    title: "6 or more",
    description: "A larger estate \u2014 our specialists plan these with you.",
  },
  {
    id: "not-sure-yet",
    icon: HelpCircle,
    watermark: "?",
    title: "Not sure yet",
    description: "Still mapping it out \u2014 we can help you scope it.",
  },
] as const;

interface HowManyLocationsSectionProps {
  readonly selectedOption?: LocationCountOptionId | null;
  readonly onChangeOption?: (optionId: LocationCountOptionId) => void;
}

export default function HowManyLocationsSection({
  selectedOption: controlledOption,
  onChangeOption,
}: HowManyLocationsSectionProps) {
  const [internalOption, setInternalOption] =
    useState<LocationCountOptionId | null>(null);

  const activeOption =
    controlledOption !== undefined ? controlledOption : internalOption;

  const handleSelect = (optionId: LocationCountOptionId) => {
    setInternalOption(optionId);
    onChangeOption?.(optionId);
  };

  return (
    <section
      id="how-many-sites"
      aria-label="How many locations do you need to connect?"
      className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              HOW MANY SITES?
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            How many locations do you need to
            <br className="hidden sm:inline" /> connect?
          </h2>

          <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
            This points you to the right path. One site is a standard business
            order; two or more is where multi-site planning helps.
          </p>
        </div>

        <div
          role="radiogroup"
          aria-label="Number of locations"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {LOCATION_COUNT_OPTIONS.map((option) => {
            const IconComponent = option.icon;
            const isSelected = activeOption === option.id;

            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => handleSelect(option.id)}
                className={`relative rounded-2xl p-6 flex flex-col justify-between text-left overflow-hidden transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#EEF5FC] border-[1.5px] border-[#0A3A66] shadow-xs"
                    : "bg-white border border-gray-200/90 hover:border-gray-300 shadow-2xs"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute top-3 right-5 text-5xl font-extrabold text-slate-200/70 leading-none"
                >
                  {option.watermark}
                </span>

                <div className="relative z-10">
                  <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center mb-5 shrink-0">
                    <IconComponent className="w-4.5 h-4.5 stroke-[2]" />
                  </div>

                  <h3 className="font-extrabold text-sm sm:text-base text-[#0E2F52] mb-1.5 leading-snug">
                    {option.title}
                  </h3>

                  <p className="text-xs text-gray-600 leading-relaxed mb-6">
                    {option.description}
                  </p>
                </div>

                <div className="relative z-10 inline-flex items-center gap-2 pt-1">
                  <span className="text-xs font-bold text-[#0A3A66]">
                    Choose
                  </span>
                  <span
                    aria-hidden="true"
                    className={`w-4.5 h-4.5 rounded-full flex items-center justify-center transition-colors ${
                      isSelected
                        ? "bg-[#073763] text-white"
                        : "bg-white border border-gray-300"
                    }`}
                  >
                    {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
