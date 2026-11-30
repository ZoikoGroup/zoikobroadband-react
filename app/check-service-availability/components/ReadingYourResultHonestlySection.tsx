"use client";

import React, { useState } from "react";
import { Check, Clock, MinusCircle, Info } from "lucide-react";

type ResultStateVariant = "available" | "confirmed" | "unavailable" | "error";

interface ResultStateCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly variant: ResultStateVariant;
  readonly title: string;
  readonly description: string;
  readonly safetyNote: string;
}

const RESULT_STATE_CARDS: readonly ResultStateCardItem[] = [
  {
    id: "available",
    icon: Check,
    variant: "available",
    title: "Available",
    description:
      "Digital voice can be offered at your premises. You\u2019ll still need a readiness and safety check before anything changes.",
    safetyNote:
      "Availability never overrides a care alarm, telecare, emergency location or power-cut backup check.",
  },
  {
    id: "being-confirmed",
    icon: Clock,
    variant: "confirmed",
    title: "Being confirmed",
    description:
      "We need an extra check before we can say for sure. We won\u2019t show a yes we can\u2019t stand behind.",
    safetyNote:
      "Extra premises or line checks take place before anything is confirmed or scheduled \u2014 nothing is ordered automatically.",
  },
  {
    id: "not-currently-available",
    icon: MinusCircle,
    variant: "unavailable",
    title: "Not currently available",
    description:
      "It isn\u2019t available at your premises right now. We\u2019ll point you to any alternatives rather than imply one.",
    safetyNote:
      "Existing lines and safety-critical equipment remain untouched while you review options or get help.",
  },
  {
    id: "couldnt-check",
    icon: Info,
    variant: "error",
    title: "Couldn\u2019t check",
    description:
      "A temporary problem means we couldn\u2019t check \u2014 that\u2019s different from \u201cnot available\u201d. Try again or get help.",
    safetyNote:
      "A lookup issue does not mean coverage is unavailable; retry your postcode or jump to Get help below.",
  },
] as const;

function getBadgeStyle(variant: ResultStateVariant): string {
  switch (variant) {
    case "available":
      return "bg-[#E6F4EA] text-[#1E7E34]";
    case "confirmed":
      return "bg-[#FEF3C7] text-[#B45309]";
    case "unavailable":
      return "bg-[#EEF2F6] text-[#64748B]";
    case "error":
      return "bg-[#E8F0F8] text-[#0E2F52]";
  }
}

export default function ReadingYourResultHonestlySection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const activeCard = RESULT_STATE_CARDS.find((card) => card.id === selectedId);

  return (
    <section
      id="what-a-result-means"
      aria-label="Reading your result honestly"
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              WHAT A RESULT MEANS
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            Reading your result honestly
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            We show the real state for your premises &mdash; and never dress up
            an uncertain one as a yes.
          </p>
        </div>

        {/* 4-Column Result Meaning Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {RESULT_STATE_CARDS.map((card) => {
            const IconComponent = card.icon;
            const isSelected = selectedId === card.id;

            return (
              <div
                key={card.id}
                onClick={() =>
                  setSelectedId((prev) => (prev === card.id ? null : card.id))
                }
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedId((prev) =>
                      prev === card.id ? null : card.id,
                    );
                  }
                }}
                className={`bg-white rounded-2xl p-6 flex flex-col justify-between transition-all cursor-pointer ${
                  isSelected
                    ? "border-[1.5px] border-[#073763] shadow-sm"
                    : "border border-gray-200/90 hover:border-gray-300 shadow-2xs"
                }`}
              >
                <div>
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center mb-5 shrink-0 ${getBadgeStyle(
                      card.variant,
                    )}`}
                  >
                    <IconComponent className="w-4.5 h-4.5 stroke-[2.2]" />
                  </div>

                  <h3 className="font-extrabold text-base text-[#0E2F52] mb-2 leading-snug">
                    {card.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Result State Guidance Note */}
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
              {activeCard.safetyNote}
            </span>

            <a
              href="#get-help"
              className="font-bold text-[#073763] hover:underline underline-offset-2 shrink-0"
            >
              Next: Get help &rarr;
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
