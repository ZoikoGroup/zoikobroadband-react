"use client";

import React, { useState } from "react";
import { Check, HelpCircle, Plus, User } from "lucide-react";

export type BroadbandVoipSituationOptionId =
  | "new-to-zoiko"
  | "already-with-us"
  | "just-looking";

interface BroadbandVoipSituationOption {
  readonly id: BroadbandVoipSituationOptionId;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

const BROADBAND_VOIP_SITUATION_OPTIONS: readonly BroadbandVoipSituationOption[] =
  [
    {
      id: "new-to-zoiko",
      icon: Plus,
      title: "New to Zoiko",
      description:
        "Setting up business connectivity or mobile for the first time.",
    },
    {
      id: "already-with-us",
      icon: User,
      title: "Already with us",
      description:
        "Adding a service for your business. Changes are confirmed in your account.",
    },
    {
      id: "just-looking",
      icon: HelpCircle,
      title: "Just looking",
      description:
        "Exploring what's available for your business before deciding.",
    },
  ] as const;

interface BroadbandVoipSituationSelectorSectionProps {
  readonly selectedSituation?: BroadbandVoipSituationOptionId | null;
  readonly onChangeSituation?: (
    situationId: BroadbandVoipSituationOptionId,
  ) => void;
}

export default function BroadbandVoipSituationSelectorSection({
  selectedSituation: controlledSituation,
  onChangeSituation,
}: BroadbandVoipSituationSelectorSectionProps) {
  const [internalSituation, setInternalSituation] =
    useState<BroadbandVoipSituationOptionId | null>(null);

  const activeSituation =
    controlledSituation !== undefined ? controlledSituation : internalSituation;

  const handleSelect = (situationId: BroadbandVoipSituationOptionId) => {
    setInternalSituation(situationId);
    onChangeSituation?.(situationId);
  };

  return (
    <section
      aria-label="New, existing, or just looking?"
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              YOUR SITUATION
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            New, existing, or just looking?
          </h2>

          <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
            This helps us point you the right way. It doesn&apos;t look up your
            account.
          </p>
        </div>

        <div
          role="radiogroup"
          aria-label="Your current situation with Zoiko"
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {BROADBAND_VOIP_SITUATION_OPTIONS.map((option) => {
            const IconComponent = option.icon;
            const isSelected = activeSituation === option.id;

            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => handleSelect(option.id)}
                className={`rounded-2xl p-6 flex flex-col justify-between text-left transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#EEF5FC] border-[1.5px] border-[#0A3A66] shadow-xs"
                    : "bg-white border border-gray-200/90 hover:border-gray-300 shadow-2xs"
                }`}
              >
                <div>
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

                <div className="inline-flex items-center gap-2 pt-1">
                  <span className="text-xs font-bold text-[#0A3A66]">
                    Select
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
