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
    id: "clear-line-items",
    icon: CreditCard,
    title: "Clear line items",
    description:
      "Broadband, Wi-Fi coverage and any devices are itemised (incl VAT) \u2014 no costs buried in a headline.",
    detailNote:
      "Each layer of a connected home setup is broken out clearly with VAT-inclusive figures so you can see what each part costs.",
    actionHref: "#whats-included",
    actionLabel: "See what is included",
  },
  {
    id: "terms-and-support",
    icon: Calendar,
    title: "Terms & support",
    description:
      "Minimum term, any device support period and subscription terms are shown up front.",
    detailNote:
      "Contract duration, equipment support windows and any optional device subscription rules are set out before you commit.",
    actionHref: "#devices",
    actionLabel: "View device details",
  },
  {
    id: "no-assumed-savings",
    icon: Info,
    title: "No assumed savings",
    description:
      "We don\u2019t imply a bundle saving unless it genuinely applies and is set out in your quote.",
    detailNote:
      "We never bake unverified or assumed discounts into headline pricing; any real comparison or saving is stated transparently.",
    actionHref: "#coverage",
    actionLabel: "Review coverage pricing",
  },
  {
    id: "clear-before-you-commit",
    icon: Shield,
    title: "Clear before you commit",
    description:
      "The full picture across broadband, coverage and devices is confirmed before any order.",
    detailNote:
      "Address-level availability, itemised pricing (incl. VAT), terms and equipment details are confirmed prior to placing an order.",
    actionHref: "#check-availability",
    actionLabel: "Check address availability",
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
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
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
            Clear and separate. Broadband, coverage and any devices are set out
            so you can see what you&apos;re paying for.
          </p>
        </div>

        {/* 4-Column Pricing Principles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PRICING_PRINCIPLES.map((card) => {
            const IconComponent = card.icon;
            const isSelected = selectedId === card.id;

            return (
              <div
                key={card.id}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                onClick={() =>
                  setSelectedId((prev) => (prev === card.id ? null : card.id))
                }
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

                  <h3 className="font-extrabold text-sm sm:text-base text-[#0E2F52] mb-2 leading-snug">
                    {card.title}
                  </h3>

                  <p className="text-xs text-gray-600 leading-relaxed">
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
