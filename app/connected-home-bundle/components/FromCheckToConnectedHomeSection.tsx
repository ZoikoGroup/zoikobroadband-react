"use client";

import React, { useState } from "react";

interface SetupStepCardItem {
  readonly stepNumber: string;
  readonly title: string;
  readonly description: string;
  readonly detailNote: string;
  readonly actionHref: string;
  readonly actionLabel: string;
}

const CONNECTED_SETUP_STEPS: readonly SetupStepCardItem[] = [
  {
    stepNumber: "1",
    title: "Check availability",
    description:
      "Confirm broadband and coverage can be offered at your address.",
    detailNote:
      "Broadband line availability, technology type and equipment options are checked for your specific address rather than assumed from a postcode.",
    actionHref: "#check-availability",
    actionLabel: "Check address availability",
  },
  {
    stepNumber: "2",
    title: "Size your coverage",
    description: "Tell us about your home so we suggest the right Wi-Fi setup.",
    detailNote:
      "Share optional details like home size and typical device usage so Wi-Fi coverage is sized realistically to your rooms and layout.",
    actionHref: "#your-home",
    actionLabel: "Size your home coverage",
  },
  {
    stepNumber: "3",
    title: "Add any devices",
    description:
      "Optionally add compatible devices \u2014 confirmed for your setup.",
    detailNote:
      "Optional connected devices, support periods, subscription terms and compatibility are reviewed separately before you commit.",
    actionHref: "#devices",
    actionLabel: "Explore optional devices",
  },
] as const;

export default function FromCheckToConnectedHomeSection() {
  const [selectedStep, setSelectedStep] = useState<string | null>(null);

  const activeStep = CONNECTED_SETUP_STEPS.find(
    (step) => step.stepNumber === selectedStep,
  );

  return (
    <section
      id="getting-set-up"
      aria-label="From check to connected home"
      className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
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
            From check to connected home
          </h2>

          <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
            A simple path. A date is only set once your order is confirmed.
          </p>
        </div>

        {/* 3-Column Numbered Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CONNECTED_SETUP_STEPS.map((step) => {
            const isSelected = selectedStep === step.stepNumber;

            return (
              <div
                key={step.stepNumber}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                onClick={() =>
                  setSelectedStep((prev) =>
                    prev === step.stepNumber ? null : step.stepNumber,
                  )
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedStep((prev) =>
                      prev === step.stepNumber ? null : step.stepNumber,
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
                  <div className="w-8 h-8 rounded-lg bg-[#073763] text-white font-extrabold text-xs flex items-center justify-center mb-5 shrink-0">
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

        {/* Selected Step Detail Note */}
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
