"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";

export type BundleSelectableServiceId =
  | "broadband"
  | "digital-phone"
  | "mobile"
  | "tv";

interface ServiceCheckboxOption {
  readonly id: BundleSelectableServiceId;
  readonly label: string;
  readonly subtitle?: string;
  readonly locked?: boolean;
}

const SERVICE_CHECKBOX_OPTIONS: readonly ServiceCheckboxOption[] = [
  {
    id: "broadband",
    label: "Broadband",
    subtitle: "Always included in a home bundle",
    locked: true,
  },
  {
    id: "digital-phone",
    label: "Digital phone",
  },
  {
    id: "mobile",
    label: "Mobile",
  },
  {
    id: "tv",
    label: "TV",
  },
] as const;

interface WhichServicesDoYouWantSectionProps {
  readonly selectedServices?: readonly BundleSelectableServiceId[];
  readonly onChangeServices?: (
    services: readonly BundleSelectableServiceId[],
  ) => void;
}

export default function WhichServicesDoYouWantSection({
  selectedServices: controlledServices,
  onChangeServices,
}: WhichServicesDoYouWantSectionProps) {
  const [internalServices, setInternalServices] = useState<
    BundleSelectableServiceId[]
  >(["broadband"]);

  const activeServices: readonly BundleSelectableServiceId[] =
    controlledServices !== undefined ? controlledServices : internalServices;

  const handleToggleService = (option: ServiceCheckboxOption) => {
    if (option.locked) return;

    const exists = activeServices.includes(option.id);
    const nextServices: BundleSelectableServiceId[] = exists
      ? activeServices.filter((id) => id !== option.id)
      : [...activeServices, option.id];

    setInternalServices(nextServices);
    onChangeServices?.(nextServices);
  };

  return (
    <section
      id="pick-services"
      aria-label="Which services do you want?"
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              PICK SERVICES
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            Which services do you want?
          </h2>

          <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
            Choose what matters to you. We&apos;ll show bundles that include
            your picks &mdash; availability is confirmed per service.
          </p>
        </div>

        {/* 2x2 Service Selection Grid */}
        <div
          role="group"
          aria-label="Select services to include in bundle comparison"
          className="max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          {SERVICE_CHECKBOX_OPTIONS.map((option) => {
            const isChecked = activeServices.includes(option.id);
            const isLocked = Boolean(option.locked);

            return (
              <button
                key={option.id}
                type="button"
                role="checkbox"
                aria-checked={isChecked}
                aria-disabled={isLocked}
                onClick={() => handleToggleService(option)}
                className={`w-full rounded-xl px-4 py-4 flex items-center gap-3.5 text-left transition-all ${
                  isLocked
                    ? "bg-[#EEF5FC] border-[1.5px] border-[#0A3A66] cursor-default"
                    : isChecked
                      ? "bg-[#EEF5FC] border-[1.5px] border-[#0A3A66] cursor-pointer shadow-2xs"
                      : "bg-white border border-gray-200/90 hover:border-gray-300 cursor-pointer"
                }`}
              >
                {/* Square Checkbox Indicator */}
                <span
                  aria-hidden="true"
                  className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                    isLocked
                      ? "bg-[#4D6C8C] text-white"
                      : isChecked
                        ? "bg-[#073763] text-white"
                        : "bg-white border border-gray-300"
                  }`}
                >
                  {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                </span>

                {/* Option Text */}
                <div className="min-w-0">
                  <div
                    className={`text-xs sm:text-[13px] font-extrabold leading-snug ${
                      isLocked ? "text-[#3F5C7A]" : "text-[#0E2F52]"
                    }`}
                  >
                    {option.label}
                  </div>
                  {option.subtitle && (
                    <div className="text-[11px] text-gray-500 mt-0.5 leading-snug">
                      {option.subtitle}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
