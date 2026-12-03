"use client";

import React, { useState } from "react";

interface SetupStepItem {
  readonly id: string;
  readonly stepNumber: string;
  readonly title: string;
  readonly description: string;
  readonly detailNote: string;
  readonly actionHref: string;
  readonly actionLabel: string;
}

const SETUP_STEPS: readonly SetupStepItem[] = [
  {
    id: "check-availability",
    stepNumber: "1",
    title: "Check availability",
    description: "See what can be offered at your address, per service.",
    detailNote:
      "We run a service check for broadband, mobile coverage and TV options at your address \u2014 this is an availability check, not an order.",
    actionHref: "#check-availability",
    actionLabel: "Check your address",
  },
  {
    id: "choose-your-services",
    stepNumber: "2",
    title: "Choose your services",
    description: "Pick broadband, mobile and/or TV \u2014 only what suits you.",
    detailNote:
      "You do not have to take all three services; each part is selected independently based on what is available and relevant to your home.",
    actionHref: "#explore-options",
    actionLabel: "Explore service options",
  },
  {
    id: "confirm-your-order",
    stepNumber: "3",
    title: "Confirm your order",
    description:
      "We confirm plans, prices (incl VAT) and terms before you commit.",
    detailNote:
      "Nothing is activated or billed until plans, VAT-inclusive pricing, minimum terms and any installation or setup dates are confirmed with you.",
    actionHref: "#faqs",
    actionLabel: "Review pricing & setup FAQs",
  },
] as const;

export default function FromCheckToConnectedSection() {
  const [selectedStepId, setSelectedStepId] = useState<string | null>(null);

  const activeStep = SETUP_STEPS.find((step) => step.id === selectedStepId);

  return (
    <section
      id="getting-set-up"
      aria-label="From check to connected"
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              GETTING SET UP
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            From check to connected
          </h2>

          <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
            A simple path. A date is only set once your order is confirmed.
          </p>
        </div>

        {/* 3-Column Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SETUP_STEPS.map((step) => {
            const isSelected = selectedStepId === step.id;

            return (
              <div
                key={step.id}
                onClick={() =>
                  setSelectedStepId((prev) =>
                    prev === step.id ? null : step.id,
                  )
                }
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedStepId((prev) =>
                      prev === step.id ? null : step.id,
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
                  <div className="w-8 h-8 rounded-lg bg-[#082B4D] text-white font-bold text-xs flex items-center justify-center mb-5 shrink-0">
                    {step.stepNumber}
                  </div>

                  <h3 className="font-extrabold text-base text-[#0E2F52] mb-2 leading-snug">
                    {step.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Step Guidance Note */}
        {activeStep && (
          <div
            role="status"
            aria-live="polite"
            className="mt-5 bg-white border border-gray-200/90 rounded-2xl px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-[13px] text-gray-600"
          >
            <span>
              <strong className="font-bold text-[#0E2F52]">
                Step {activeStep.stepNumber} &mdash; {activeStep.title}:
              </strong>{" "}
              {activeStep.detailNote}
            </span>

            <a
              href={activeStep.actionHref}
              className="font-bold text-[#073763] hover:underline underline-offset-2 shrink-0"
            >
              {activeStep.actionLabel} &rarr;
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
