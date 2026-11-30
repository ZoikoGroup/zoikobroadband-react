"use client";

import React, { useState } from "react";
import { MapPin, User, Mail } from "lucide-react";

interface SupportOptionCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
  readonly supportNote: string;
  readonly actionHref: string;
  readonly actionLabel: string;
}

const SUPPORT_OPTION_CARDS: readonly SupportOptionCardItem[] = [
  {
    id: "address-not-found",
    icon: MapPin,
    title: "Address not found",
    description:
      "Check the postcode, or ask us to help find your premises \u2014 we won\u2019t guess an address or claim a result without one.",
    supportNote:
      "Premises lookup stays at the exact address level so nothing is assumed from a postcode alone.",
    actionHref: "#address-checker",
    actionLabel: "Check postcode again",
  },
  {
    id: "assisted-review",
    icon: User,
    title: "Assisted review",
    description:
      "If you rely on your line for care, ask for a supported review before anything changes. Don\u2019t disconnect a care device to check.",
    supportNote:
      "Care alarms, telecare and medical alert dependencies are reviewed carefully before any change is made.",
    actionHref: "#safety-first",
    actionLabel: "Review safety guidance",
  },
  {
    id: "help-without-your-phone",
    icon: Mail,
    title: "Help without your phone",
    description:
      "Reach us by email or the online help centre, or from a mobile \u2014 so you\u2019re not stuck on a line that isn\u2019t working.",
    supportNote:
      "Alternative contact routes are available so you do not have to rely on an affected landline.",
    actionHref: "#faqs",
    actionLabel: "Browse FAQs",
  },
] as const;

export default function AssistedAndAccessibleSupportSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const activeCard = SUPPORT_OPTION_CARDS.find(
    (card) => card.id === selectedId,
  );

  return (
    <section
      id="get-help"
      aria-label="Assisted & accessible support"
      className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              GET HELP
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            Assisted &amp; accessible support
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            If an address isn&apos;t found, you have a dependency, or you&apos;d
            rather not do this alone &mdash; use a route that doesn&apos;t need
            the affected phone.
          </p>
        </div>

        {/* 3-Column Support Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SUPPORT_OPTION_CARDS.map((card) => {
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

        {/* Selected Support Option Note */}
        {activeCard && (
          <div
            role="status"
            aria-live="polite"
            className="mt-5 bg-[#F8FAFC] border border-gray-200/90 rounded-2xl px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-[13px] text-gray-600"
          >
            <span>
              <strong className="font-bold text-[#0E2F52]">
                {activeCard.title}:
              </strong>{" "}
              {activeCard.supportNote}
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
