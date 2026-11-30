"use client";

import React, { useState } from "react";
import { Calendar, CreditCard, User } from "lucide-react";

interface ChargingBasisCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
  readonly billingNote: string;
}

const CHARGING_BASIS_CARDS: readonly ChargingBasisCardItem[] = [
  {
    id: "per-seat-number-or-site",
    icon: User,
    title: "Per seat, number or site",
    description:
      "Some features are charged per user, per phone number or per site. Your quote states which basis applies to each one.",
    billingNote:
      "Whether a feature is included in your plan, added per line/user or scoped by site depends on your chosen setup.",
  },
  {
    id: "one-off-and-ongoing",
    icon: Calendar,
    title: "One-off and ongoing",
    description:
      "There may be a one-off setup charge and an ongoing monthly charge. Usage-based elements, like forwarded-call legs, are called out.",
    billingNote:
      "Any setup fees, recurring charges or per-minute/forwarded call elements are shown separately rather than bundled without explanation.",
  },
  {
    id: "clear-before-you-commit",
    icon: CreditCard,
    title: "Clear before you commit",
    description:
      "Charges, VAT basis and any minimum terms are confirmed in your quote \u2014 we won\u2019t show a number we can\u2019t stand behind.",
    billingNote:
      "Nothing is activated or billed from this guide; confirmed pricing, VAT treatment and terms are reviewed before you agree.",
  },
] as const;

export default function HowCallFeaturesAreChargedSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const activeCard = CHARGING_BASIS_CARDS.find(
    (card) => card.id === selectedId,
  );

  return (
    <section
      id="costs-and-billing"
      aria-label="How call features are charged"
      className="w-full bg-[#FFFFFF] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              COSTS &amp; BILLING
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            How call features are charged
          </h2>

          <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Some features come with your plan; others may be add-ons or carry a
            call charge (for example a forwarded call). We don&apos;t show
            prices here &mdash; they&apos;re confirmed for your plan, incl VAT,
            before you commit.
          </p>
        </div>

        {/* 3-Column Billing Basis Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CHARGING_BASIS_CARDS.map((card) => {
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

        {/* Selected Billing Basis Note */}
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
              {activeCard.billingNote}
            </span>

            <a
              href="#ask-about-a-feature"
              className="font-bold text-[#073763] hover:underline underline-offset-2 shrink-0"
            >
              Ask about your plan &rarr;
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
