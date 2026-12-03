"use client";

import React, { useState } from "react";
import { HelpCircle, Plus, User } from "lucide-react";

export type CustomerSituationId =
  | "new-to-zoiko"
  | "already-with-us"
  | "just-looking";

interface CustomerSituationCardItem {
  readonly id: CustomerSituationId;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
  readonly guidanceNote: string;
  readonly actionHref: string;
  readonly actionLabel: string;
}

const CUSTOMER_SITUATION_CARDS: readonly CustomerSituationCardItem[] = [
  {
    id: "new-to-zoiko",
    icon: Plus,
    title: "New to Zoiko",
    description: "Setting up broadband, mobile or TV for the first time.",
    guidanceNote:
      "Start by checking your exact address so we can show which broadband, mobile and TV services are available before anything is ordered.",
    actionHref: "#check-availability",
    actionLabel: "Check availability at your address",
  },
  {
    id: "already-with-us",
    icon: User,
    title: "Already with us",
    description:
      "Adding a service to your home. Changes are confirmed in your account.",
    guidanceNote:
      "Selecting this option does not look up your account — any additions, upgrades or VAT-inclusive terms are confirmed directly with you first.",
    actionHref: "#explore-options",
    actionLabel: "Explore service options",
  },
  {
    id: "just-looking",
    icon: HelpCircle,
    title: "Just looking",
    description: "Exploring what\u2019s available before deciding.",
    guidanceNote:
      "Browse the three services and run an address check at your own pace — nothing is ordered, switched or billed here.",
    actionHref: "#the-three-services",
    actionLabel: "Compare the three services",
  },
] as const;

interface YourSituationSectionProps {
  readonly selectedSituation?: CustomerSituationId | null;
  readonly onSelectSituation?: (
    situationId: CustomerSituationId | null,
  ) => void;
}

export default function YourSituationSection({
  selectedSituation: controlledSituation,
  onSelectSituation,
}: YourSituationSectionProps) {
  const [internalSituation, setInternalSituation] =
    useState<CustomerSituationId | null>(null);

  const activeSituationId =
    controlledSituation !== undefined ? controlledSituation : internalSituation;

  const handleSelect = (situationId: CustomerSituationId) => {
    const nextValue = activeSituationId === situationId ? null : situationId;
    setInternalSituation(nextValue);
    onSelectSituation?.(nextValue);
  };

  const activeCard = CUSTOMER_SITUATION_CARDS.find(
    (card) => card.id === activeSituationId,
  );

  return (
    <section
      id="your-situation"
      aria-label="New, existing, or just looking?"
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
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

        {/* 3-Column Situation Cards (Asymmetric Center Card Width on Desktop) */}
        <div
          role="radiogroup"
          aria-label="New, existing, or just looking?"
          className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch"
        >
          {CUSTOMER_SITUATION_CARDS.map((card) => {
            const IconComponent = card.icon;
            const isSelected = activeSituationId === card.id;
            const colSpanClass =
              card.id === "already-with-us"
                ? "md:col-span-5"
                : card.id === "new-to-zoiko"
                  ? "md:col-span-4"
                  : "md:col-span-3";

            return (
              <button
                key={card.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => handleSelect(card.id)}
                className={`${colSpanClass} rounded-2xl px-6 py-7 flex flex-col items-center justify-center text-center transition-all cursor-pointer min-h-[156px] ${
                  isSelected
                    ? "bg-[#EEF5FC] border-[1.5px] border-[#0A3A66] shadow-xs"
                    : "bg-white border border-gray-200/90 hover:border-gray-300 shadow-2xs"
                }`}
              >
                <IconComponent className="w-4.5 h-4.5 text-[#0E2F52] stroke-[2.1] mb-3 shrink-0" />

                <h3 className="text-sm sm:text-[15px] font-extrabold text-[#0E2F52] mb-1.5 leading-snug">
                  {card.title}
                </h3>

                <p className="text-xs text-gray-600 leading-relaxed max-w-[260px]">
                  {card.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Situation Guidance Note */}
        {activeCard && (
          <div
            role="status"
            aria-live="polite"
            className="mt-5 bg-white border border-gray-200/90 rounded-2xl px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-[13px] text-gray-600"
          >
            <span>
              <strong className="font-bold text-[#0E2F52]">
                {activeCard.title}:
              </strong>{" "}
              {activeCard.guidanceNote}
            </span>

            <a
              href={activeCard.actionHref}
              className="font-bold text-[#073763] hover:underline underline-offset-2 shrink-0"
            >
              {activeCard.actionLabel} &rarr;
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
