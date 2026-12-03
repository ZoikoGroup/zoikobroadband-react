"use client";

import React, { useState } from "react";
import { Calendar, CreditCard, Info, Shield } from "lucide-react";

interface PricingPrincipleCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
  readonly detailNote: string;
  readonly actionHref: string;
  readonly actionLabel: string;
}

const PRICING_PRINCIPLES: readonly PricingPrincipleCardItem[] = [
  {
    id: "priced-per-service",
    icon: CreditCard,
    title: "Priced per service",
    description:
      "Broadband, mobile and TV each have their own price (incl VAT). You\u2019ll see them clearly before you order.",
    detailNote:
      "Each service is quoted and confirmed on its own basis so you can see individual VAT-inclusive charges rather than an opaque combined figure.",
    actionHref: "#explore-options",
    actionLabel: "Compare sample options",
  },
  {
    id: "contract-terms",
    icon: Calendar,
    title: "Contract terms",
    description:
      "Each service\u2019s minimum term, renewal and any early-exit terms are shown up front.",
    detailNote:
      "Minimum contract lengths, renewal rules and any early-termination terms may differ per service and are set out clearly before you commit.",
    actionHref: "#faqs",
    actionLabel: "Read pricing & terms FAQs",
  },
  {
    id: "no-assumed-savings",
    icon: Info,
    title: "No assumed savings",
    description:
      "We don\u2019t claim a bundle discount unless it genuinely applies and is set out in your quote.",
    detailNote:
      "Taking more than one service does not automatically imply a discount unless a specific offer or rate applies and is stated in writing.",
    actionHref: "#check-availability",
    actionLabel: "Check your address",
  },
  {
    id: "clear-before-you-commit",
    icon: Shield,
    title: "Clear before you commit",
    description:
      "The full picture across any services you choose is confirmed before any order \u2014 no surprises at checkout.",
    detailNote:
      "Availability for your address, individual service pricing (incl VAT) and applicable terms are confirmed before any order is placed.",
    actionHref: "#check-availability",
    actionLabel: "Start a service check",
  },
] as const;

export default function HowPricingWorksSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const activePrinciple = PRICING_PRINCIPLES.find(
    (card) => card.id === selectedId,
  );

  return (
    <section
      id="price-and-terms"
      aria-label="How pricing works"
      className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              PRICE &amp; TERMS
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            How pricing works
          </h2>

          <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
            Honest and separate. We don&apos;t bury costs or imply a saving we
            haven&apos;t set out.
          </p>
        </div>

        {/* 4-Column Pricing Principle Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PRICING_PRINCIPLES.map((card) => {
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

        {/* Selected Pricing Principle Note */}
        {activePrinciple && (
          <div
            role="status"
            aria-live="polite"
            className="mt-5 bg-white border border-gray-200/90 rounded-2xl px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-[13px] text-gray-600"
          >
            <span>
              <strong className="font-bold text-[#0E2F52]">
                {activePrinciple.title}:
              </strong>{" "}
              {activePrinciple.detailNote}
            </span>

            <a
              href={activePrinciple.actionHref}
              className="font-bold text-[#073763] hover:underline underline-offset-2 shrink-0"
            >
              {activePrinciple.actionLabel} &rarr;
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
