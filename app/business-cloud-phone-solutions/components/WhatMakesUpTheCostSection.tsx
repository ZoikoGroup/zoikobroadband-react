import React from "react";
import { User, Smartphone, Phone, Calendar } from "lucide-react";

interface CostFactorCard {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

const COST_FACTOR_CARDS: readonly CostFactorCard[] = [
  {
    id: "licences-seats",
    icon: User,
    title: "Licences / seats",
    description:
      "Usually charged per user, with the basis shown in your quote.",
  },
  {
    id: "hardware-and-setup",
    icon: Smartphone,
    title: "Hardware & setup",
    description:
      "Any desk phones, equipment and one-off setup, where applicable.",
  },
  {
    id: "calling-and-vat",
    icon: Phone,
    title: "Calling & VAT",
    description:
      "Call charges and the VAT basis are set out clearly \u2014 no headline figure built from incomplete pricing.",
  },
  {
    id: "contract",
    icon: Calendar,
    title: "Contract",
    description:
      "Minimum term, renewal and any early-termination terms, shown up front.",
  },
] as const;

export default function WhatMakesUpTheCostSection() {
  return (
    <section
      id="costs"
      aria-label="What makes up the cost"
      className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              COSTS
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            What makes up the cost
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            We don&apos;t show prices here because they depend on your setup.
            Your quote sets out the full picture before you commit.
          </p>
        </div>

        {/* 4-Column Cost Breakdown Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {COST_FACTOR_CARDS.map((card) => {
            const IconComponent = card.icon;

            return (
              <div
                key={card.id}
                className="bg-white border border-gray-200/90 rounded-2xl p-6 flex flex-col justify-between shadow-2xs"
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
      </div>
    </section>
  );
}
