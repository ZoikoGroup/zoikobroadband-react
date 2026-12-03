"use client";

import React, { useState } from "react";
import { CreditCard, Info, Shield } from "lucide-react";

interface SavingsPrincipleCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
  readonly detailNote: string;
  readonly actionHref: string;
  readonly actionLabel: string;
}

const SAVINGS_PRINCIPLES: readonly SavingsPrincipleCardItem[] = [
  {
    id: "shown-separately",
    icon: CreditCard,
    title: "Shown separately",
    description:
      "Any saving is shown as its own, optional comparison \u2014 not blended into a bundle\u2019s headline price.",
    detailNote:
      "Headline prices stay clean and direct; any comparison figure is presented separately rather than baked into an unverified headline claim.",
    actionHref: "#comparison",
    actionLabel: "View side-by-side comparison",
  },
  {
    id: "based-on-what-you-tell-us",
    icon: Info,
    title: "Based on what you tell us",
    description:
      "A personal estimate uses figures you choose to enter \u2014 it\u2019s never required, and we don\u2019t assume your current costs.",
    detailNote:
      "We never guess your existing bills or default to assumed savings; any personal comparison only reflects inputs you choose to share.",
    actionHref: "#choose-bundles",
    actionLabel: "Choose bundles to compare",
  },
  {
    id: "confirmed-before-you-order",
    icon: Shield,
    title: "Confirmed before you order",
    description:
      "Any genuine saving, along with fees, terms and the comparison period, is set out in full before you commit.",
    detailNote:
      "Before any order is confirmed, applicable pricing (incl. VAT), contract terms, fees and any genuine comparison details are set out clearly.",
    actionHref: "#check-availability",
    actionLabel: "Check address availability",
  },
] as const;

export default function HowWeTreatSavingsSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const activePrinciple = SAVINGS_PRINCIPLES.find(
    (card) => card.id === selectedId,
  );

  return (
    <section
      id="about-savings"
      aria-label="How we treat savings"
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              ABOUT SAVINGS
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            How we treat &ldquo;savings&rdquo;
          </h2>

          <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
            We keep savings honest and separate &mdash; never baked into a
            headline you can&apos;t check.
          </p>
        </div>

        {/* 3-Column Savings Principle Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SAVINGS_PRINCIPLES.map((card) => {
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

        {/* Selected Savings Principle Note */}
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
