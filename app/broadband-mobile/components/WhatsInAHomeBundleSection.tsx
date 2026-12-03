"use client";

import React, { useState } from "react";
import { Smartphone, Tv, Wifi } from "lucide-react";

interface HomeBundleCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
  readonly confirmationNote: string;
  readonly actionHref: string;
  readonly actionLabel: string;
}

const HOME_BUNDLE_CARDS: readonly HomeBundleCardItem[] = [
  {
    id: "broadband",
    icon: Wifi,
    title: "Broadband",
    description:
      "Your home internet. Availability, speed and price depend on your address \u2014 full fibre where it\u2019s built, part fibre elsewhere.",
    confirmationNote:
      "Premises-level line checks confirm which fibre technology, estimated speeds and VAT-inclusive pricing apply to your exact address.",
    actionHref: "#check-availability",
    actionLabel: "Check broadband at your address",
  },
  {
    id: "mobile",
    icon: Smartphone,
    title: "Mobile",
    description:
      "A SIM or eSIM with data and calls. Coverage depends on the mobile network in your area \u2014 we don\u2019t assume it from your postcode.",
    confirmationNote:
      "SIM and eSIM plans are checked separately against local signal coverage and device compatibility before anything is ordered.",
    actionHref: "#explore-options",
    actionLabel: "Explore mobile options",
  },
  {
    id: "tv",
    icon: Tv,
    title: "TV",
    description:
      "TV delivered over the internet, via an app or a box, where available. Channels and categories are confirmed before you order \u2014 nothing is assumed here.",
    confirmationNote:
      "TV delivery method, supported apps or box hardware, channel packs and VAT-inclusive pricing are confirmed individually for your address.",
    actionHref: "#explore-options",
    actionLabel: "Explore TV options",
  },
] as const;

export default function WhatsInAHomeBundleSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const activeCard = HOME_BUNDLE_CARDS.find((card) => card.id === selectedId);

  return (
    <section
      id="the-three-services"
      aria-label="What's in a home bundle"
      className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              THE THREE SERVICES
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            What&apos;s in a home bundle
          </h2>

          <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
            Three services you can take together or on their own. Here&apos;s
            what each covers &mdash; the detail is confirmed for your address.
          </p>
        </div>

        {/* 3-Column Home Bundle Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HOME_BUNDLE_CARDS.map((card) => {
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
                className={`bg-white rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all cursor-pointer ${
                  isSelected
                    ? "border-[1.5px] border-[#073763] shadow-sm"
                    : "border border-gray-200/90 hover:border-gray-300 shadow-2xs"
                }`}
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center mb-5 shrink-0">
                    <IconComponent className="w-4.5 h-4.5 stroke-[2]" />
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

        {/* Selected Service Confirmation Note */}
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
              {activeCard.confirmationNote}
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
