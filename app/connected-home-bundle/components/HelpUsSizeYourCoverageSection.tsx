"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";

export type HomeSizeId = "small" | "medium" | "large";
export type DeviceLoadId = "a-few" | "lots";

interface HomeSizeOption {
  readonly id: HomeSizeId;
  readonly label: string;
  readonly subtitle: string;
  readonly suggestion: string;
}

interface DeviceLoadOption {
  readonly id: DeviceLoadId;
  readonly label: string;
  readonly subtitle: string;
  readonly note: string;
}

const HOME_SIZE_OPTIONS: readonly HomeSizeOption[] = [
  {
    id: "small",
    label: "Small",
    subtitle: "Flat or 1\u20132 bedrooms",
    suggestion:
      "A single hub or router is often enough for compact layouts, subject to walls and floor plan.",
  },
  {
    id: "medium",
    label: "Medium",
    subtitle: "3\u20134 bedrooms",
    suggestion:
      "Router placement or an additional Wi-Fi point may help reach further rooms, sized to your home.",
  },
  {
    id: "large",
    label: "Large",
    subtitle: "5+ bedrooms or multi-floor",
    suggestion:
      'Multi-room mesh or extenders are commonly considered for larger or multi-storey homes \u2014 never a promise of "perfect" Wi-Fi.',
  },
] as const;

const DEVICE_LOAD_OPTIONS: readonly DeviceLoadOption[] = [
  {
    id: "a-few",
    label: "A few",
    subtitle: "Phones, a laptop, a TV",
    note: "Everyday household devices generally place lighter concurrent demand on local Wi-Fi.",
  },
  {
    id: "lots",
    label: "Lots",
    subtitle: "Many devices, streaming and gaming",
    note: "Concurrent streams, calls and gaming benefit from thoughtful router placement and local network capacity.",
  },
] as const;

interface HelpUsSizeYourCoverageSectionProps {
  readonly selectedSize?: HomeSizeId | null;
  readonly selectedDeviceLoad?: DeviceLoadId | null;
  readonly onChangeSize?: (size: HomeSizeId | null) => void;
  readonly onChangeDeviceLoad?: (load: DeviceLoadId | null) => void;
}

export default function HelpUsSizeYourCoverageSection({
  selectedSize: controlledSize,
  selectedDeviceLoad: controlledDeviceLoad,
  onChangeSize,
  onChangeDeviceLoad,
}: HelpUsSizeYourCoverageSectionProps) {
  const [internalSize, setInternalSize] = useState<HomeSizeId | null>(null);
  const [internalDeviceLoad, setInternalDeviceLoad] =
    useState<DeviceLoadId | null>(null);

  const activeSize =
    controlledSize !== undefined ? controlledSize : internalSize;
  const activeDeviceLoad =
    controlledDeviceLoad !== undefined
      ? controlledDeviceLoad
      : internalDeviceLoad;

  const handleSelectSize = (sizeId: HomeSizeId) => {
    const nextSize = activeSize === sizeId ? null : sizeId;
    setInternalSize(nextSize);
    onChangeSize?.(nextSize);
  };

  const handleSelectDeviceLoad = (loadId: DeviceLoadId) => {
    const nextLoad = activeDeviceLoad === loadId ? null : loadId;
    setInternalDeviceLoad(nextLoad);
    onChangeDeviceLoad?.(nextLoad);
  };

  const sizeProfile = HOME_SIZE_OPTIONS.find((item) => item.id === activeSize);
  const loadProfile = DEVICE_LOAD_OPTIONS.find(
    (item) => item.id === activeDeviceLoad,
  );

  return (
    <section
      id="your-home"
      aria-label="Help us size your coverage"
      className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              YOUR HOME
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            Help us size your coverage
          </h2>

          <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
            Optional &mdash; a few details help us suggest the right Wi-Fi
            coverage. Nothing is saved to an account.
          </p>
        </div>

        {/* Selector Groups */}
        <div className="max-w-3xl mx-auto space-y-6">
          {/* Group 1: Home Size */}
          <div>
            <div
              id="home-size-label"
              className="text-xs sm:text-[13px] font-extrabold text-[#0E2F52] mb-2.5 leading-snug"
            >
              Roughly how big is your home?
            </div>

            <div
              role="radiogroup"
              aria-labelledby="home-size-label"
              className="grid grid-cols-1 sm:grid-cols-3 gap-3"
            >
              {HOME_SIZE_OPTIONS.map((option) => {
                const isSelected = activeSize === option.id;

                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => handleSelectSize(option.id)}
                    className={`rounded-xl px-4 py-3.5 flex items-center gap-3 text-left transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#EEF5FC] border-[1.5px] border-[#0A3A66] shadow-2xs"
                        : "bg-white border border-gray-200/90 hover:border-gray-300"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-4.5 h-4.5 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? "bg-[#073763] text-white"
                          : "bg-white border border-gray-300"
                      }`}
                    >
                      {isSelected && (
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      )}
                    </span>

                    <div className="min-w-0">
                      <div className="text-xs sm:text-[13px] font-extrabold text-[#0E2F52] leading-snug">
                        {option.label}
                      </div>
                      <div className="text-[11px] text-gray-500 mt-0.5 leading-snug">
                        {option.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Group 2: Device Load */}
          <div>
            <div
              id="device-load-label"
              className="text-xs sm:text-[13px] font-extrabold text-[#0E2F52] mb-2.5 leading-snug"
            >
              Lots of devices at once?
            </div>

            <div
              role="radiogroup"
              aria-labelledby="device-load-label"
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              {DEVICE_LOAD_OPTIONS.map((option) => {
                const isSelected = activeDeviceLoad === option.id;

                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => handleSelectDeviceLoad(option.id)}
                    className={`rounded-xl px-4 py-3.5 flex items-center gap-3 text-left transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#EEF5FC] border-[1.5px] border-[#0A3A66] shadow-2xs"
                        : "bg-white border border-gray-200/90 hover:border-gray-300"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-4.5 h-4.5 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? "bg-[#073763] text-white"
                          : "bg-white border border-gray-300"
                      }`}
                    >
                      {isSelected && (
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      )}
                    </span>

                    <div className="min-w-0">
                      <div className="text-xs sm:text-[13px] font-extrabold text-[#0E2F52] leading-snug">
                        {option.label}
                      </div>
                      <div className="text-[11px] text-gray-500 mt-0.5 leading-snug">
                        {option.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Optional Illustrative Sizing Note when user selects */}
          {(sizeProfile || loadProfile) && (
            <div
              role="status"
              aria-live="polite"
              className="bg-white border border-gray-200/90 rounded-2xl px-5 py-4 text-xs text-gray-600 leading-relaxed space-y-1.5"
            >
              {sizeProfile && (
                <div>
                  <strong className="font-bold text-[#0E2F52]">
                    {sizeProfile.label} home ({sizeProfile.subtitle}):
                  </strong>{" "}
                  {sizeProfile.suggestion}
                </div>
              )}
              {loadProfile && (
                <div>
                  <strong className="font-bold text-[#0E2F52]">
                    {loadProfile.label} devices ({loadProfile.subtitle}):
                  </strong>{" "}
                  {loadProfile.note}
                </div>
              )}
              <div className="text-[11px] text-gray-500 pt-0.5">
                Illustrative guidance only &mdash; nothing is saved to an
                account, and equipment availability and pricing (incl. VAT) are
                confirmed per address.
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
