"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";

export type BusinessServiceId =
  | "connectivity"
  | "business-voice"
  | "mobile"
  | "multi-site"
  | "security-static-ip";

interface BusinessServiceOption {
  readonly id: BusinessServiceId;
  readonly title: string;
  readonly subtitle?: string;
  readonly locked?: boolean;
}

const BUSINESS_SERVICE_OPTIONS: readonly BusinessServiceOption[] = [
  {
    id: "connectivity",
    title: "Connectivity",
    subtitle: "Broadband base \u2014 always included",
    locked: true,
  },
  {
    id: "business-voice",
    title: "Business voice",
  },
  {
    id: "mobile",
    title: "Mobile",
  },
  {
    id: "multi-site",
    title: "Multi-site",
  },
  {
    id: "security-static-ip",
    title: "Security / static IP",
  },
] as const;

interface WhichServicesDoYouWantSectionProps {
  readonly selectedServices?: readonly BusinessServiceId[];
  readonly onChangeServices?: (services: readonly BusinessServiceId[]) => void;
}

export default function WhichServicesDoYouWantSection({
  selectedServices: controlledServices,
  onChangeServices,
}: WhichServicesDoYouWantSectionProps) {
  const [internalServices, setInternalServices] = useState<
    readonly BusinessServiceId[]
  >(["connectivity"]);

  const activeServices =
    controlledServices !== undefined ? controlledServices : internalServices;

  const ensureConnectivity = (
    list: readonly BusinessServiceId[],
  ): readonly BusinessServiceId[] =>
    list.includes("connectivity") ? list : ["connectivity", ...list];

  const normalizedActive = ensureConnectivity(activeServices);

  const handleToggleService = (option: BusinessServiceOption) => {
    if (option.locked) {
      return;
    }

    const exists = normalizedActive.includes(option.id);
    const nextList = exists
      ? normalizedActive.filter((item) => item !== option.id)
      : [...normalizedActive, option.id];

    const finalList = ensureConnectivity(nextList);
    setInternalServices(finalList);
    onChangeServices?.(finalList);
  };

  return (
    <section
      id="pick-services"
      aria-label="Which services do you want?"
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-4xl mx-auto">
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
            your picks &mdash; availability is confirmed per service and site.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div
            role="group"
            aria-label="Business services selection"
            className="grid grid-cols-1 md:grid-cols-2 gap-3.5"
          >
            {BUSINESS_SERVICE_OPTIONS.map((option) => {
              const isChecked = normalizedActive.includes(option.id);

              return (
                <button
                  key={option.id}
                  type="button"
                  role="checkbox"
                  aria-checked={isChecked}
                  aria-disabled={option.locked ? true : undefined}
                  onClick={() => handleToggleService(option)}
                  className={`rounded-xl px-4 py-3.5 flex items-center gap-3.5 text-left transition-all ${
                    option.locked ? "cursor-default" : "cursor-pointer"
                  } ${
                    isChecked
                      ? "bg-[#EEF5FC] border-[1.5px] border-[#0A3A66] shadow-2xs"
                      : "bg-white border border-gray-200/90 hover:border-gray-300"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`w-4.5 h-4.5 rounded flex items-center justify-center shrink-0 transition-colors ${
                      isChecked
                        ? "bg-[#073763] text-white"
                        : "bg-white border border-gray-300"
                    }`}
                  >
                    {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                  </span>

                  <div className="min-w-0">
                    <div className="text-xs sm:text-[13px] font-extrabold text-[#0E2F52] leading-snug">
                      {option.title}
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
      </div>
    </section>
  );
}
